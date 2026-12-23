/**
 * 对局统计（只统计已结算的抽签）。
 *
 * 数据来源是「抽签 + 结果」：
 *   group_sessions.result IS NOT NULL  ← 代表这局真的打了
 *
 * 一次查询把已结算的 entries 与 champions 拉出来，在 JS 里聚合。
 * 数据量小（每场 10 行 entries、20~30 行 champions），比写十几条 SQL 更清晰。
 */

import type { Env } from '../types';

const POSITIONS = ['top', 'jungle', 'mid', 'adc', 'support'] as const;
type Position = (typeof POSITIONS)[number];

const POSITION_LABEL: Record<Position, string> = {
  top: '上单',
  jungle: '打野',
  mid: '中单',
  adc: 'AD',
  support: '辅助',
};

/** 不设样本门槛：1 场也统计（按用户要求，先看全量） */
const MIN_PAIR_GAMES = 1;
const MIN_CHAMPION_PICKS = 1;

interface EntryRow {
  session_id: string;
  result: string;
  diff: number;
  created_at: string;
  player_name: string;
  position: string;
  team_id: number;
  weight_elo: number;
}

interface ChampionRow {
  session_id: string;
  player_name: string;
  champion_key: string;
  champion_name: string;
}

interface Tally {
  games: number;
  wins: number;
}

function emptyTally(): Tally {
  return { games: 0, wins: 0 };
}

function winRate(tally: Tally): number {
  return tally.games > 0 ? tally.wins / tally.games : 0;
}

export async function handleGameStatsGet(
  url: URL,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  const gameMode = url.searchParams.get('gameMode') === 'haidou' ? 'haidou' : 'rift';

  const settledRes = await env.DB.prepare(
    `SELECT e.session_id AS session_id, s.result, s.diff, s.created_at,
            e.player_name, e.position, e.team_id, e.weight_elo
     FROM group_sessions s
     JOIN group_entries e ON e.session_id = s.id
     WHERE s.game_mode = ? AND s.result IS NOT NULL
     ORDER BY s.created_at ASC`
  )
    .bind(gameMode)
    .all<EntryRow>();

  const rows = settledRes.results ?? [];
  const sessionIds = [...new Set(rows.map((row) => row.session_id))];

  let championRows: ChampionRow[] = [];

  if (sessionIds.length > 0) {
    const placeholders = sessionIds.map(() => '?').join(',');
    const { results } = await env.DB.prepare(
      `SELECT session_id, player_name, champion_key, champion_name
       FROM group_champions
       WHERE session_id IN (${placeholders})`
    )
      .bind(...sessionIds)
      .all<ChampionRow>();

    championRows = results ?? [];
  }

  // ---------- 按场次分组 ----------
  interface SessionInfo {
    id: string;
    result: 'blue' | 'red';
    diff: number;
    createdAt: string;
    entries: EntryRow[];
  }

  const sessions = new Map<string, SessionInfo>();

  for (const row of rows) {
    let session = sessions.get(row.session_id);

    if (!session) {
      session = {
        id: row.session_id,
        result: row.result === 'blue' ? 'blue' : 'red',
        diff: row.diff,
        createdAt: row.created_at,
        entries: [],
      };
      sessions.set(row.session_id, session);
    }

    session.entries.push(row);
  }

  const sessionList = [...sessions.values()];

  // ---------- 总览 ----------
  let predictSamples = 0;
  let predictHits = 0;

  const diffBuckets = [
    { label: '分差 < 10', min: 0, max: 10, samples: 0, blueWins: 0 },
    { label: '分差 10~30', min: 10, max: 30, samples: 0, blueWins: 0 },
    { label: '分差 ≥ 30', min: 30, max: Infinity, samples: 0, blueWins: 0 },
  ];

  const playerStats = new Map<string, {
    tally: Tally;
    positions: Record<Position, Tally>;
    weightEloSum: number;
    results: { at: string; win: boolean }[];
  }>();

  const teammateStats = new Map<string, Tally>();
  const opponentStats = new Map<string, Tally>();

  function playerBucket(name: string) {
    let bucket = playerStats.get(name);

    if (!bucket) {
      bucket = {
        tally: emptyTally(),
        positions: {
          top: emptyTally(),
          jungle: emptyTally(),
          mid: emptyTally(),
          adc: emptyTally(),
          support: emptyTally(),
        },
        weightEloSum: 0,
        results: [],
      };
      playerStats.set(name, bucket);
    }

    return bucket;
  }

  for (const session of sessionList) {
    const blue = session.entries.filter((entry) => entry.team_id === 100);
    const red = session.entries.filter((entry) => entry.team_id === 200);

    if (blue.length === 0 || red.length === 0) continue;

    const blueElo = blue.reduce((sum, entry) => sum + entry.weight_elo, 0);
    const redElo = red.reduce((sum, entry) => sum + entry.weight_elo, 0);

    // 预测命中：赛前加权 ELO 高的一方是否真的赢（平分不计入）
    if (Math.abs(blueElo - redElo) > 0.001) {
      predictSamples++;
      const predicted = blueElo > redElo ? 'blue' : 'red';
      if (predicted === session.result) predictHits++;
    }

    // 分差分段：蓝方在各自区间的胜率（数据保留，页面不单列蓝方胜率）
    const bucket = diffBuckets.find((item) => session.diff >= item.min && session.diff < item.max);
    if (bucket) {
      bucket.samples++;
      if (session.result === 'blue') bucket.blueWins++;
    }

    // 玩家 + 搭档 + 对手
    const all = session.entries;

    for (const entry of all) {
      const win =
        (entry.team_id === 100 && session.result === 'blue') ||
        (entry.team_id === 200 && session.result === 'red');

      const bucket2 = playerBucket(entry.player_name);
      bucket2.tally.games++;
      if (win) bucket2.tally.wins++;
      bucket2.weightEloSum += entry.weight_elo;
      bucket2.results.push({ at: session.createdAt, win });

      const position = POSITIONS.includes(entry.position as Position)
        ? (entry.position as Position)
        : null;

      if (position) {
        bucket2.positions[position].games++;
        if (win) bucket2.positions[position].wins++;
      }
    }

    // 搭档 / 对手：每场只扫一遍，不能放进上面按玩家遍历的循环里（会重复 10 次）
    // 同队：无序 key，每对只记一次（两人胜负相同）
    // 对手：有序 key，A 视角和 B 视角各记一次（各自胜负相反，都是有效数据）
    for (let i = 0; i < all.length; i++) {
      const a = all[i];
      const aWin =
        (a.team_id === 100 && session.result === 'blue') ||
        (a.team_id === 200 && session.result === 'red');

      for (let j = 0; j < all.length; j++) {
        if (i === j) continue;

        const b = all[j];

        if (a.team_id === b.team_id) {
          if (i > j) continue;

          const key = [a.player_name, b.player_name].sort().join('||');
          const tally = teammateStats.get(key) ?? emptyTally();
          tally.games++;
          if (aWin) tally.wins++;
          teammateStats.set(key, tally);
        } else {
          const key = `${a.player_name}||${b.player_name}`;
          const tally = opponentStats.get(key) ?? emptyTally();
          tally.games++;
          if (aWin) tally.wins++;
          opponentStats.set(key, tally);
        }
      }
    }
  }

  // ---------- 对位胜率（同位置 蓝 vs 红）----------
  interface MatchupRecord {
    position: Position;
    a: string;
    b: string;
    games: number;
    aWins: number;
  }

  const matchupMap = new Map<string, MatchupRecord>();

  if (gameMode === 'rift') {
    for (const session of sessionList) {
      const blueEntries = session.entries.filter((entry) => entry.team_id === 100);
      const redEntries = session.entries.filter((entry) => entry.team_id === 200);

      if (blueEntries.length !== 5 || redEntries.length !== 5) continue;

      const blueByPos = new Map(blueEntries.map((entry) => [entry.position, entry]));
      const redByPos = new Map(redEntries.map((entry) => [entry.position, entry]));

      for (const position of POSITIONS) {
        const a = blueByPos.get(position);
        const b = redByPos.get(position);

        if (!a || !b) continue;

        const key = `${position}||${a.player_name}||${b.player_name}`;
        const record = matchupMap.get(key) ?? {
          position,
          a: a.player_name,
          b: b.player_name,
          games: 0,
          aWins: 0,
        };

        record.games++;
        if (session.result === 'blue') record.aWins++;
        matchupMap.set(key, record);
      }
    }
  }

  const matchups = [...matchupMap.values()]
    .map((record) => ({
      ...record,
      aWinRate: record.games > 0 ? record.aWins / record.games : 0,
    }))
    .sort((x, y) => y.games - x.games || y.aWinRate - x.aWinRate);

  // ---------- 玩家列表 ----------
  const players = [...playerStats.entries()]
    .map(([name, bucket]) => {
      // 当前连胜/连败（按时间正序，取末尾连续相同结果）
      const results = [...bucket.results].sort((a, b) => a.at.localeCompare(b.at));
      let streak = 0;

      if (results.length > 0) {
        const lastWin = results[results.length - 1].win;
        for (let i = results.length - 1; i >= 0; i--) {
          if (results[i].win === lastWin) streak++;
          else break;
        }
        streak = lastWin ? streak : -streak;
      }

      return {
        name,
        games: bucket.tally.games,
        wins: bucket.tally.wins,
        winRate: winRate(bucket.tally),
        avgWeightElo: bucket.tally.games > 0 ? bucket.weightEloSum / bucket.tally.games : 0,
        streak,
        positions: POSITIONS.map((position) => ({
          position,
          label: POSITION_LABEL[position],
          games: bucket.positions[position].games,
          wins: bucket.positions[position].wins,
          winRate: winRate(bucket.positions[position]),
        })).filter((item) => item.games > 0),
      };
    })
    .sort((a, b) => b.winRate - a.winRate || b.games - a.games);

  // ---------- 搭档 / 对手 ----------
  function pairList(map: Map<string, Tally>) {
    return [...map.entries()]
      .filter(([, tally]) => tally.games >= MIN_PAIR_GAMES)
      .map(([key, tally]) => {
        const [a, b] = key.split('||');

        return {
          a,
          b,
          games: tally.games,
          wins: tally.wins,
          winRate: winRate(tally),
        };
      });
  }

  const teammates = pairList(teammateStats)
    .sort((x, y) => y.winRate - x.winRate || y.games - x.games)
    .slice(0, 30);

  const opponents = pairList(opponentStats)
    .sort((x, y) => x.winRate - y.winRate || y.games - x.games)
    .slice(0, 30);

  // ---------- 英雄 ----------
  const championMap = new Map<string, {
    key: string;
    name: string;
    picks: number;
    wins: number;
    positions: Map<Position, Tally>;
  }>();

  const sessionById = sessions;

  for (const row of championRows) {
    const session = sessionById.get(row.session_id);
    if (!session) continue;

    const entry = session.entries.find(
      (item) => item.player_name === row.player_name && item.session_id === row.session_id
    );
    if (!entry) continue;

    const win =
      (entry.team_id === 100 && session.result === 'blue') ||
      (entry.team_id === 200 && session.result === 'red');

    let bucket = championMap.get(row.champion_key);

    if (!bucket) {
      bucket = {
        key: row.champion_key,
        name: row.champion_name,
        picks: 0,
        wins: 0,
        positions: new Map(),
      };
      championMap.set(row.champion_key, bucket);
    }

    bucket.picks++;
    if (win) bucket.wins++;

    const position = POSITIONS.includes(entry.position as Position)
      ? (entry.position as Position)
      : null;

    if (position) {
      const tally = bucket.positions.get(position) ?? emptyTally();
      tally.games++;
      if (win) tally.wins++;
      bucket.positions.set(position, tally);
    }
  }

  const champions = [...championMap.values()]
    .filter((bucket) => bucket.picks >= MIN_CHAMPION_PICKS)
    .map((bucket) => ({
      key: bucket.key,
      name: bucket.name,
      picks: bucket.picks,
      wins: bucket.wins,
      winRate: bucket.picks > 0 ? bucket.wins / bucket.picks : 0,
      positions: [...bucket.positions.entries()].map(([position, tally]) => ({
        position,
        label: POSITION_LABEL[position],
        games: tally.games,
        wins: tally.wins,
        winRate: winRate(tally),
      })),
    }))
    .sort((a, b) => b.picks - a.picks || b.winRate - a.winRate)
    .slice(0, 40);

  const settledSessions = sessionList.length;

  return Response.json(
    {
      ok: true,
      gameMode,
      overview: {
        settledSessions,
        predict: {
          samples: predictSamples,
          hits: predictHits,
          hitRate: predictSamples > 0 ? predictHits / predictSamples : 0,
        },
        diffBuckets: diffBuckets.map((bucket) => ({
          label: bucket.label,
          samples: bucket.samples,
          blueWinRate: bucket.samples > 0 ? bucket.blueWins / bucket.samples : 0,
        })),
      },
      players,
      matchups,
      teammates,
      opponents,
      champions,
    },
    { headers: cors }
  );
}
