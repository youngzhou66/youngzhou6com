'use client';

import { useEffect, useMemo, useState } from 'react';
import { TIER_INFO, type Position } from '@/data/players';
import type { GameMode } from '@/lib/grouping/haidou';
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
import { POSITION_META, TIER_STYLE } from '@/lib/ui/theme';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  HistoryIcon,
} from '@/components/ui/Icons';

const PAGE_SIZE = 5;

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

/** 一个人的分组结果：峡谷显示位置+英雄，海斗显示海斗评级 */
function PlayerCell({ entry, isHaidou }: { entry: DiceEntry; isHaidou: boolean }) {
  if (isHaidou || entry.position === 'any') {
    const tierStyle = TIER_STYLE[entry.tier];
    const tier = TIER_INFO[entry.tier];

    return (
      <div className="flex min-w-[108px] max-w-[172px] flex-1 flex-col gap-0.5 rounded-lg border border-slate-400/10 bg-[#0b111b]/65 px-2 py-1.5">
        <span className="truncate text-xs font-medium text-slate-100" title={entry.name}>
          {entry.name}
        </span>
        <span className="tnum inline-flex items-center gap-1 text-[11px] text-slate-400">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={tierStyle.emblem}
            alt={tierStyle.emblemAlt}
            className={
              entry.tier === 'songbaoxianren'
                ? 'h-3 w-3 object-contain opacity-80'
                : 'h-3.5 w-4 object-contain'
            }
          />
          {tier.label} {entry.weightElo}
        </span>
      </div>
    );
  }

  const meta = POSITION_META[entry.position];

  return (
    <div className="flex min-w-[108px] max-w-[172px] flex-1 flex-col gap-0.5 rounded-lg border border-slate-400/10 bg-[#0b111b]/65 px-2 py-1.5">
      <div className="flex items-center gap-1.5">
        <span
          className="shrink-0 rounded px-1 text-[10px] font-semibold leading-4"
          style={{ color: meta.color, backgroundColor: meta.bg }}
        >
          {meta.short}
        </span>
        <span className="truncate text-xs font-medium text-slate-100" title={entry.name}>
          {entry.name}
        </span>
      </div>
      <div className="text-[11px] leading-snug text-slate-400">
        {entry.champions.length > 0 ? (
          entry.champions.map((champion) => champion.name).join(' / ')
        ) : (
          <span className="text-slate-500">无英雄记录</span>
        )}
      </div>
    </div>
  );
}

function TeamCell({ list, isHaidou }: { list: DiceEntry[]; isHaidou: boolean }) {
  return (
    <div className="flex flex-wrap gap-1">
      {list.map((entry) => (
        <PlayerCell key={`${entry.name}-${entry.position}`} entry={entry} isHaidou={isHaidou} />
      ))}
    </div>
  );
}

export default function GroupHistorySection({
  gameMode = 'rift',
  refreshKey = 0,
  isAdmin = false,
  embedded = false,
  onSettled,
}: {
  gameMode?: GameMode;
  refreshKey?: number;
  isAdmin?: boolean;
  embedded?: boolean;
  onSettled?: () => void;
}) {
  const isHaidou = gameMode === 'haidou';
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
      fetchGroupSessions(PAGE_SIZE, page * PAGE_SIZE, filter, gameMode),
      fetchGroupStats(0, 'settled', gameMode),
      fetchChampionStats(0, 'settled', gameMode),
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
  }, [page, filter, gameMode, refreshKey, localRefresh]);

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
      id={embedded ? undefined : 'group-history'}
      className={embedded ? '' : 'section-panel mt-6 p-5 sm:p-6'}
    >
      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display flex items-center gap-2 text-base text-[#f5f0e6]">
            <HistoryIcon size={16} className="text-[#c89b3c]" />
            {isHaidou ? '海斗分组历史' : '分组历史'}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {isHaidou
              ? '与峡谷历史完全隔离 · 管理员登录后可以直接在每行结算输赢'
              : '默认只看已结算的对局；管理员登录后可以直接在每行结算输赢'}
          </p>
        </div>

        <div className="glass-inset flex gap-1 rounded-lg p-1">
          {(['settled', 'pending', 'all'] as Filter[]).map((item) => (
            <button
              key={item}
              onClick={() => {
                setFilter(item);
                setPage(0);
              }}
              className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                filter === item
                  ? 'bg-[#c89b3c]/20 font-semibold text-[#f3e4bc] ring-1 ring-inset ring-[#c89b3c]/45'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {FILTER_LABEL[item]}
            </button>
          ))}
        </div>
      </header>

      {loading && sessions.length === 0 ? (
        <p className="py-8 text-center text-xs text-slate-400">正在读取…</p>
      ) : error ? (
        <p className="py-8 text-center text-xs text-rose-300">{error}</p>
      ) : total === 0 ? (
        <p className="py-8 text-center text-xs text-slate-400">
          {filter === 'settled'
            ? '还没有已结算的对局。管理员登录后，在「待结算」里给抽签记录结果。'
            : '还没有记录。'}
        </p>
      ) : (
        <>
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-200">最近分组</h3>
              {total > PAGE_SIZE && (
                <div className="tnum flex items-center gap-1.5 text-xs">
                  <button
                    onClick={() => setPage(Math.max(0, safePage - 1))}
                    disabled={safePage === 0}
                    className="inline-flex items-center gap-0.5 rounded-lg border border-slate-400/20 bg-[#121826] px-2.5 py-1 text-slate-200 transition-colors hover:border-[#c89b3c]/45 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeftIcon size={13} />
                    上一页
                  </button>
                  <span className="px-2 text-slate-400">
                    {safePage + 1} / {totalPages}
                  </span>
                  <button
                    onClick={() => setPage(Math.min(totalPages - 1, safePage + 1))}
                    disabled={safePage >= totalPages - 1}
                    className="inline-flex items-center gap-0.5 rounded-lg border border-slate-400/20 bg-[#121826] px-2.5 py-1 text-slate-200 transition-colors hover:border-[#c89b3c]/45 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    下一页
                    <ChevronRightIcon size={13} />
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              {sessions.map((session) => {
                const settled = session.result === 'blue' || session.result === 'red';
                const busy = pendingId === session.id;

                return (
                  <div
                    key={session.id}
                    className="rounded-xl border border-slate-400/10 bg-[#121826]/80 p-3"
                  >
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="tnum text-xs text-slate-300">
                          {formatTime(session.createdAt)}
                        </span>
                        <span
                          className={`rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${
                            session.mode === 'balanced'
                              ? 'border-[#c89b3c]/40 bg-[#c89b3c]/10 text-[#f3e4bc]'
                              : 'border-indigo-300/35 bg-indigo-400/10 text-indigo-200'
                          }`}
                        >
                          {session.mode === 'balanced' ? '平衡' : '随机'}
                        </span>
                        {session.isReroll && (
                          <span className="rounded-md border border-amber-400/35 bg-amber-400/10 px-1.5 py-0.5 text-[11px] text-amber-200">
                            重抽
                          </span>
                        )}
                        {settled && (
                          <span
                            className={`rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${
                              session.result === 'blue'
                                ? 'border-[#4f8cff]/45 bg-[#4f8cff]/15 text-[#9bc0ff]'
                                : 'border-[#f06575]/45 bg-[#f06575]/15 text-[#f7a0aa]'
                            }`}
                          >
                            {session.result === 'blue' ? '蓝队胜' : '红队胜'}
                          </span>
                        )}
                        <span className="tnum text-[11px] text-slate-400">
                          分差 {session.diff.toFixed(1)}
                        </span>
                      </div>

                      {isAdmin && (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleSettle(session.id, 'blue')}
                            disabled={busy}
                            className={`rounded-md border px-2 py-0.5 text-[11px] transition-colors disabled:opacity-40 ${
                              session.result === 'blue'
                                ? 'border-[#4f8cff]/60 bg-[#4f8cff]/22 text-[#cfe0ff]'
                                : 'border-slate-400/20 text-slate-300 hover:border-[#4f8cff]/45 hover:text-[#9bc0ff]'
                            }`}
                          >
                            蓝胜
                          </button>
                          <button
                            onClick={() => handleSettle(session.id, 'red')}
                            disabled={busy}
                            className={`rounded-md border px-2 py-0.5 text-[11px] transition-colors disabled:opacity-40 ${
                              session.result === 'red'
                                ? 'border-[#f06575]/60 bg-[#f06575]/22 text-[#ffd0d6]'
                                : 'border-slate-400/20 text-slate-300 hover:border-[#f06575]/45 hover:text-[#f7a0aa]'
                            }`}
                          >
                            红胜
                          </button>
                          {settled && (
                            <button
                              onClick={() => handleSettle(session.id, null)}
                              disabled={busy}
                              className="rounded-md border border-slate-400/20 px-2 py-0.5 text-[11px] text-slate-400 transition-colors hover:border-slate-400/40 hover:text-slate-200 disabled:opacity-40"
                            >
                              取消
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      <div
                        className={`rounded-xl p-2 transition-colors ${
                          session.result === 'blue'
                            ? 'border border-[#4f8cff]/55 bg-[#4f8cff]/[0.08]'
                            : session.result === 'red'
                              ? 'border border-slate-400/10 bg-[#0b111b]/40 opacity-65'
                              : 'border border-slate-400/10 bg-[#0b111b]/40'
                        }`}
                      >
                        <div className="mb-1.5 flex items-center gap-2 px-0.5">
                          <span
                            className={`text-xs font-semibold ${
                              session.result === 'blue' ? 'text-[#9bc0ff]' : 'text-slate-400'
                            }`}
                          >
                            蓝队
                          </span>
                          {session.result === 'blue' && (
                            <span className="rounded bg-[#4f8cff]/25 px-1.5 py-0.5 text-[10px] font-bold text-[#d8e6ff]">
                              胜
                            </span>
                          )}
                        </div>
                        <TeamCell list={session.blue} isHaidou={isHaidou} />
                      </div>

                      <div
                        className={`rounded-xl p-2 transition-colors ${
                          session.result === 'red'
                            ? 'border border-[#f06575]/55 bg-[#f06575]/[0.08]'
                            : session.result === 'blue'
                              ? 'border border-slate-400/10 bg-[#0b111b]/40 opacity-65'
                              : 'border border-slate-400/10 bg-[#0b111b]/40'
                        }`}
                      >
                        <div className="mb-1.5 flex items-center gap-2 px-0.5">
                          <span
                            className={`text-xs font-semibold ${
                              session.result === 'red' ? 'text-[#f7a0aa]' : 'text-slate-400'
                            }`}
                          >
                            红队
                          </span>
                          {session.result === 'red' && (
                            <span className="rounded bg-[#f06575]/25 px-1.5 py-0.5 text-[10px] font-bold text-[#ffe0e4]">
                              胜
                            </span>
                          )}
                        </div>
                        <TeamCell list={session.red} isHaidou={isHaidou} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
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
