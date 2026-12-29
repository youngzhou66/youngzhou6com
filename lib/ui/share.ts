import {
  POSITION_LABELS,
  TIER_INFO,
  type Player,
  type Position,
  type TierKey,
} from '@/data/players';
import type { ChampionDraws } from '@/lib/champions/types';
import { POSITIONS } from '@/lib/grouping/constants';
import { formatElo } from '@/lib/grouping/elo';
import type { HaidouTeam } from '@/lib/grouping/haidou';
import type { Team } from '@/lib/grouping/types';

/** 提取玩家在峡谷五路中最高档位（以及对应的 1~2 个招牌位置），用于名册卡片速览 */
export function topSignatureOf(player: Player): {
  tier: TierKey;
  elo: number;
  positions: Position[];
} {
  let maxElo = -1;
  let bestTier: TierKey = 'npc';
  let bestPositions: Position[] = [];

  for (const pos of POSITIONS) {
    const tier = player.positions[pos];
    const elo = TIER_INFO[tier].elo;
    if (elo > maxElo) {
      maxElo = elo;
      bestTier = tier;
      bestPositions = [pos];
    } else if (elo === maxElo) {
      bestPositions.push(pos);
    }
  }

  return { tier: bestTier, elo: maxElo, positions: bestPositions };
}

/** 生成适合发微信 / QQ 群的峡谷分组纯文本战报 */
export function formatRiftShareText(
  teams: Team[],
  championDraws: ChampionDraws
): string {
  if (teams.length < 2) return '';

  const diff = Math.abs(teams[0].totalWeightedElo - teams[1].totalWeightedElo);
  const lines: string[] = [
    `【LOL 峡谷 5v5 分组】蓝 ${formatElo(teams[0].totalWeightedElo)} vs 红 ${formatElo(teams[1].totalWeightedElo)}（分差 ${formatElo(diff)}）`,
  ];

  for (const team of teams) {
    lines.push('');
    lines.push(`${team.name}（加权 ${formatElo(team.totalWeightedElo)} / 原始 ${formatElo(team.totalRawElo)}）`);
    for (const pos of POSITIONS) {
      const entry = team.players.find((p) => p.position === pos);
      if (!entry) continue;
      const champs = (championDraws[entry.player.name] ?? [])
        .map((c) => c.name)
        .join(' / ');
      const champPart = champs ? ` — ${champs}` : '';
      lines.push(
        `  ${POSITION_LABELS[pos].zh}：${entry.player.name}（${TIER_INFO[entry.tier].label}）${champPart}`
      );
    }
  }

  return lines.join('\n');
}

/** 生成适合发微信 / QQ 群的海斗分组纯文本战报 */
export function formatHaidouShareText(teams: HaidouTeam[]): string {
  if (teams.length < 2) return '';

  const diff = Math.abs(teams[0].totalElo - teams[1].totalElo);
  const lines: string[] = [
    `【LOL 海斗 5v5 分组】蓝 ${formatElo(teams[0].totalElo)} vs 红 ${formatElo(teams[1].totalElo)}（分差 ${formatElo(diff)}）`,
  ];

  for (const team of teams) {
    lines.push('');
    lines.push(`${team.name}（总分 ${formatElo(team.totalElo)}）`);
    for (const entry of team.players) {
      lines.push(
        `  · ${entry.player.name}（${TIER_INFO[entry.tier].label} ${entry.elo}）`
      );
    }
  }

  return lines.join('\n');
}
