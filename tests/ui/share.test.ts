import { describe, expect, it } from 'vitest';
import type { Player } from '@/data/players';
import { formatHaidouShareText, formatRiftShareText, topSignatureOf } from '@/lib/ui/share';
import type { HaidouTeam } from '@/lib/grouping/haidou';
import type { Team } from '@/lib/grouping/types';

const DEMO_PLAYER: Player = {
  name: '牢王Ovo',
  positions: {
    top: 'hang',
    jungle: 'hangbaole',
    mid: 'dingji',
    adc: 'renshangren',
    support: 'hang',
  },
};

describe('ui share & signature helpers', () => {
  it('picks highest tier and matching signature positions', () => {
    const sig = topSignatureOf(DEMO_PLAYER);
    expect(sig.tier).toBe('hangbaole');
    expect(sig.elo).toBe(220);
    expect(sig.positions).toEqual(['jungle']);
  });

  it('formats rift share text with team scores, lanes and champions', () => {
    const teams: Team[] = [
      {
        name: '蓝方',
        color: '',
        totalRawElo: 220,
        totalWeightedElo: 231,
        players: [
          {
            player: DEMO_PLAYER,
            position: 'jungle',
            tier: 'hangbaole',
            rawElo: 220,
            weight: 1.05,
            weightedElo: 231,
          },
        ],
      },
      {
        name: '红方',
        color: '',
        totalRawElo: 190,
        totalWeightedElo: 199.5,
        players: [],
      },
    ];

    const text = formatRiftShareText(teams, {
      牢王Ovo: [
        {
          key: 'LeeSin',
          name: '盲僧',
          imageUrl: '',
          tier: 2,
          rank: 5,
          winRate: 50.1,
          pickRate: 10.2,
          banRate: 5.0,
        },
      ],
    });

    expect(text).toContain('LOL 峡谷 5v5 分组');
    expect(text).toContain('打野：牢王Ovo（夯爆了） — 盲僧');
  });

  it('formats haidou share text cleanly', () => {
    const teams: HaidouTeam[] = [
      {
        name: '蓝方',
        color: '',
        totalElo: 500,
        players: [{ player: DEMO_PLAYER, tier: 'npc', elo: 100 }],
      },
      {
        name: '红方',
        color: '',
        totalElo: 500,
        players: [],
      },
    ];

    const text = formatHaidouShareText(teams);
    expect(text).toContain('LOL 海斗 5v5 分组');
    expect(text).toContain('牢王Ovo（NPC 100）');
  });
});
