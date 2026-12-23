import { describe, expect, it } from 'vitest';
import { haidouTierOf, TIER_INFO, type Player, type TierKey } from '@/data/players';
import {
  buildHaidouTeams,
  generateHaidouBalancedGroups,
  generateHaidouRandomGroups,
} from '@/lib/grouping/haidou';
import type { PairConstraint } from '@/lib/grouping/types';

function makePlayer(name: string, haidouTier?: TierKey): Player {
  return {
    name,
    haidouTier,
    positions: {
      top: 'hangbaole',
      jungle: 'hangbaole',
      mid: 'hangbaole',
      adc: 'hangbaole',
      support: 'hangbaole',
    },
  };
}

const TEN_PLAYERS: Player[] = [
  makePlayer('P1', 'hangbaole'), // 220
  makePlayer('P2', 'hang'), // 190
  makePlayer('P3', 'dingji'), // 160
  makePlayer('P4', 'renshangren'), // 130
  makePlayer('P5', 'npc'), // 100
  makePlayer('P6', 'npc'), // 100
  makePlayer('P7', 'lawanle'), // 70
  makePlayer('P8', 'renji'), // 40
  makePlayer('P9', 'songbaoxianren'), // 10
  makePlayer('P10'), // 默认 NPC 100
];

describe('haidou grouping', () => {
  it('defaults haidouTier to npc when omitted, ignoring rift positions', () => {
    expect(haidouTierOf(makePlayer('Default'))).toBe('npc');
    expect(haidouTierOf(makePlayer('Custom', 'hang'))).toBe('hang');
  });

  it('splits 10 players into 5v5 with no duplicates using haidou ELO', () => {
    const result = generateHaidouBalancedGroups(TEN_PLAYERS, 0.1);
    expect(result.blue).toHaveLength(5);
    expect(result.red).toHaveLength(5);

    const allNames = new Set([
      ...result.blue.map((e) => e.player.name),
      ...result.red.map((e) => e.player.name),
    ]);
    expect(allNames.size).toBe(10);

    const teams = buildHaidouTeams(result);
    const total = teams[0].totalElo + teams[1].totalElo;
    const expectedTotal = TEN_PLAYERS.reduce(
      (sum, p) => sum + TIER_INFO[haidouTierOf(p)].elo,
      0
    );
    expect(total).toBe(expectedTotal);
  });

  it('finds minimum diff when threshold is strict (0%)', () => {
    const result = generateHaidouBalancedGroups(TEN_PLAYERS, 0);
    const teams = buildHaidouTeams(result);
    // 10 人总分 1120，精确枚举 126 种切分一定能找到 0 分差
    expect(Math.abs(teams[0].totalElo - teams[1].totalElo)).toBe(0);
  });

  it('respects require and avoid pair constraints', () => {
    const constraints: PairConstraint[] = [
      { id: '1', playerA: 'P1', playerB: 'P2', type: 'require' },
      { id: '2', playerA: 'P1', playerB: 'P3', type: 'avoid' },
    ];

    for (let i = 0; i < 20; i++) {
      const balanced = generateHaidouBalancedGroups(TEN_PLAYERS, 0.1, constraints);
      const blue = new Set(balanced.blue.map((e) => e.player.name));
      expect(blue.has('P1')).toBe(blue.has('P2'));
      expect(blue.has('P1')).not.toBe(blue.has('P3'));

      const random = generateHaidouRandomGroups(TEN_PLAYERS, constraints);
      const rBlue = new Set(random.blue.map((e) => e.player.name));
      expect(rBlue.has('P1')).toBe(rBlue.has('P2'));
      expect(rBlue.has('P1')).not.toBe(rBlue.has('P3'));
    }
  });

  it('returns empty teams when constraints conflict', () => {
    const constraints: PairConstraint[] = [
      { id: '1', playerA: 'P1', playerB: 'P2', type: 'require' },
      { id: '2', playerA: 'P2', playerB: 'P3', type: 'require' },
      { id: '3', playerA: 'P1', playerB: 'P3', type: 'avoid' },
    ];

    const result = generateHaidouBalancedGroups(TEN_PLAYERS, 0.1, constraints);
    expect(result.blue).toHaveLength(0);
    expect(result.red).toHaveLength(0);
  });
});
