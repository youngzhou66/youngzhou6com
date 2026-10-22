import { json } from '../lib/http';
import type { Env } from '../types';

/**
 * GET /api/stats/players
 * 第一版只做胜率相关：场次 / 胜负 / 胜率 / 场均 KDA / 场均补刀 / CS每分钟
 * 后续加指标只需要在这里追加字段，表结构不用动（raw_json 留了原始数据）
 */
export async function handlePlayerStats(
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  const { results } = await env.DB.prepare(
    `SELECT
       p.player_name                                   AS playerName,
       COUNT(*)                                        AS games,
       SUM(p.win)                                      AS wins,
       COUNT(*) - SUM(p.win)                           AS losses,
       ROUND(1.0 * SUM(p.win) / COUNT(*), 4)           AS winRate,
       ROUND(AVG(p.kills), 1)                          AS avgKills,
       ROUND(AVG(p.deaths), 1)                         AS avgDeaths,
       ROUND(AVG(p.assists), 1)                        AS avgAssists,
       ROUND(AVG(1.0 * (p.kills + p.assists) / (CASE WHEN p.deaths = 0 THEN 1 ELSE p.deaths END)), 2) AS avgKda,
       ROUND(AVG(p.cs), 1)                             AS avgCs,
       ROUND(AVG(p.cs * 60.0 / (CASE WHEN m.duration_sec = 0 THEN 1 ELSE m.duration_sec END)), 1) AS avgCsPerMin,
       ROUND(AVG(p.damage_to_champions), 0)            AS avgDamage,
       ROUND(AVG(p.vision_score), 1)                   AS avgVision
     FROM participants p
     JOIN matches m ON m.id = p.match_id
     GROUP BY p.player_name
     ORDER BY games DESC, winRate DESC`
  ).all();

  const totals = await env.DB.prepare(
    'SELECT COUNT(*) AS matches FROM matches'
  ).first<{ matches: number }>();

  return json(
    {
      ok: true,
      totalMatches: totals?.matches ?? 0,
      players: results ?? [],
    },
    200,
    cors
  );
}
