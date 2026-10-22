import { describe, expect, it } from 'vitest';
import {
  SCORE_CAPS,
  SCORE_WEIGHTS,
  gradeOf,
  scorePlayer,
} from '@/lib/stats/score';

const zero = {
  winRate: 0,
  avgKda: 0,
  avgCsPerMin: 0,
  avgDamage: 0,
  avgVision: 0,
};

const perfect = {
  winRate: 1,
  avgKda: SCORE_CAPS.kda,
  avgCsPerMin: SCORE_CAPS.csPerMin,
  avgDamage: SCORE_CAPS.damage,
  avgVision: SCORE_CAPS.vision,
};

describe('评分权重', () => {
  it('权重合计 100', () => {
    const sum = Object.values(SCORE_WEIGHTS).reduce((a, b) => a + b, 0);
    expect(sum).toBe(100);
  });

  it('全 0 是 0 分、D 级', () => {
    const score = scorePlayer(zero);

    expect(score.total).toBe(0);
    expect(score.grade).toBe('D');
  });

  it('各项拉满正好 100 分、S 级', () => {
    const score = scorePlayer(perfect);

    expect(score.total).toBe(100);
    expect(score.grade).toBe('S');
  });
});

describe('分项计算', () => {
  it('50% 胜率拿到一半胜率分', () => {
    const score = scorePlayer({ ...zero, winRate: 0.5 });

    expect(score.win).toBe(17.5);
  });

  it('超过天花的数值按满分算（不会虚高）', () => {
    const atCap = scorePlayer({ ...zero, avgKda: SCORE_CAPS.kda });
    const aboveCap = scorePlayer({ ...zero, avgKda: SCORE_CAPS.kda * 2 });

    expect(aboveCap.kda).toBe(atCap.kda);
    expect(aboveCap.total).toBe(atCap.total);
  });

  it('负数与 NaN 不产生负分', () => {
    const score = scorePlayer({
      winRate: -1,
      avgKda: Number.NaN,
      avgCsPerMin: -5,
      avgDamage: -100,
      avgVision: Number.NaN,
    });

    expect(score.total).toBe(0);
  });
});

describe('等级线', () => {
  it('按分数给等级', () => {
    expect(gradeOf(100)).toBe('S');
    expect(gradeOf(75)).toBe('S');
    expect(gradeOf(74.9)).toBe('A');
    expect(gradeOf(65)).toBe('A');
    expect(gradeOf(64.9)).toBe('B');
    expect(gradeOf(55)).toBe('B');
    expect(gradeOf(54.9)).toBe('C');
    expect(gradeOf(45)).toBe('C');
    expect(gradeOf(44.9)).toBe('D');
  });
});

describe('真实一点的样本', () => {
  it('60% 胜率 + 3.5 KDA + 6.5 CS/分 + 1.8 万伤害 + 25 视野，落在 B 档', () => {
    const score = scorePlayer({
      winRate: 0.6,
      avgKda: 3.5,
      avgCsPerMin: 6.5,
      avgDamage: 18000,
      avgVision: 25,
    });

    expect(score.total).toBeGreaterThan(50);
    expect(score.total).toBeLessThan(70);
    expect(['A', 'B']).toContain(score.grade);
  });
});
