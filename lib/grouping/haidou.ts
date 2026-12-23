import { haidouTierOf, TIER_INFO, type Player, type TierKey } from '@/data/players';
import { TEAM_NAMES } from './constants';
import type { PairConstraint } from './types';

export type GameMode = 'rift' | 'haidou';

export interface HaidouEntry {
  player: Player;
  tier: TierKey;
  elo: number;
}

export interface HaidouTeam {
  name: string;
  color: string;
  players: HaidouEntry[];
  totalElo: number;
}

export interface HaidouAssignResult {
  blue: HaidouEntry[];
  red: HaidouEntry[];
}

function satisfiesPairConstraints(
  blueSet: Set<string>,
  constraints: PairConstraint[]
): boolean {
  for (const constraint of constraints) {
    const aInBlue = blueSet.has(constraint.playerA);
    const bInBlue = blueSet.has(constraint.playerB);

    // 任意一方不在本次 10 人内时跳过约束
    // （调用前已确保约束仅针对已选玩家，但这里再防一层避免误判）
    if (constraint.type === 'require' && aInBlue !== bInBlue) return false;
    if (constraint.type === 'avoid' && aInBlue === bInBlue) return false;
  }

  return true;
}

function buildEntry(player: Player): HaidouEntry {
  const tier = haidouTierOf(player);

  return {
    player,
    tier,
    elo: TIER_INFO[tier].elo,
  };
}

/**
 * 精确枚举 10 人分成 5v5 的全部 126 种无序蓝红切分。
 * 固定第 0 位玩家在蓝队，从其余 9 位中选 4 位进蓝队（C(9,4) = 126）。
 * 过滤同队约束后，每个合法切分随机决定蓝红互换（保证任意玩家蓝红概率严格 50%）。
 */
function enumerateHaidouSplits(
  players: Player[],
  constraints: PairConstraint[]
): { blue: HaidouEntry[]; red: HaidouEntry[]; diff: number; diffRatio: number }[] {
  if (players.length !== 10) return [];

  const entries = players.map(buildEntry);
  const selectedNames = new Set(players.map((p) => p.name));
  const activeConstraints = constraints.filter(
    (c) => selectedNames.has(c.playerA) && selectedNames.has(c.playerB) && c.playerA !== c.playerB
  );

  const totalElo = entries.reduce((sum, entry) => sum + entry.elo, 0);
  const splits: { blue: HaidouEntry[]; red: HaidouEntry[]; diff: number; diffRatio: number }[] = [];

  for (let i = 1; i < 10; i++) {
    for (let j = i + 1; j < 10; j++) {
      for (let k = j + 1; k < 10; k++) {
        for (let l = k + 1; l < 10; l++) {
          const blueIdx = new Set([0, i, j, k, l]);
          const blueNames = new Set<string>();
          let blueElo = 0;

          for (const idx of blueIdx) {
            blueNames.add(entries[idx].player.name);
            blueElo += entries[idx].elo;
          }

          if (!satisfiesPairConstraints(blueNames, activeConstraints)) continue;

          const redElo = totalElo - blueElo;
          const diff = Math.abs(blueElo - redElo);
          const maxElo = Math.max(blueElo, redElo);
          const diffRatio = maxElo > 0 ? diff / maxElo : 0;

          const groupA = entries.filter((_, idx) => blueIdx.has(idx));
          const groupB = entries.filter((_, idx) => !blueIdx.has(idx));

          // 按 ELO 降序展示，同分保持原序
          groupA.sort((a, b) => b.elo - a.elo);
          groupB.sort((a, b) => b.elo - a.elo);

          // 随机决定哪组坐蓝方、哪组坐红方
          const flip = Math.random() < 0.5;
          splits.push({
            blue: flip ? groupB : groupA,
            red: flip ? groupA : groupB,
            diff,
            diffRatio,
          });
        }
      }
    }
  }

  return splits;
}

/** 海斗智能平衡：精确遍历全部 126 种切分，满足阈值的里随机挑一套；无达标取分差最小 */
export function generateHaidouBalancedGroups(
  players: Player[],
  threshold: number,
  constraints: PairConstraint[] = []
): HaidouAssignResult {
  const splits = enumerateHaidouSplits(players, constraints);

  if (splits.length === 0) return { blue: [], red: [] };

  const accepted = splits.filter((item) => item.diffRatio <= threshold);

  if (accepted.length > 0) {
    const picked = accepted[Math.floor(Math.random() * accepted.length)];
    return { blue: picked.blue, red: picked.red };
  }

  const minDiff = Math.min(...splits.map((item) => item.diff));
  const best = splits.filter((item) => item.diff === minDiff);
  const picked = best[Math.floor(Math.random() * best.length)];

  return { blue: picked.blue, red: picked.red };
}

/** 海斗真随机：在全部满足同队约束的切分里等概率随机挑一套 */
export function generateHaidouRandomGroups(
  players: Player[],
  constraints: PairConstraint[] = []
): HaidouAssignResult {
  const splits = enumerateHaidouSplits(players, constraints);

  if (splits.length === 0) return { blue: [], red: [] };

  const picked = splits[Math.floor(Math.random() * splits.length)];

  return { blue: picked.blue, red: picked.red };
}

/** 构造海斗结果队对象 */
export function buildHaidouTeams(result: HaidouAssignResult): HaidouTeam[] {
  return [
    {
      name: TEAM_NAMES[0].zh,
      color: TEAM_NAMES[0].color,
      players: result.blue,
      totalElo: result.blue.reduce((sum, entry) => sum + entry.elo, 0),
    },
    {
      name: TEAM_NAMES[1].zh,
      color: TEAM_NAMES[1].color,
      players: result.red,
      totalElo: result.red.reduce((sum, entry) => sum + entry.elo, 0),
    },
  ];
}
