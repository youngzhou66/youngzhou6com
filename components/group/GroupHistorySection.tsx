'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Position } from '@/data/players';
import {
  diceApiConfigured,
  fetchChampionStats,
  fetchGroupSessions,
  fetchGroupStats,
  type ChampionPickStat,
  type DiceEntry,
  type DicePositionStat,
  type DiceSession,
} from '@/lib/grouping/remote';

const PAGE_SIZE = 5;
const STATS_RANGE = 20;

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

function formatTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';

  return date.toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function percent(part: number, total: number): string {
  if (total === 0) return '0%';

  return `${Math.round((part / total) * 100)}%`;
}

/** 一个人的分组结果：位置 + 名字 + 英雄（3 个英雄时自动换行） */
function PlayerCell({ entry }: { entry: DiceEntry }) {
  const color = POSITION_COLOR[entry.position];

  return (
    <div className="flex min-w-[104px] max-w-[168px] flex-1 flex-col gap-0.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-1.5 py-1">
      <div className="flex items-center gap-1">
        <span
          className="shrink-0 rounded-sm px-1 text-[10px] leading-4"
          style={{ color, background: `${color}1f` }}
        >
          {POSITION_LABEL[entry.position]}
        </span>
        <span className="truncate text-[11px] font-medium text-gray-200" title={entry.name}>
          {entry.name}
        </span>
      </div>
      <div className="text-[10px] leading-snug text-gray-500">
        {entry.champions.length > 0 ? (
          entry.champions.map((champion) => champion.name).join(' / ')
        ) : (
          <span className="text-gray-600">无英雄记录</span>
        )}
      </div>
    </div>
  );
}

function TeamCell({ list }: { list: DiceEntry[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {list.map((entry) => (
        <PlayerCell key={`${entry.name}-${entry.position}`} entry={entry} />
      ))}
    </div>
  );
}

export default function GroupHistorySection({
  refreshKey = 0,
}: {
  /** 每次分组成功后由父组件 +1，触发这里重新拉数据 */
  refreshKey?: number;
}) {
  const [page, setPage] = useState(0);
  const [sessions, setSessions] = useState<DiceSession[]>([]);
  const [total, setTotal] = useState(0);
  const [positionStats, setPositionStats] = useState<DicePositionStat[]>([]);
  const [championStats, setChampionStats] = useState<ChampionPickStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!diceApiConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    Promise.all([
      fetchGroupSessions(PAGE_SIZE, page * PAGE_SIZE),
      fetchGroupStats(STATS_RANGE),
      fetchChampionStats(100),
    ])
      .then(([sessionPage, statsResult, championResult]) => {
        if (cancelled) return;
        setSessions(sessionPage.sessions);
        setTotal(sessionPage.total);
        setPositionStats(statsResult.players);
        setChampionStats(championResult);
        setError(null);
      })
      .catch(() => {
        if (!cancelled) setError('读取失败，检查后端是否已部署最新接口');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, refreshKey]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);

  const maxChampionPicks = useMemo(
    () => Math.max(1, ...championStats.map((item) => item.picks)),
    [championStats]
  );

  if (!diceApiConfigured) return null;

  return (
    <section id="group-history" className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <header className="mb-4">
        <h2 className="font-display text-xl text-white">📜 分组历史</h2>
        <p className="mt-1 text-xs text-gray-500">
          任何人点「开始分组」都会记到这里，所有人看到的是同一份（存在服务端）
        </p>
      </header>

      {loading && sessions.length === 0 ? (
        <p className="py-8 text-center text-xs text-gray-500">正在读取…</p>
      ) : error ? (
        <p className="py-8 text-center text-xs text-rose-300">{error}</p>
      ) : total === 0 ? (
        <p className="py-8 text-center text-xs text-gray-500">
          还没有记录。完成一次分组后就会出现在这里。
        </p>
      ) : (
        <>
          {/* ① 最近分组明细 */}
          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base text-gray-200">最近分组</h3>
              {total > PAGE_SIZE && (
                <div className="tnum flex items-center gap-1 text-[11px]">
                  <button
                    onClick={() => setPage(Math.max(0, safePage - 1))}
                    disabled={safePage === 0}
                    className="rounded border border-white/15 px-2 py-1 text-gray-300 transition-colors hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    ‹ 上一页
                  </button>
                  <span className="px-2 text-gray-400">
                    {safePage + 1} / {totalPages}
                  </span>
                  <button
                    onClick={() => setPage(Math.min(totalPages - 1, safePage + 1))}
                    disabled={safePage >= totalPages - 1}
                    className="rounded border border-white/15 px-2 py-1 text-gray-300 transition-colors hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    下一页 ›
                  </button>
                </div>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-left text-[11px] text-gray-500">
                    <th className="py-1.5 pl-1 font-normal">时间</th>
                    <th className="py-1.5 font-normal">模式</th>
                    <th className="py-1.5 font-normal">分差</th>
                    <th className="w-[42%] py-1.5 font-normal">蓝队（位置 · 英雄）</th>
                    <th className="w-[42%] py-1.5 pr-1 font-normal">红队（位置 · 英雄）</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map((session) => (
                    <tr
                      key={session.id}
                      className="border-b border-white/5 align-top transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="tnum whitespace-nowrap py-2 pl-1 text-gray-400">
                        {formatTime(session.createdAt)}
                      </td>
                      <td className="whitespace-nowrap py-2">
                        <div className="flex items-center gap-1">
                          <span
                            className={`rounded border px-1.5 py-0.5 text-[10px] ${
                              session.mode === 'balanced'
                                ? 'border-cyan-400/40 text-cyan-300'
                                : 'border-violet-400/40 text-violet-300'
                            }`}
                          >
                            {session.mode === 'balanced' ? '平衡' : '随机'}
                          </span>
                          {/* 只有重新抽英雄产生的记录才加这个标记，正常分组不显示 */}
                          {session.isReroll && (
                            <span className="rounded border border-amber-400/40 bg-amber-400/10 px-1 py-0.5 text-[10px] text-amber-300">
                              重抽
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="tnum whitespace-nowrap py-2 text-gray-400">
                        {session.diff.toFixed(1)}
                      </td>
                      <td className="py-2">
                        <TeamCell list={session.blue} />
                      </td>
                      <td className="py-2 pr-1">
                        <TeamCell list={session.red} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="tnum mt-2 text-[11px] text-gray-500">
              第 {safePage * PAGE_SIZE + 1}–{Math.min((safePage + 1) * PAGE_SIZE, total)} 条 /
              共 {total} 次分组
            </p>
          </div>

          {/* ②③ 位置统计 + 英雄统计 */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-base text-gray-200">位置统计</h3>
              <p className="mb-2 text-[11px] text-gray-500">
                最近 {Math.min(STATS_RANGE, total)} 次里每人各位置的次数，纯随机期望各约 20%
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
                          <td className="py-1.5 pl-1 font-medium text-gray-200">
                            {stat.name}
                          </td>
                          <td className="py-1.5 text-gray-400">{stat.total}</td>
                          {POSITIONS.map((position) => {
                            const count = stat.counts[position];

                            return (
                              <td key={position} className="py-1.5">
                                <span
                                  className={count > 0 ? 'text-gray-300' : 'text-gray-600'}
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
                最近 100 次分组里各英雄被抽到的次数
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
                          <td className="py-1.5 pl-1 font-medium text-gray-200">
                            {champion.name}
                          </td>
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
        </>
      )}
    </section>
  );
}
