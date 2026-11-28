'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Position } from '@/data/players';
import {
  diceApiConfigured,
  fetchChampionStats,
  fetchGroupStats,
  type ChampionPickStat,
  type DicePositionStat,
} from '@/lib/grouping/remote';

const POSITION_LABEL: Record<Position, string> = {
  top: '上',
  jungle: '野',
  mid: '中',
  adc: 'AD',
  support: '辅',
};

const POSITION_COLOR: Record<Position, string> = {
  top: '#CD6D37',
  jungle: '#0AC8B9',
  mid: '#9B7DCC',
  adc: '#E84057',
  support: '#00BFFF',
};

const POSITIONS: Position[] = ['top', 'jungle', 'mid', 'adc', 'support'];

type Filter = 'settled' | 'pending' | 'all';

function percent(part: number, total: number): string {
  if (total === 0) return '0%';

  return `${Math.round((part / total) * 100)}%`;
}

export default function DiceStatsSection({ refreshKey = 0 }: { refreshKey?: number }) {
  const [filter, setFilter] = useState<Filter>('settled');
  const [positionStats, setPositionStats] = useState<DicePositionStat[]>([]);
  const [championStats, setChampionStats] = useState<ChampionPickStat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!diceApiConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    Promise.all([fetchGroupStats(0, filter), fetchChampionStats(0, filter)])
      .then(([statsResult, championResult]) => {
        if (cancelled) return;
        setPositionStats(statsResult.players);
        setChampionStats(championResult);
      })
      .catch(() => {
        if (!cancelled) {
          setPositionStats([]);
          setChampionStats([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [filter, refreshKey]);

  const maxChampionPicks = useMemo(
    () => Math.max(1, ...championStats.map((item) => item.picks)),
    [championStats]
  );

  if (!diceApiConfigured) return null;

  const empty =
    !loading && positionStats.length === 0 && championStats.length === 0;

  return (
    <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl text-white">🎲 抽签数据</h2>
          <p className="mt-1 text-xs text-gray-500">
            默认只统计已结算的对局，可切到全部抽签
          </p>
        </div>

        <div className="flex gap-1">
          {(['settled', 'all'] as Filter[]).map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-lg px-2.5 py-1 text-[11px] transition-colors ${
                filter === item
                  ? 'bg-cyan-400/20 text-cyan-200'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {item === 'settled' ? '已结算' : '全部抽签'}
            </button>
          ))}
        </div>
      </header>

      {loading ? (
        <p className="py-6 text-center text-xs text-gray-500">正在读取…</p>
      ) : empty ? (
        <p className="py-6 text-center text-xs text-gray-500">
          {filter === 'settled' ? '还没有已结算的对局数据' : '还没有抽签记录'}
        </p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-base text-gray-200">位置统计</h3>
            <p className="mb-2 text-[11px] text-gray-500">
              每人各位置的次数，纯随机期望各约 20%
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-left text-[11px] text-gray-500">
                    <th className="py-1.5 pl-1 font-normal">玩家</th>
                    <th className="py-1.5 font-normal">次数</th>
                    {POSITIONS.map((position) => (
                      <th key={position} className="py-1.5 font-normal">
                        {POSITION_LABEL[position]}
                      </th>
                    ))}
                    <th className="py-1.5 pr-1 font-normal">最常打</th>
                  </tr>
                </thead>
                <tbody className="tnum">
                  {positionStats.map((stat) => {
                    const top = POSITIONS.reduce((best, position) =>
                      stat.counts[position] > stat.counts[best] ? position : best
                    );

                    return (
                      <tr
                        key={stat.name}
                        className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                      >
                        <td className="py-1.5 pl-1 font-medium text-gray-200">{stat.name}</td>
                        <td className="py-1.5 text-gray-400">{stat.total}</td>
                        {POSITIONS.map((position) => {
                          const count = stat.counts[position];

                          return (
                            <td key={position} className="py-1.5">
                              <span
                                className={count > 0 ? '' : 'text-gray-600'}
                                style={
                                  count > 0 ? { color: POSITION_COLOR[position] } : undefined
                                }
                              >
                                {count}
                              </span>
                              <span className="ml-1 text-[10px] text-gray-600">
                                {percent(count, stat.total)}
                              </span>
                            </td>
                          );
                        })}
                        <td
                          className="py-1.5 pr-1 text-[11px]"
                          style={{ color: POSITION_COLOR[top] }}
                        >
                          {POSITION_LABEL[top]}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="font-display text-base text-gray-200">英雄出场统计</h3>
            <p className="mb-2 text-[11px] text-gray-500">
              各英雄被抽到的次数（按次数排序）
            </p>

            {championStats.length === 0 ? (
              <p className="py-6 text-center text-xs text-gray-500">还没有英雄记录</p>
            ) : (
              <div className="max-h-[420px] overflow-y-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-left text-[11px] text-gray-500">
                      <th className="py-1.5 pl-1 font-normal">英雄</th>
                      <th className="py-1.5 font-normal">被抽到</th>
                      <th className="py-1.5 pr-1 font-normal">涉及人数</th>
                    </tr>
                  </thead>
                  <tbody className="tnum">
                    {championStats.map((champion) => (
                      <tr
                        key={champion.key}
                        className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                      >
                        <td className="py-1.5 pl-1 font-medium text-gray-200">{champion.name}</td>
                        <td className="py-1.5">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="h-1.5 rounded-full bg-cyan-400/70"
                              style={{
                                width: `${Math.max(
                                  4,
                                  (champion.picks / maxChampionPicks) * 56
                                )}px`,
                              }}
                            />
                            <span className="text-gray-300">{champion.picks}</span>
                          </div>
                        </td>
                        <td className="py-1.5 pr-1 text-gray-400">{champion.players}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
