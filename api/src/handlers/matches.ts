import { checkUploadKey, json } from '../lib/http';
import { validateMatchPayload } from '../lib/validate';
import type { Env } from '../types';

/** POST /api/matches —— 上报一局（需要 X-Upload-Key） */
export async function handleMatchesPost(
  request: Request,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  if (!checkUploadKey(request, env)) {
    return json({ ok: false, error: 'unauthorized' }, 401, cors);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400, cors);
  }

  const result = validateMatchPayload(body);
  if (!result.ok) {
    return json({ ok: false, error: result.error }, 400, cors);
  }

  const match = result.value;

  const existing = await env.DB.prepare('SELECT id FROM matches WHERE id = ?')
    .bind(match.gameId)
    .first<{ id: string }>();

  if (existing) {
    return json({ ok: true, duplicate: true, gameId: match.gameId }, 200, cors);
  }

  const insertMatch = env.DB.prepare(
    `INSERT INTO matches
       (id, queue_id, mode, patch, played_at, duration_sec, winning_team, uploaded_by, raw_json, bans_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    match.gameId,
    match.queueId,
    match.mode ?? null,
    match.patch ?? null,
    match.playedAt,
    match.durationSec,
    match.winningTeam,
    match.uploadedBy ?? null,
    JSON.stringify(match).slice(0, 200_000),
    match.bans ? JSON.stringify(match.bans) : null
  );

  const insertParticipant = env.DB.prepare(
    `INSERT INTO participants
       (match_id, summoner_name, player_name, team_id, position, champion_id, champion_name,
        win, kills, deaths, assists, cs, gold, damage_to_champions, damage_taken,
        vision_score, wards_placed, wards_killed, items_json, spells_json, perks_json, badges_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  const statements = [
    insertMatch,
    ...match.participants.map((p) =>
      insertParticipant.bind(
        match.gameId,
        p.summonerName,
        p.playerName,
        p.teamId,
        p.position ?? null,
        p.championId ?? null,
        p.championName ?? null,
        p.win ? 1 : 0,
        p.kills,
        p.deaths,
        p.assists,
        p.cs,
        p.gold,
        p.damageToChampions,
        p.damageTaken,
        p.visionScore,
        p.wardsPlaced,
        p.wardsKilled,
        p.items ? JSON.stringify(p.items) : null,
        p.spells ? JSON.stringify(p.spells) : null,
        p.perks ? JSON.stringify(p.perks) : null,
        p.badges ? JSON.stringify(p.badges) : null
      )
    ),
  ];

  await env.DB.batch(statements);

  return json(
    { ok: true, gameId: match.gameId, participants: match.participants.length },
    201,
    cors
  );
}

/** GET /api/matches?limit=20&offset=0 —— 对局列表（分页，按时间倒序） */
export async function handleMatchesGet(
  url: URL,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  const limit = Math.min(Math.max(Number(url.searchParams.get('limit') ?? 20), 1), 100);
  const offset = Math.max(Number(url.searchParams.get('offset') ?? 0) || 0, 0);

  const [totalRow, { results }] = await Promise.all([
    env.DB.prepare('SELECT COUNT(*) AS n FROM matches').first<{ n: number }>(),
    env.DB.prepare(
      `SELECT m.id, m.queue_id, m.mode, m.patch, m.played_at, m.duration_sec, m.winning_team,
              (SELECT COUNT(*) FROM participants p WHERE p.match_id = m.id) AS player_count
       FROM matches m
       ORDER BY m.played_at DESC, m.id DESC
       LIMIT ? OFFSET ?`
    )
      .bind(limit, offset)
      .all(),
  ]);

  const total = totalRow?.n ?? 0;

  return json(
    { ok: true, matches: results ?? [], total, limit, offset },
    200,
    cors
  );
}

/** GET /api/matches/:id —— 单局详情 */
export async function handleMatchGet(
  id: string,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  const match = await env.DB.prepare('SELECT * FROM matches WHERE id = ?')
    .bind(id)
    .first();

  if (!match) return json({ ok: false, error: 'not_found' }, 404, cors);

  const { results } = await env.DB.prepare(
    `SELECT summoner_name, player_name, team_id, position, champion_id, champion_name,
            win, kills, deaths, assists, cs, gold, damage_to_champions, damage_taken,
            vision_score, wards_placed, wards_killed, items_json, spells_json, perks_json, badges_json
     FROM participants WHERE match_id = ? ORDER BY team_id, position`
  )
    .bind(id)
    .all();

  return json({ ok: true, match, participants: results ?? [] }, 200, cors);
}
