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
import { settleSession } from '@/lib/grouping/admin';

const PAGE_SIZE = 5;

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

const FILTER_LABEL: Record<Filter, string> = {
  settled: '已结算',
  pending: '待结算',
  all: '全部',
};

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

/** 一个人的分组结果：位置 + 名字 + 英雄 */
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
  isAdmin = false,
  onSettled,
}: {
  refreshKey?: number;
  isAdmin?: boolean;
  onSettled?: () => void;
}) {
  const [filter, setFilter] = useState<Filter>('settled');
  const [page, setPage] = useState(0);
  const [sessions, setSessions] = useState<DiceSession[]>([]);
  const [total, setTotal] = useState(0);
  const [positionStats, setPositionStats] = useState<DicePositionStat[]>([]);
  const [championStats, setChampionStats] = useState<ChampionPickStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [localRefresh, setLocalRefresh] = useState(0);
  const [pendingId, setPendingId] = useState<string | null>(null);

  useEffect(() => {
    if (!diceApiConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    Promise.all([
      fetchGroupSessions(PAGE_SIZE, page * PAGE_SIZE, filter),
      fetchGroupStats(0),
      fetchChampionStats(0),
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
  }, [page, filter, refreshKey, localRefresh]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);

  const maxChampionPicks = useMemo(
    () => Math.max(1, ...championStats.map((item) => item.picks)),
    [championStats]
  );

  async function handleSettle(sessionId: string, result: 'blue' | 'red' | null) {
    setPendingId(sessionId);
    const ok = await settleSession(sessionId, result);
    setPendingId(null);

    if (ok) {
      setLocalRefresh((value) => value + 1);
      onSettled?.();
    } else {
      setError('结算失败，请重新登录管理员');
    }
  }

  if (!diceApiConfigured) return null;

  return (
    <section
      id="group-history"
      className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
    >
      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl text-white">📜 分组历史</h2>
          <p className="mt-1 text-xs text-gray-500">
            默认只看已结算的对局；管理员登录后可以直接在每行结算输赢
          </p>
        </div>

        <div className="flex gap-1">
          {(['settled', 'pending', 'all'] as Filter[]).map((item) => (
            <button
              key={item}
              onClick={() => {
                setFilter(item);
                setPage(0);
              }}
              className={`rounded-lg px-2.5 py-1 text-[11px] transition-colors ${
                filter === item
                  ? 'bg-cyan-400/20 text-cyan-200'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {FILTER_LABEL[item]}
            </button>
          ))}
        </div>
      </header>

      {loading && sessions.length === 0 ? (
        <p className="py-8 text-center text-xs text-gray-500">正在读取…</p>
      ) : error ? (
        <p className="py-8 text-center text-xs text-rose-300">{error}</p>
      ) : total === 0 ? (
        <p className="py-8 text-center text-xs text-gray-500">
          {filter === 'settled'
            ? '还没有已结算的对局。管理员登录后，在「待结算」里给抽签记录结果。'
            : '还没有记录。'}
        </p>
      ) : (
        <>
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

            <div className="space-y-2">
              {sessions.map((session) => {
                const settled = session.result === 'blue' || session.result === 'red';
                const busy = pendingId === session.id;

                return (
                  <div
                    key={session.id}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-2.5"
                  >
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="tnum text-[11px] text-gray-400">
                          {formatTime(session.createdAt)}
                        </span>
                        <span
                          className={`rounded border px-1.5 py-0.5 text-[10px] ${
                            session.mode === 'balanced'
                              ? 'border-cyan-400/40 text-cyan-300'
                              : 'border-violet-400/40 text-violet-300'
                          }`}
                        >
                          {session.mode === 'balanced' ? '平衡' : '随机'}
                        </span>
                        {session.isReroll && (
                          <span className="rounded border border-amber-400/40 bg-amber-400/10 px-1 py-0.5 text-[10px] text-amber-300">
                            重抽
                          </span>
                        )}
                        {settled && (
                          <span
                            className={`rounded border px-1.5 py-0.5 text-[10px] ${
                              session.result === 'blue'
                                ? 'border-sky-400/40 bg-sky-400/10 text-sky-300'
                                : 'border-rose-400/40 bg-rose-400/10 text-rose-300'
                            }`}
                          >
                            {session.result === 'blue' ? '蓝队胜' : '红队胜'}
                          </span>
                        )}
                        <span className="tnum text-[10px] text-gray-600">
                          分差 {session.diff.toFixed(1)}
                        </span>
                      </div>

                      {isAdmin && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleSettle(session.id, 'blue')}
                            disabled={busy}
                            className={`rounded border px-2 py-0.5 text-[10px] transition-colors disabled:opacity-40 ${
                              session.result === 'blue'
                                ? 'border-sky-400/60 bg-sky-400/20 text-sky-200'
                                : 'border-white/15 text-gray-300 hover:border-sky-400/40 hover:text-sky-300'
                            }`}
                          >
                            蓝胜
                          </button>
                          <button
                            onClick={() => handleSettle(session.id, 'red')}
                            disabled={busy}
                            className={`rounded border px-2 py-0.5 text-[10px] transition-colors disabled:opacity-40 ${
                              session.result === 'red'
                                ? 'border-rose-400/60 bg-rose-400/20 text-rose-200'
                                : 'border-white/15 text-gray-300 hover:border-rose-400/40 hover:text-rose-300'
                            }`}
                          >
                            红胜
                          </button>
                          {settled && (
                            <button
                              onClick={() => handleSettle(session.id, null)}
                              disabled={busy}
                              className="rounded border border-white/15 px-2 py-0.5 text-[10px] text-gray-500 transition-colors hover:border-white/30 hover:text-gray-300 disabled:opacity-40"
                            >
                              取消
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      <div
                        className={`rounded-lg p-1.5 transition-colors ${
                          session.result === 'blue'
                            ? 'border-2 border-sky-400/60 bg-sky-400/[0.08] shadow-[0_0_0_1px_rgba(56,189,248,0.15)]'
                            : session.result === 'red'
                              ? 'border border-white/5 opacity-55'
                              : 'border border-white/[0.07] bg-white/[0.02]'
                        }`}
                      >
                        <div className="mb-1 flex items-center gap-1.5 px-0.5">
                          <span
                            className={`text-[10px] font-bold ${
                              session.result === 'blue' ? 'text-sky-300' : 'text-gray-500'
                            }`}
                          >
                            蓝队
                          </span>
                          {session.result === 'blue' && (
                            <span className="rounded bg-sky-400/25 px-1.5 py-0.5 text-[10px] font-bold text-sky-100">
                              🏆 胜
                            </span>
                          )}
                        </div>
                        <TeamCell list={session.blue} />
                      </div>

                      <div
                        className={`rounded-lg p-1.5 transition-colors ${
                          session.result === 'red'
                            ? 'border-2 border-rose-400/60 bg-rose-400/[0.08] shadow-[0_0_0_1px_rgba(251,113,133,0.15)]'
                            : session.result === 'blue'
                              ? 'border border-white/5 opacity-55'
                              : 'border border-white/[0.07] bg-white/[0.02]'
                        }`}
                      >
                        <div className="mb-1 flex items-center gap-1.5 px-0.5">
                          <span
                            className={`text-[10px] font-bold ${
                              session.result === 'red' ? 'text-rose-300' : 'text-gray-500'
                            }`}
                          >
                            红队
                          </span>
                          {session.result === 'red' && (
                            <span className="rounded bg-rose-400/25 px-1.5 py-0.5 text-[10px] font-bold text-rose-100">
                              🏆 胜
                            </span>
                          )}
                        </div>
                        <TeamCell list={session.red} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500">
              <span className="tnum">
                {FILTER_LABEL[filter]} · 共 {total} 场
              </span>
              {total > 0 && (
                <span className="tnum">
                  第 {safePage * PAGE_SIZE + 1}–{Math.min((safePage + 1) * PAGE_SIZE, total)} 条
                </span>
              )}
            </div>
          </div>

          
        </>
      )}
    </section>
  );
}
