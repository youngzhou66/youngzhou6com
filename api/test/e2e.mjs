/**
 * 后端端到端测试：不需要 Cloudflare 账号、不需要网络。
 *
 * 做法：
 *   1. 用 esbuild 把 src/index.ts 打成单个 ESM
 *   2. 用 node:sqlite 建一个真 SQLite 库，套一层 D1 兼容层
 *   3. 把打包后的 Worker 当普通 fetch handler 直接调用，走一遍完整 HTTP 流程
 *
 * 运行：npm test
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { build } from 'esbuild';

const API_DIR = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

// ---------- 1. 打包 Worker ----------
const bundlePath = path.join(os.tmpdir(), `lol-stats-worker-${Date.now()}.mjs`);
await build({
  entryPoints: [path.join(API_DIR, 'src/index.ts')],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  outfile: bundlePath,
  logLevel: 'silent',
});

const { default: worker } = await import(`file://${bundlePath.replace(/\\/g, '/')}`);

// ---------- 2. D1 兼容层（基于 node:sqlite） ----------
const schema = fs.readFileSync(path.join(API_DIR, 'db/schema.sql'), 'utf8');
const db = new DatabaseSync(':memory:');
db.exec(schema);

class Stmt {
  constructor(database, sql, params = []) {
    this.database = database;
    this.sql = sql;
    this.params = params;
  }

  bind(...params) {
    return new Stmt(this.database, this.sql, params);
  }

  runSync() {
    this.database.prepare(this.sql).run(...this.params);
    return { success: true };
  }

  async all() {
    return {
      success: true,
      results: this.database.prepare(this.sql).all(...this.params),
    };
  }

  async first() {
    const rows = this.database.prepare(this.sql).all(...this.params);
    return rows[0] ?? null;
  }

  async run() {
    return this.runSync();
  }
}

class D1Shim {
  constructor(database) {
    this.database = database;
  }

  prepare(sql) {
    return new Stmt(this.database, sql);
  }

  async batch(statements) {
    this.database.exec('BEGIN');
    try {
      const results = statements.map((statement) => statement.runSync());
      this.database.exec('COMMIT');
      return results;
    } catch (error) {
      this.database.exec('ROLLBACK');
      throw error;
    }
  }
}

const env = {
  DB: new D1Shim(db),
  UPLOAD_KEY: 'test-key-123',
  ALLOWED_ORIGINS: 'https://youngzhou6.space,http://localhost:3000',
};

// ---------- 3. 断言工具 ----------
let passed = 0;
let failed = 0;

function check(name, condition, detail = '') {
  if (condition) {
    passed++;
    console.log(`  PASS  ${name}`);
  } else {
    failed++;
    console.log(`  FAIL  ${name}${detail ? `  <-- ${detail}` : ''}`);
  }
}

async function call(method, urlPath, { body, headers = {} } = {}) {
  const request = new Request(`https://api.test${urlPath}`, {
    method,
    headers: {
      ...(body ? { 'content-type': 'application/json' } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const response = await worker.fetch(request, env);
  const text = await response.text();

  return {
    status: response.status,
    headers: response.headers,
    data: text ? JSON.parse(text) : null,
  };
}

// ---------- 4. 测试数据 ----------
const BLUE = [
  { name: '10子', champ: 31, k: 5, d: 3, a: 7, cs: 187, dmg: 23456, vis: 34 },
  { name: '孤独娱乐', champ: 103, k: 9, d: 2, a: 12, cs: 210, dmg: 32100, vis: 41 },
  { name: '吕庚辰', champ: 412, k: 2, d: 6, a: 18, cs: 45, dmg: 9800, vis: 88 },
  { name: '跟我拼爹', champ: 64, k: 7, d: 4, a: 9, cs: 156, dmg: 21000, vis: 30 },
  { name: 'wedeon', champ: 145, k: 11, d: 3, a: 6, cs: 245, dmg: 35200, vis: 22 },
];

const RED = [
  { name: '青衫持刹那', champ: 86, k: 3, d: 7, a: 4, cs: 165, dmg: 18000, vis: 25 },
  { name: '橙子多多l', champ: 121, k: 6, d: 5, a: 8, cs: 142, dmg: 19500, vis: 33 },
  { name: '万一赢了呢', champ: 61, k: 8, d: 6, a: 10, cs: 198, dmg: 27800, vis: 29 },
  { name: '童话书', champ: 222, k: 4, d: 8, a: 5, cs: 201, dmg: 24100, vis: 18 },
  { name: '许天麒', champ: 40, k: 1, d: 9, a: 14, cs: 38, dmg: 6100, vis: 71 },
];

function buildMatch(gameId, blueWin) {
  const positions = {
    100: ['TOP', 'MID', 'UTILITY', 'JUNGLE', 'BOTTOM'],
    200: ['TOP', 'JUNGLE', 'MID', 'BOTTOM', 'UTILITY'],
  };

  const rows = [
    ...BLUE.map((player, index) => ({ ...player, teamId: 100, position: positions[100][index], win: blueWin })),
    ...RED.map((player, index) => ({ ...player, teamId: 200, position: positions[200][index], win: !blueWin })),
  ];

  return {
    gameId,
    queueId: 0,
    mode: 'CLASSIC',
    patch: '16.20',
    playedAt: new Date(Date.now() - gameId * 3600_000).toISOString(),
    durationSec: 1820,
    winningTeam: blueWin ? 100 : 200,
    participants: rows.map((row) => ({
      summonerName: row.name,
      playerName: row.name,
      teamId: row.teamId,
      position: row.position,
      championId: row.champ,
      win: row.win,
      kills: row.k,
      deaths: row.d,
      assists: row.a,
      cs: row.cs,
      gold: 12000,
      damageToChampions: row.dmg,
      damageTaken: 20000,
      visionScore: row.vis,
      wardsPlaced: 10,
      wardsKilled: 3,
      items: [3153, 3047, 3111],
      spells: [4, 12],
    })),
  };
}

const AUTH = { 'x-upload-key': 'test-key-123' };

// ---------- 5. 用例 ----------
console.log('\n=== 1. 健康检查 ===');
const health = await call('GET', '/api/health');
check('GET /api/health -> 200', health.status === 200, `status=${health.status}`);
check('返回 service 名', health.data?.service === 'lol-stats-api', JSON.stringify(health.data));

console.log('\n=== 2. 鉴权 ===');
const noKey = await call('POST', '/api/matches', { body: buildMatch(1, true) });
check('没有 X-Upload-Key -> 401', noKey.status === 401, `status=${noKey.status}`);

const wrongKey = await call('POST', '/api/matches', {
  body: buildMatch(1, true),
  headers: { 'x-upload-key': 'wrong' },
});
check('错误密钥 -> 401', wrongKey.status === 401, `status=${wrongKey.status}`);

console.log('\n=== 3. 上传三局 ===');
const first = await call('POST', '/api/matches', { body: buildMatch(1001, true), headers: AUTH });
check('第一局 -> 201', first.status === 201, `status=${first.status}`);
check('写入 10 人', first.data?.participants === 10, `participants=${first.data?.participants}`);

const second = await call('POST', '/api/matches', { body: buildMatch(1002, true), headers: AUTH });
check('第二局 -> 201', second.status === 201, `status=${second.status}`);

const third = await call('POST', '/api/matches', { body: buildMatch(1003, false), headers: AUTH });
check('第三局（红方赢）-> 201', third.status === 201, `status=${third.status}`);

console.log('\n=== 4. 幂等去重 ===');
const duplicate = await call('POST', '/api/matches', { body: buildMatch(1001, true), headers: AUTH });
check('重复上传同一局 -> 200', duplicate.status === 200, `status=${duplicate.status}`);
check('标记 duplicate=true', duplicate.data?.duplicate === true, JSON.stringify(duplicate.data));

console.log('\n=== 5. 参数校验 ===');
const badDate = await call('POST', '/api/matches', {
  body: { gameId: 2001, playedAt: 'not-a-date', durationSec: 100, participants: [] },
  headers: AUTH,
});
check('非法 playedAt -> 400', badDate.status === 400, `status=${badDate.status}`);

const emptyParticipants = await call('POST', '/api/matches', {
  body: {
    gameId: 2002,
    playedAt: new Date().toISOString(),
    durationSec: 100,
    participants: [],
  },
  headers: AUTH,
});
check('参与者为空 -> 400', emptyParticipants.status === 400, `status=${emptyParticipants.status}`);

console.log('\n=== 6. 统计聚合 ===');
const stats = await call('GET', '/api/stats/players');
check('统计接口 -> 200', stats.status === 200, `status=${stats.status}`);
check('总场次 3', stats.data?.totalMatches === 3, `totalMatches=${stats.data?.totalMatches}`);
check('玩家数 10', stats.data?.players?.length === 10, `players=${stats.data?.players?.length}`);

const player = stats.data?.players?.find((row) => row.playerName === '10子');
check('10子 打了 3 场', player?.games === 3, `games=${player?.games}`);
check('10子 胜 2 场', player?.wins === 2, `wins=${player?.wins}`);
check('10子 胜率 = 2/3', Math.abs((player?.winRate ?? 0) - 2 / 3) < 0.001, `winRate=${player?.winRate}`);
check('10子 场均补刀 = 187', Math.abs((player?.avgCs ?? 0) - 187) < 0.01, `avgCs=${player?.avgCs}`);
check(
  '10子 CS/分 = 187*60/1820',
  Math.abs((player?.avgCsPerMin ?? 0) - (187 * 60) / 1820) < 0.2,
  `avgCsPerMin=${player?.avgCsPerMin}`
);

const redPlayer = stats.data?.players?.find((row) => row.playerName === '青衫持刹那');
check('青衫持刹那 胜 1 场', redPlayer?.wins === 1, `wins=${redPlayer?.wins}`);

console.log('\n=== 7. 对局列表与详情 ===');
const list = await call('GET', '/api/matches?limit=10');
check('列表 -> 200', list.status === 200, `status=${list.status}`);
check('列表有 3 局', list.data?.matches?.length === 3, `len=${list.data?.matches?.length}`);
check(
  '列表按时间倒序',
  new Date(list.data.matches[0].played_at) > new Date(list.data.matches[1].played_at),
  '排序不对'
);

const detail = await call('GET', '/api/matches/1002');
check('详情 -> 200', detail.status === 200, `status=${detail.status}`);
check('详情含 10 人', detail.data?.participants?.length === 10, `len=${detail.data?.participants?.length}`);
check('详情里有补刀字段', typeof detail.data?.participants?.[0]?.cs === 'number', 'cs 缺失');

const missing = await call('GET', '/api/matches/999999');
check('不存在的对局 -> 404', missing.status === 404, `status=${missing.status}`);

console.log('\n=== 8. CORS ===');
const preflight = await call('OPTIONS', '/api/matches', {
  headers: { origin: 'https://youngzhou6.space' },
});
check('预检 -> 204', preflight.status === 204, `status=${preflight.status}`);
check(
  '白名单 Origin 被回显',
  preflight.headers.get('access-control-allow-origin') === 'https://youngzhou6.space',
  preflight.headers.get('access-control-allow-origin') ?? 'null'
);

const blocked = await call('OPTIONS', '/api/matches', {
  headers: { origin: 'https://evil.example.com' },
});
check(
  '非白名单 Origin 不回显',
  blocked.headers.get('access-control-allow-origin') === null,
  blocked.headers.get('access-control-allow-origin') ?? 'null'
);

console.log('\n=== 9. 分组历史（摇骰子记录）===');

const POS = ['top', 'jungle', 'mid', 'adc', 'support'];
const groupBody = (overrides = {}) => ({
  createdAt: new Date().toISOString(),
  mode: 'balanced',
  threshold: 0.1,
  diff: 12.5,
  blue: POS.map((position, index) => ({
    name: `蓝${index}`,
    position,
    tier: 'npc',
    weightElo: 100,
    champions: [
      { key: `blue${index}a`, name: `蓝英雄${index}甲` },
      { key: `blue${index}b`, name: `蓝英雄${index}乙` },
    ],
  })),
  red: POS.map((position, index) => ({
    name: `红${index}`,
    position,
    tier: 'npc',
    weightElo: 100,
    champions: [{ key: `red${index}a`, name: `红英雄${index}甲` }],
  })),
  ...overrides,
});

const grouped = await call('POST', '/api/group-sessions', { body: groupBody() });
check('正常分组上报 -> 201', grouped.status === 201, `status=${grouped.status}`);

const rerolled = await call('POST', '/api/group-sessions', {
  body: groupBody({ isReroll: true }),
});
check('重抽上报 -> 201', rerolled.status === 201, `status=${rerolled.status}`);

const groupList = await call('GET', '/api/group-sessions?limit=10&filter=all');
check('分组列表 -> 200', groupList.status === 200, `status=${groupList.status}`);
check('列表有 2 条', groupList.data?.sessions?.length === 2, `len=${groupList.data?.sessions?.length}`);

const [latest, previous] = groupList.data?.sessions ?? [];
check(
  '最新一条 isReroll=true（重抽标记能读出来）',
  latest?.isReroll === true,
  `isReroll=${latest?.isReroll}`
);
check(
  '上一条 isReroll=false（正常分组不带标记）',
  previous?.isReroll === false,
  `isReroll=${previous?.isReroll}`
);
check('列表返回 total', typeof groupList.data?.total === 'number', `total=${groupList.data?.total}`);
check(
  '蓝队 5 人且带英雄',
  latest?.blue?.length === 5 && latest?.blue?.[0]?.champions?.length === 2,
  `blue=${latest?.blue?.length} champs=${latest?.blue?.[0]?.champions?.length}`
);

const championStats = await call('GET', '/api/champion-stats?limit=50&filter=all');
check('英雄统计 -> 200', championStats.status === 200, `status=${championStats.status}`);
check(
  '英雄统计有数据（20 人次）',
  (championStats.data?.champions ?? []).length > 0,
  `n=${(championStats.data?.champions ?? []).length}`
);
check(
  '同一英雄被记 2 次',
  (championStats.data?.champions ?? []).some((item) => item.picks === 2),
  '没有 picks=2 的英雄'
);

const positionStats = await call('GET', '/api/group-stats?limit=10&filter=all');
check('位置统计 -> 200', positionStats.status === 200, `status=${positionStats.status}`);
check(
  '位置统计覆盖 10 人',
  (positionStats.data?.players ?? []).length === 10,
  `players=${(positionStats.data?.players ?? []).length}`
);

const badGroup = await call('POST', '/api/group-sessions', {
  body: { ...groupBody(), blue: [] },
});
check('蓝队为空 -> 400', badGroup.status === 400, `status=${badGroup.status}`);


console.log('\n=== 11. 对局统计（已结算）===');
const gameStatsEmpty = await call('GET', '/api/game-stats');
check('game-stats -> 200', gameStatsEmpty.status === 200, `status=${gameStatsEmpty.status}`);
check(
  '无结算时 settledSessions=0',
  gameStatsEmpty.data?.overview?.settledSessions === 0,
  `settled=${gameStatsEmpty.data?.overview?.settledSessions}`
);

// 再补一场，让英雄样本达到 3 次（低于阈值不统计）
const extra = await call('POST', '/api/group-sessions', { body: groupBody({ isReroll: true }) });
check('补第 3 场 -> 201', extra.status === 201, `status=${extra.status}`);

// 直接给这三条分组打上结果（模拟管理员结算）
const settledList = await call('GET', '/api/group-sessions?limit=3&filter=pending');
const targetIds = (settledList.data?.sessions ?? []).map((s) => s.id);
check('待结算有 3 条', targetIds.length === 3, `len=${targetIds.length}`);

// 直接改库模拟管理员结算（e2e 里没有 ADMIN_PASSWORD secret）
for (const [index, sessionId] of targetIds.entries()) {
  db.exec(
    `UPDATE group_sessions SET result = '${index % 2 === 0 ? 'blue' : 'red'}',
     settled_at = '2026-01-01T00:00:00.000Z' WHERE id = '${sessionId}'`
  );
}

const settledListAfter = await call('GET', '/api/group-sessions?filter=settled');
check(
  '已结算筛选能查到 3 条',
  settledListAfter.data?.total === 3,
  `total=${settledListAfter.data?.total}`
);

const filledStats = await call('GET', '/api/game-stats');
check('有结算数据时 game-stats -> 200', filledStats.status === 200, `status=${filledStats.status}`);
check(
  '统计到 3 场',
  filledStats.data?.overview?.settledSessions === 3,
  `settled=${filledStats.data?.overview?.settledSessions}`
);
check(
  '玩家胜率有数据',
  (filledStats.data?.players ?? []).length === 10,
  `players=${(filledStats.data?.players ?? []).length}`
);
check(
  '预测命中率已计算',
  typeof filledStats.data?.overview?.predict?.hitRate === 'number',
  'hitRate 缺失'
);
check(
  '英雄胜率有数据',
  (filledStats.data?.champions ?? []).length > 0,
  `champions=${(filledStats.data?.champions ?? []).length}`
);

for (const [index, sessionId] of targetIds.entries()) {
  const res = await call('POST', '/api/admin/settle', {
    body: { sessionId, result: index === 0 ? 'blue' : 'red' },
    headers: { authorization: 'Bearer test-token-should-fail' },
  });
  check(`未授权结算被拒 (#${index})`, res.status === 401, `status=${res.status}`);
}

const gameStatsAfter = await call('GET', '/api/game-stats');
check('game-stats 仍 200', gameStatsAfter.status === 200, `status=${gameStatsAfter.status}`);

console.log('\n=== 12. 未知路由 ===');
const notFound = await call('GET', '/api/nope');
check('未知路由 -> 404', notFound.status === 404, `status=${notFound.status}`);

console.log(`\n结果：${passed} 通过 / ${failed} 失败\n`);
fs.rmSync(bundlePath, { force: true });
process.exit(failed === 0 ? 0 : 1);
