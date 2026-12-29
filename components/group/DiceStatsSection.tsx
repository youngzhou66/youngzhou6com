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
import { POSITION_META } from '@/lib/ui/theme';
import { DiceIcon } from '@/components/ui/Icons';

const POSITIONS: Position[] = ['top', 'jungle', 'mid', 'adc', 'support'];

type Filter = 'settled' | 'pending' | 'all';

function percent(part: number, total: number): string {
  if (total === 0) return '0%';

  return `${Math.round((part / total) * 100)}%`;
}

export default function DiceStatsSection({
  refreshKey = 0,
  embedded = false,
}: {
  refreshKey?: number;
  embedded?: boolean;
}) {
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
    <section className={embedded ? '' : 'section-panel mt-6 p-5 sm:p-6'}>
      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display flex items-center gap-2 text-base text-[#f5f0e6]">
            <DiceIcon size={16} className="text-[#c89b3c]" />
            抽签数据
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            默认只统计已结算的对局，可切换至全部抽签
          </p>
        </div>

        <div className="glass-inset flex gap-1 rounded-lg p-1">
          {(['settled', 'all'] as Filter[]).map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                filter === item
                  ? 'bg-[#c89b3c]/20 font-semibold text-[#f3e4bc] ring-1 ring-inset ring-[#c89b3c]/45'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item === 'settled' ? '已结算' : '全部抽签'}
            </button>
          ))}
        </div>
      </header>

      {loading ? (
        <p className="py-6 text-center text-xs text-slate-400">正在读取…</p>
      ) : empty ? (
        <p className="py-6 text-center text-xs text-slate-400">
          {filter === 'settled' ? '还没有已结算的对局数据' : '还没有抽签记录'}
        </p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">位置统计</h3>
            <p className="mb-2 mt-0.5 text-xs text-slate-400">
              每人各位置的次数，纯随机期望各约 20%
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-400/15 text-left text-[11px] text-slate-400">
                    <th className="py-2 pl-1 font-medium">玩家</th>
                    <th className="py-2 font-medium">次数</th>
                    {POSITIONS.map((position) => (
                      <th key={position} className="py-2 font-medium">
                        {POSITION_META[position].short}
                      </th>
                    ))}
                    <th className="py-2 pr-1 font-medium">最常打</th>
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
                        className="border-b border-slate-400/10 transition-colors hover:bg-white/[0.03]"
                      >
                        <td className="py-2 pl-1 font-medium text-slate-100">
                          {stat.name}
                        </td>
                        <td className="py-2 text-slate-300">{stat.total}</td>
                        {POSITIONS.map((position) => {
                          const count = stat.counts[position];

                          return (
                            <td key={position} className="py-2">
                              <span
                                className={count > 0 ? 'font-medium' : 'text-slate-500'}
                                style={
                                  count > 0
                                    ? { color: POSITION_META[position].color }
                                    : undefined
                                }
                              >
                                {count}
                              </span>
                              <span className="ml-1 text-[10px] text-slate-400">
                                {percent(count, stat.total)}
                              </span>
                            </td>
                          );
                        })}
                        <td
                          className="py-2 pr-1 text-xs font-medium"
                          style={{ color: POSITION_META[top].color }}
                        >
                          {POSITION_META[top].short}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-100">
              英雄出场统计
            </h3>
            <p className="mb-2 mt-0.5 text-xs text-slate-400">
              各英雄被抽到的次数（按次数排序）
            </p>

            {championStats.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400">
                还没有英雄记录
              </p>
            ) : (
              <div className="max-h-[420px] overflow-y-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-400/15 text-left text-[11px] text-slate-400">
                      <th className="py-2 pl-1 font-medium">英雄</th>
                      <th className="py-2 font-medium">被抽到</th>
                      <th className="py-2 pr-1 font-medium">涉及人数</th>
                    </tr>
                  </thead>
                  <tbody className="tnum">
                    {championStats.map((champion) => (
                      <tr
                        key={champion.key}
                        className="border-b border-slate-400/10 transition-colors hover:bg-white/[0.03]"
                      >
                        <td className="py-2 pl-1 font-medium text-slate-100">
                          {champion.name}
                        </td>
                        <td className="py-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-1.5 rounded-full bg-gradient-to-r from-[#c89b3c] to-[#e6c678]"
                              style={{
                                width: `${Math.max(
                                  6,
                                  (champion.picks / maxChampionPicks) * 64
                                )}px`,
                              }}
                            />
                            <span className="text-slate-200">
                              {champion.picks}
                            </span>
                          </div>
                        </td>
                        <td className="py-2 pr-1 text-slate-400">
                          {champion.players}
                        </td>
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
