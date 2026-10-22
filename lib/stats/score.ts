/**
 * 选手评分（0~100）。
 *
 * 设计取舍：
 * - 纯函数、不依赖后端，前端/脚本/未来的 Worker 都能复用，改权重只改这一处。
 * - 每个分项都做「天花板」截断：超过满分线不再加分，防止某一项（比如伤害）
 *   把整体分数拉爆，也避免大顺风局虚高。
 * - 权重合计 100：胜率 35、KDA 25、补刀 15、伤害 15、视野 10。
 * - 胜率直接线性给分：50% 胜率 = 17.5 分，符合"刚好一半"的直觉。
 */

export interface ScoreInput {
  /** 0~1 */
  winRate: number;
  /** (K + A) / D */
  avgKda: number;
  /** 每分钟补刀（线上兵 + 野怪） */
  avgCsPerMin: number;
  /** 场均对英雄伤害 */
  avgDamage: number;
  /** 场均视野得分 */
  avgVision: number;
}

export interface ScoreBreakdown {
  total: number;
  win: number;
  kda: number;
  farm: number;
  damage: number;
  vision: number;
  grade: Grade;
}

export type Grade = 'S' | 'A' | 'B' | 'C' | 'D';

export const SCORE_WEIGHTS = {
  win: 35,
  kda: 25,
  farm: 15,
  damage: 15,
  vision: 10,
} as const;

/** 各项达到这个值就算满分（截断线） */
export const SCORE_CAPS = {
  kda: 5,
  csPerMin: 8,
  damage: 25000,
  vision: 40,
} as const;

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;

  return Math.min(Math.max(value, 0), 1);
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

export function gradeOf(total: number): Grade {
  if (total >= 75) return 'S';
  if (total >= 65) return 'A';
  if (total >= 55) return 'B';
  if (total >= 45) return 'C';

  return 'D';
}

export function scorePlayer(input: ScoreInput): ScoreBreakdown {
  const win = clamp01(input.winRate) * SCORE_WEIGHTS.win;
  const kda = clamp01(input.avgKda / SCORE_CAPS.kda) * SCORE_WEIGHTS.kda;
  const farm =
    clamp01(input.avgCsPerMin / SCORE_CAPS.csPerMin) * SCORE_WEIGHTS.farm;
  const damage =
    clamp01(input.avgDamage / SCORE_CAPS.damage) * SCORE_WEIGHTS.damage;
  const vision =
    clamp01(input.avgVision / SCORE_CAPS.vision) * SCORE_WEIGHTS.vision;

  const total = round1(win + kda + farm + damage + vision);

  return {
    total,
    win: round1(win),
    kda: round1(kda),
    farm: round1(farm),
    damage: round1(damage),
    vision: round1(vision),
    grade: gradeOf(total),
  };
}
