import type { Env } from '../types';

/** 合法的位置、档位与模式（与前端 data/players.ts 保持一致） */
type GameMode = 'rift' | 'haidou';
const POSITIONS = new Set(['top', 'jungle', 'mid', 'adc', 'support']);
const HAIDOU_POSITION = 'any';
const TIERS = new Set([
  'hangbaole',
  'hang',
  'dingji',
  'renshangren',
  'npc',
  'lawanle',
  'renji',
  'songbaoxianren',
]);

function parseGameMode(value: unknown): GameMode {
  return value === 'haidou' ? 'haidou' : 'rift';
}

interface ChampionRef {
  key: string;
  name: string;
}

interface EntryPayload {
  name: string;
  position: string;
  tier: string;
  weightElo: number;
  champions: ChampionRef[];
}

interface SessionPayload {
  createdAt: string;
  gameMode: GameMode;
  mode: 'balanced' | 'random';
  threshold: number;
  diff: number;
  /** 1 表示这是「重新抽英雄」产生的记录 */
  isReroll: number;
  blue: EntryPayload[];
  red: EntryPayload[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** 取字符串并裁剪长度（空串表示不合法） */
function text(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';

  return value.trim().slice(0, max);
}

function num(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function parseEntries(value: unknown, gameMode: GameMode): EntryPayload[] | null {
  if (!Array.isArray(value) || value.length !== 5) return null;

  const out: EntryPayload[] = [];

  for (const raw of value) {
    if (!isRecord(raw)) return null;

    const name = text(raw.name, 32);
    const rawPosition = text(raw.position, 16);
    const position = gameMode === 'haidou' ? HAIDOU_POSITION : rawPosition;
    const tier = text(raw.tier, 24);

    if (!name || !position || !tier) return null;
    if (gameMode === 'rift' && !POSITIONS.has(position)) return null;
    if (!TIERS.has(tier)) return null;

    const champions: ChampionRef[] = [];

    if (Array.isArray(raw.champions)) {
      for (const item of raw.champions) {
        if (!isRecord(item)) continue;
        const key = text(item.key, 40);
        const championName = text(item.name, 32);
        if (!key || !championName) continue;
        champions.push({ key, name: championName });
      }
    }

    out.push({
      name,
      position,
      tier,
      weightElo: num(raw.weightElo, 0),
      champions,
    });
  }

  return out;
}

function parsePayload(raw: unknown): SessionPayload | null {
  if (!isRecord(raw)) return null;

  const gameMode = parseGameMode(raw.gameMode);
  const blue = parseEntries(raw.blue, gameMode);
  const red = parseEntries(raw.red, gameMode);

  if (!blue || !red) return null;

  const mode = raw.mode === 'random' ? 'random' : 'balanced';

  return {
    createdAt: text(raw.createdAt, 40) || new Date().toISOString(),
    gameMode,
    mode,
    threshold: num(raw.threshold, 0.1),
    diff: num(raw.diff, 0),
    isReroll: raw.isReroll === true || raw.isReroll === 1 ? 1 : 0,
    blue,
    red,
  };
}

/** POST /api/group-sessions —— 上报一次分组结果 */
export async function handleGroupSessionPost(
  request: Request,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400, headers: cors });
  }

  const payload = parsePayload(body);

  if (!payload) {
    return Response.json(
      { ok: false, error: 'invalid_payload：需要蓝红各 5 人，位置与档位需合法' },
      { status: 400, headers: cors }
    );
  }

  // 同一个时间戳重复提交直接忽略（前端重试、双开都不会灌出重复记录）
  const id = `g${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const insertSession = env.DB.prepare(
    `INSERT INTO group_sessions (id, created_at, game_mode, mode, threshold, diff, is_reroll)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    id,
    payload.createdAt,
    payload.gameMode,
    payload.mode,
    payload.threshold,
    payload.diff,
    payload.isReroll
  );

  const insertEntry = env.DB.prepare(
    `INSERT INTO group_entries (session_id, player_name, position, tier, weight_elo, team_id)
     VALUES (?, ?, ?, ?, ?, ?)`
  );

  const insertChampion = env.DB.prepare(
    `INSERT INTO group_champions (session_id, player_name, champion_key, champion_name)
     VALUES (?, ?, ?, ?)`
  );

  const statements = [insertSession];

  for (const [teamId, list] of [
    [100, payload.blue],
    [200, payload.red],
  ] as const) {
    for (const entry of list) {
      statements.push(
        insertEntry.bind(id, entry.name, entry.position, entry.tier, entry.weightElo, teamId)
      );

      for (const champion of entry.champions) {
        statements.push(insertChampion.bind(id, entry.name, champion.key, champion.name));
      }
    }
  }

  await env.DB.batch(statements);

  return Response.json({ ok: true, id }, { status: 201, headers: cors });
}

/** GET /api/group-sessions?limit=12 —— 最近的分组记录（含 10 人位置） */
export async function handleGroupSessionsGet(
  url: URL,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  const limit = Math.min(
    Math.max(Number(url.searchParams.get('limit') ?? 20) || 20, 1),
    100
  );
  const offset = Math.max(Number(url.searchParams.get('offset') ?? 0) || 0, 0);

  // 默认只看已结算的（管理员结算过的对局）；可切到 all / pending
  const gameMode = parseGameMode(url.searchParams.get('gameMode'));
  const filterParam = url.searchParams.get('filter') ?? 'settled';
  const filter =
    filterParam === 'all' || filterParam === 'pending' ? filterParam : 'settled';
  const where =
    filter === 'settled'
      ? 'WHERE game_mode = ? AND result IS NOT NULL'
      : filter === 'pending'
        ? 'WHERE game_mode = ? AND result IS NULL'
        : 'WHERE game_mode = ?';

  const [totalRow, { results: sessions }] = await Promise.all([
    env.DB.prepare(`SELECT COUNT(*) AS n FROM group_sessions ${where}`)
      .bind(gameMode)
      .first<{ n: number }>(),
    env.DB.prepare(
      `SELECT id, created_at, game_mode, mode, threshold, diff, is_reroll, result, settled_at, note
       FROM group_sessions
       ${where}
       ORDER BY created_at DESC, id DESC
       LIMIT ? OFFSET ?`
    )
      .bind(gameMode, limit, offset)
      .all<{
      id: string;
      created_at: string;
      game_mode: string;
      mode: string;
      threshold: number;
      diff: number;
      is_reroll: number;
      result: string | null;
      settled_at: string | null;
      note: string | null;
    }>(),
  ]);

  const total = totalRow?.n ?? 0;

  const list = sessions ?? [];

  if (list.length === 0) {
    return Response.json({ ok: true, sessions: [], total, limit, offset }, { headers: cors });
  }

  const ids = list.map((row) => row.id);
  const placeholders = ids.map(() => '?').join(',');

  const { results: entries } = await env.DB.prepare(
    `SELECT session_id, player_name, position, tier, weight_elo, team_id
     FROM group_entries
     WHERE session_id IN (${placeholders})`
  )
    .bind(...ids)
    .all<{
      session_id: string;
      player_name: string;
      position: string;
      tier: string;
      weight_elo: number;
      team_id: number;
    }>();

  const { results: championRows } = await env.DB.prepare(
    `SELECT session_id, player_name, champion_key, champion_name
     FROM group_champions
     WHERE session_id IN (${placeholders})`
  )
    .bind(...ids)
    .all<{
      session_id: string;
      player_name: string;
      champion_key: string;
      champion_name: string;
    }>();

  const championsByKey = new Map<string, { key: string; name: string }[]>();

  for (const row of championRows ?? []) {
    const mapKey = `${row.session_id}|${row.player_name}`;
    const list = championsByKey.get(mapKey) ?? [];
    list.push({ key: row.champion_key, name: row.champion_name });
    championsByKey.set(mapKey, list);
  }

  interface EntryRow {
    session_id: string;
    player_name: string;
    position: string;
    tier: string;
    weight_elo: number;
    team_id: number;
    champions: { key: string; name: string }[];
  }

  const bySession = new Map<string, EntryRow[]>();

  for (const row of entries ?? []) {
    const list2 = bySession.get(row.session_id) ?? [];
    list2.push({ ...row, champions: [] });
    bySession.set(row.session_id, list2);
  }

  for (const list of bySession.values()) {
    for (const row of list) {
      row.champions = championsByKey.get(row.session_id + '|' + row.player_name) ?? [];
    }
  }

  return Response.json(
    {
      ok: true,
      gameMode,
      filter,
      total,
      limit,
      offset,
      sessions: list.map((session) => ({
        id: session.id,
        createdAt: session.created_at,
        gameMode: session.game_mode === 'haidou' ? 'haidou' : 'rift',
        mode: session.mode,
        threshold: session.threshold,
        diff: session.diff,
        isReroll: session.is_reroll === 1,
        result: session.result ?? null,
        settledAt: session.settled_at ?? null,
        note: session.note ?? null,
        blue: (bySession.get(session.id) ?? [])
          .filter((row) => row.team_id === 100)
          .map((row) => ({
            name: row.player_name,
            position: row.position,
            tier: row.tier,
            weightElo: row.weight_elo,
            champions: (row as { champions?: { key: string; name: string }[] }).champions ?? [],
          })),
        red: (bySession.get(session.id) ?? [])
          .filter((row) => row.team_id === 200)
          .map((row) => ({
            name: row.player_name,
            position: row.position,
            tier: row.tier,
            weightElo: row.weight_elo,
            champions: (row as { champions?: { key: string; name: string }[] }).champions ?? [],
          })),
      })),
    },
    { headers: cors }
  );
}

/** GET /api/group-stats?limit=50 —— 最近 N 次里每人各位置的次数 */
export async function handleGroupStatsGet(
  url: URL,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  // limit=0（或不传）表示不限次数；filter 默认只看已结算
  const rawLimit = Number(url.searchParams.get('limit') ?? 0) || 0;
  const scopeAll = rawLimit <= 0;
  const limit = Math.min(Math.max(rawLimit, 1), 5000);
  const gameMode = parseGameMode(url.searchParams.get('gameMode'));
  const filterParam = url.searchParams.get('filter') ?? 'settled';
  const filter =
    filterParam === 'all' || filterParam === 'pending' ? filterParam : 'settled';
  const where =
    filter === 'settled'
      ? 'WHERE s.game_mode = ? AND s.result IS NOT NULL'
      : filter === 'pending'
        ? 'WHERE s.game_mode = ? AND s.result IS NULL'
        : 'WHERE s.game_mode = ?';

  const sql = scopeAll
    ? `SELECT e.player_name, e.position, COUNT(*) AS n
       FROM group_entries e
       JOIN group_sessions s ON s.id = e.session_id
       ${where}
       GROUP BY e.player_name, e.position`
    : `SELECT e.player_name, e.position, COUNT(*) AS n
       FROM group_entries e
       JOIN (
         SELECT id, game_mode, result FROM group_sessions WHERE game_mode = ? ORDER BY created_at DESC LIMIT ?
       ) s ON s.id = e.session_id
       ${where}
       GROUP BY e.player_name, e.position`;

  const stmt = env.DB.prepare(sql);
  const { results } = await (scopeAll ? stmt.bind(gameMode) : stmt.bind(gameMode, limit, gameMode)).all<{
    player_name: string;
    position: string;
    n: number;
  }>();

  const map = new Map<
    string,
    { name: string; total: number; counts: Record<string, number> }
  >();

  for (const row of results ?? []) {
    let stat = map.get(row.player_name);

    if (!stat) {
      stat = {
        name: row.player_name,
        total: 0,
        counts: { top: 0, jungle: 0, mid: 0, adc: 0, support: 0 },
      };
      map.set(row.player_name, stat);
    }

    stat.counts[row.position] = (stat.counts[row.position] ?? 0) + row.n;
    stat.total += row.n;
  }

  const players = [...map.values()].sort((a, b) => b.total - a.total);

  return Response.json(
    { ok: true, scope: scopeAll ? 'all' : limit, players },
    { headers: cors }
  );
}
/** GET /api/champion-stats?limit=100 —— 最近 N 次分组里各英雄被抽到几次 */
export async function handleChampionStatsGet(
  url: URL,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  const rawLimit = Number(url.searchParams.get('limit') ?? 0) || 0;
  const scopeAll = rawLimit <= 0;
  const limit = Math.min(Math.max(rawLimit, 1), 5000);
  const gameMode = parseGameMode(url.searchParams.get('gameMode'));
  const filterParam = url.searchParams.get('filter') ?? 'settled';
  const filter =
    filterParam === 'all' || filterParam === 'pending' ? filterParam : 'settled';
  const where =
    filter === 'settled'
      ? 'WHERE s.game_mode = ? AND s.result IS NOT NULL'
      : filter === 'pending'
        ? 'WHERE s.game_mode = ? AND s.result IS NULL'
        : 'WHERE s.game_mode = ?';

  const sql = scopeAll
    ? `SELECT c.champion_name AS name, c.champion_key AS key,
              COUNT(*) AS picks,
              COUNT(DISTINCT c.session_id) AS sessions,
              COUNT(DISTINCT c.player_name) AS players
       FROM group_champions c
       JOIN group_sessions s ON s.id = c.session_id
       ${where}
       GROUP BY c.champion_key
       ORDER BY picks DESC, name ASC`
    : `SELECT c.champion_name AS name, c.champion_key AS key,
              COUNT(*) AS picks,
              COUNT(DISTINCT c.session_id) AS sessions,
              COUNT(DISTINCT c.player_name) AS players
       FROM group_champions c
       JOIN (
         SELECT id, game_mode, result FROM group_sessions WHERE game_mode = ? ORDER BY created_at DESC LIMIT ?
       ) s ON s.id = c.session_id
       ${where}
       GROUP BY c.champion_key
       ORDER BY picks DESC, name ASC`;

  const stmt = env.DB.prepare(sql);
  const { results } = await (scopeAll ? stmt.bind(gameMode) : stmt.bind(gameMode, limit, gameMode)).all<{
      name: string;
      key: string;
      picks: number;
      sessions: number;
      players: number;
    }>();

  return Response.json(
    { ok: true, scope: scopeAll ? 'all' : limit, champions: results ?? [] },
    { headers: cors }
  );
}
