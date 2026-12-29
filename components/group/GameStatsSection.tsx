'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  adminApiConfigured,
  fetchGameStats,
  type GameStats,
} from '@/lib/grouping/admin';
import {
  POSITION_LABELS,
  TIER_INFO,
  type Position,
} from '@/data/players';
import {
  HAIDOU_TIER_HISTORY,
  TIER_HISTORY,
  isUpgrade,
} from '@/data/tier-history';
import type { GameMode } from '@/lib/grouping/haidou';
import { POSITION_META } from '@/lib/ui/theme';
import { ChartIcon, SwordsIcon } from '@/components/ui/Icons';
import TierHistorySection from './TierHistorySection';

function pct(value: number): string {
  return `${Math.round(value * 100)}%`;
}

/** 悬停提示：最近几次档位调整的纯文本摘要 */
function historyTooltip(name: string, history: typeof TIER_HISTORY): string {
  const lines = history.map((item) => {
    const up = isUpgrade(item.from, item.to);
    const position = POSITION_LABELS[item.position as Position];
    const note = item.note ? `  (${item.note})` : '';

    return `${item.date}  ${position?.zh ?? item.position}  ${TIER_INFO[item.from].label} → ${TIER_INFO[item.to].label}  ${up ? '↑升级' : '↓降级'}${note}`;
  });

  return [`${name} 最近 ${history.length} 次调整：`, ...lines].join('\n');
}

function StreakBadge({ streak }: { streak: number }) {
  if (streak === 0) return null;

  const win = streak > 0;

  return (
    <span
      className={`rounded border px-1 py-0.5 text-[10px] ${
        win
          ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
          : 'border-rose-400/40 bg-rose-400/10 text-rose-300'
      }`}
    >
      {win ? `${streak} 连胜` : `${-streak} 连败`}
    </span>
  );
}

export default function GameStatsSection({
  gameMode = 'rift',
  refreshKey = 0,
  embedded = false,
}: {
  gameMode?: GameMode;
  refreshKey?: number;
  embedded?: boolean;
}) {
  const isHaidou = gameMode === 'haidou';
  const [stats, setStats] = useState<GameStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<{ key: 'games' | 'winRate' | 'weightElo'; dir: 'desc' | 'asc' } | null>(null);
  const [matchupPos, setMatchupPos] = useState<'all' | 'top' | 'jungle' | 'mid' | 'adc' | 'support'>('all');

  // 每个玩家的档位调整记录（按日期倒序，组件只取最近 5 条展示）
  const historyByPlayer = useMemo(() => {
    const map = new Map<string, typeof TIER_HISTORY>();

    if (!isHaidou) {
      for (const change of [...TIER_HISTORY].sort((a, b) => b.date.localeCompare(a.date))) {
        const list = map.get(change.player) ?? [];
        list.push(change);
        map.set(change.player, list);
      }
    }

    return map;
  }, [isHaidou]);

  function cycleSort(key: 'games' | 'winRate' | 'weightElo') {
    setSort((current) => {
      if (!current || current.key !== key) return { key, dir: 'desc' };
      if (current.dir === 'desc') return { key, dir: 'asc' };
      return null; // 第三次点击回到默认排序
    });
  }
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!adminApiConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    fetchGameStats(gameMode)
      .then((data) => {
        if (cancelled) return;
        setStats(data);
        setError(null);
      })
      .catch(() => {
        if (!cancelled) setError('读取失败');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [gameMode, refreshKey]);

  if (!adminApiConfigured) return null;

  const panelClass = embedded ? '' : 'section-panel mt-6 p-5 sm:p-6';

  if (loading && !stats) {
    return (
      <section className={panelClass}>
        <p className="py-6 text-center text-xs text-slate-400">正在读取对局统计…</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className={panelClass}>
        <p className="py-6 text-center text-xs text-rose-300">{error}</p>
      </section>
    );
  }

  // 默认排序：贝叶斯平均（胜率向 50% 收缩，m=3 场先验）
  // 好处：1 胜 0 负的 100% 不会压过 7 场 5 胜的 71%
  const bayes = (wins: number, games: number) => (wins + 3 * 0.5) / (games + 3);

  const sortedPlayers = [...(stats?.players ?? [])].sort((a, b) => {
    if (!sort) {
      return bayes(b.wins, b.games) - bayes(a.wins, a.games) || b.games - a.games;
    }

    const dir = sort.dir === 'desc' ? -1 : 1;

    if (sort.key === 'games') return (a.games - b.games) * dir;
    if (sort.key === 'winRate') return (a.winRate - b.winRate) * dir;
    return (a.avgWeightElo - b.avgWeightElo) * dir;
  });

  const overview = stats?.overview;
  const players = stats?.players ?? [];
  const teammates = stats?.teammates ?? [];
  const opponents = stats?.opponents ?? [];
  const champions = stats?.champions ?? [];
  const matchups = stats?.matchups ?? [];
  const filteredMatchups =
    matchupPos === 'all'
      ? matchups
      : matchups.filter((item) => item.position === matchupPos);

  if (!overview || overview.settledSessions === 0) {
    return (
      <section className={panelClass}>
        <h2 className="font-display flex items-center gap-2 text-base text-[#f5f0e6]">
          <ChartIcon size={16} className="text-[#c89b3c]" />
          {isHaidou ? '海斗对局统计' : '对局统计'}
        </h2>
        <p className="mt-2 text-xs text-slate-400">
          {isHaidou
            ? '还没有已结算的海斗对局。管理员登录后，在「海斗历史 → 待结算」里给每场记录输赢，这里就会单独统计海斗胜率、搭档与对手。'
            : '还没有已结算的对局。管理员登录后，在「分组历史 → 待结算」里给每场抽签记录输赢，这里就会出现玩家胜率、位置胜率、队友/对手和英雄胜率。'}
        </p>
      </section>
    );
  }

  return (
    <section className={panelClass}>
      <header className="mb-4">
        <h2 className="font-display flex items-center gap-2 text-base text-[#f5f0e6]">
          <ChartIcon size={16} className="text-[#c89b3c]" />
          {isHaidou ? '海斗对局统计' : '对局统计'}
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          只统计已结算的 {overview.settledSessions} 场{isHaidou ? '海斗对局，与峡谷战绩完全隔离' : '，和抽签次数分开计算'}
        </p>
      </header>

      {/* 总览 */}
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#c89b3c]/20 bg-[#121826] p-4">
          <div className="text-xs text-slate-400">已结算对局</div>
          <div className="tnum mt-1 text-2xl font-bold text-[#f5f0e6]">
            {overview.settledSessions}
          </div>
        </div>
        <div className="rounded-xl border border-[#c89b3c]/20 bg-[#121826] p-4">
          <div className="text-xs text-slate-400">赛前预测命中</div>
          <div className="tnum mt-1 text-2xl font-bold text-[#e6c678]">
            {overview.predict.samples > 0 ? pct(overview.predict.hitRate) : '-'}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400">
            {overview.predict.hits}/{overview.predict.samples} 场（分差为 0 不计）
          </div>
        </div>
        <div className="rounded-xl border border-[#c89b3c]/20 bg-[#121826] p-4">
          <div className="text-xs text-slate-400">参战玩家</div>
          <div className="tnum mt-1 text-2xl font-bold text-[#f5f0e6]">{players.length}</div>
        </div>
      </div>

      {/* 玩家胜率 */}
      <div className="mb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-100">玩家实际胜率</h3>
          <span className="text-[11px] text-slate-400">
            点表头「场次 / 胜率 / 均加权」可切换排序
          </span>
        </div>
        <p className="mb-2.5 mt-0.5 text-xs text-slate-400">
          默认按「综合分」排：胜率向 50% 收缩（3 场先验），避免 1 胜 0 负直接排第一
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-400/15 text-left text-[11px] text-slate-400">
                <th className="py-2 pl-1 font-medium">玩家</th>
                {([
                  ['games', '场次'],
                  ['winRate', '胜率'],
                  ['weightElo', isHaidou ? '均 ELO' : '均加权'],
                ] as const).map(([key, label]) => {
                  const active = sort?.key === key;

                  return (
                    <th key={key} className="py-2 font-medium">
                      <button
                        onClick={() => cycleSort(key)}
                        className={`inline-flex items-center gap-0.5 transition-colors hover:text-slate-100 ${
                          active ? 'text-[#e6c678]' : ''
                        }`}
                        title={`按${label}排序`}
                      >
                        {label}
                        <span className="text-[10px]">
                          {active ? (sort?.dir === 'desc' ? '▼' : '▲') : '⇅'}
                        </span>
                      </button>
                    </th>
                  );
                })}
                {!isHaidou && <th className="py-2 font-medium">位置胜率</th>}
                <th className="py-2 pr-1 font-medium">状态</th>
              </tr>
            </thead>
            <tbody className="tnum">
              {sortedPlayers.map((player) => {
                const history = (historyByPlayer.get(player.name) ?? []).slice(0, 5);
                const hasHistory = history.length > 0;

                return (
                    <tr
                      key={player.name}
                      className="border-b border-slate-400/10 transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="py-2 pl-1 font-medium text-slate-100">
                        {hasHistory ? (
                          <span
                            className="cursor-help"
                            title={historyTooltip(player.name, history)}
                          >
                            {player.name}
                            <span
                              className={`ml-1 text-[11px] font-bold ${
                                isUpgrade(history[0].from, history[0].to)
                                  ? 'text-emerald-300'
                                  : 'text-rose-300'
                              }`}
                            >
                              {isUpgrade(history[0].from, history[0].to) ? '↑' : '↓'}
                            </span>
                          </span>
                        ) : (
                          player.name
                        )}
                      </td>
                      <td className="py-2 text-slate-300">{player.games}</td>
                      <td
                        className={`py-2 font-semibold ${
                          player.winRate >= 0.5 ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {pct(player.winRate)}
                        <span className="ml-1.5 text-[11px] font-normal text-slate-400">
                          {player.wins}/{player.games}
                        </span>
                      </td>
                      <td className="py-2 text-slate-300">
                        {player.avgWeightElo.toFixed(1)}
                      </td>
                      {!isHaidou && (
                        <td className="py-2 text-[11px] text-slate-400">
                          {player.positions
                            .map((item) => `${item.label} ${pct(item.winRate)}（${item.games}）`)
                            .join(' · ') || '-'}
                        </td>
                      )}
                      <td className="py-2 pr-1">
                        <StreakBadge streak={player.streak} />
                      </td>
                    </tr>

                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 升降级历史（峡谷展示位置历史；海斗有记录时展示海斗历史） */}
      {!isHaidou ? (
        <TierHistorySection />
      ) : (
        HAIDOU_TIER_HISTORY.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-slate-100">海斗升降级历史</h3>
            <ul className="mt-2 space-y-1.5">
              {HAIDOU_TIER_HISTORY.map((item, idx) => (
                <li
                  key={`${item.date}-${item.player}-${idx}`}
                  className="rounded-lg border border-slate-400/15 bg-[#161f2e]/70 px-3 py-1.5 text-xs text-slate-300"
                >
                  {item.date} · {item.player}：{TIER_INFO[item.from].label} →{' '}
                  {TIER_INFO[item.to].label}
                  {item.note ? `（${item.note}）` : ''}
                </li>
              ))}
            </ul>
          </div>
        )
      )}

      {/* 队友 / 对手 */}
      <div className="mb-6 mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">最佳队友</h3>
          <p className="mb-2 mt-0.5 text-xs text-slate-400">同队胜率</p>

          {teammates.length === 0 ? (
            <p className="py-4 text-center text-xs text-slate-400">暂无数据</p>
          ) : (
            <ul className="space-y-1.5">
              {teammates.slice(0, 8).map((pair) => (
                <li
                  key={`${pair.a}-${pair.b}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-400/10 bg-[#121826]/80 px-3 py-1.5 text-xs"
                >
                  <span className="text-slate-200">
                    {pair.a} + {pair.b}
                  </span>
                  <span className="tnum font-medium text-emerald-300">
                    {pct(pair.winRate)}
                    <span className="ml-1.5 font-normal text-slate-400">{pair.games} 场</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-100">最难对手</h3>
          <p className="mb-2 mt-0.5 text-xs text-slate-400">
            作为对手时的胜率（越低越难打）
          </p>

          {opponents.length === 0 ? (
            <p className="py-4 text-center text-xs text-slate-400">暂无数据</p>
          ) : (
            <ul className="space-y-1.5">
              {opponents.slice(0, 8).map((pair) => (
                <li
                  key={`${pair.a}-${pair.b}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-400/10 bg-[#121826]/80 px-3 py-1.5 text-xs"
                >
                  <span className="text-slate-200">
                    {pair.a} vs {pair.b}
                  </span>
                  <span className="tnum font-medium text-rose-300">
                    {pct(pair.winRate)}
                    <span className="ml-1.5 font-normal text-slate-400">{pair.games} 场</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* 对位胜率（仅峡谷） */}
      {!isHaidou && (
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-1.5 text-sm font-semibold text-slate-100">
            <SwordsIcon size={14} className="text-[#c89b3c]" />
            对位胜率
          </h3>
          <div className="glass-inset flex flex-wrap gap-1 rounded-lg p-1">
            {(['all', 'top', 'jungle', 'mid', 'adc', 'support'] as const).map((value) => (
              <button
                key={value}
                onClick={() => setMatchupPos(value)}
                className={`rounded-md px-2 py-0.5 text-[11px] transition-colors ${
                  matchupPos === value
                    ? 'bg-[#c89b3c]/20 font-semibold text-[#f3e4bc] ring-1 ring-inset ring-[#c89b3c]/45'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {value === 'all' ? '全部' : POSITION_META[value].zh}
              </button>
            ))}
          </div>
        </div>
        <p className="mb-2 mt-1 text-xs text-slate-400">
          同位置对决（蓝方 vs 红方），只统计已结算的对局；胜负按队伍结果算
        </p>

        {filteredMatchups.length === 0 ? (
          <p className="py-4 text-center text-xs text-slate-400">暂无数据</p>
        ) : (
          <div className="max-h-[360px] overflow-y-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-400/15 text-left text-[11px] text-slate-400">
                  <th className="py-2 pl-1 font-medium">位置</th>
                  <th className="py-2 font-medium">蓝方</th>
                  <th className="py-2 font-medium">红方</th>
                  <th className="py-2 font-medium">场次</th>
                  <th className="py-2 font-medium">战绩</th>
                  <th className="py-2 pr-1 font-medium">蓝方胜率</th>
                </tr>
              </thead>
              <tbody className="tnum">
                {filteredMatchups.map((item) => {
                  const posMeta = POSITION_META[item.position as Position];

                  return (
                    <tr
                      key={`${item.position}-${item.a}-${item.b}`}
                      className="border-b border-slate-400/10 transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="py-2 pl-1">
                        <span
                          className="rounded px-1.5 py-0.5 text-[10px] font-medium leading-4"
                          style={{
                            color: posMeta?.color ?? '#94a3b8',
                            backgroundColor: posMeta?.bg ?? 'rgba(148,163,184,0.14)',
                          }}
                        >
                          {posMeta?.zh ?? item.position}
                        </span>
                      </td>
                      <td className="py-2 font-medium text-slate-100">{item.a}</td>
                      <td className="py-2 text-slate-300">{item.b}</td>
                      <td className="py-2 text-slate-400">{item.games}</td>
                      <td className="py-2 text-slate-300">
                        {item.aWins}:{item.games - item.aWins}
                      </td>
                      <td
                        className={`py-2 pr-1 font-semibold ${
                          item.aWinRate >= 0.5 ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {pct(item.aWinRate)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
      )}

      {/* 英雄胜率（仅峡谷） */}
      {!isHaidou && (
      <div>
        <h3 className="text-sm font-semibold text-slate-100">英雄胜率</h3>
        <p className="mb-2 mt-0.5 text-xs text-slate-400">
          抽到该英雄时的队伍胜率
        </p>

        {champions.length === 0 ? (
          <p className="py-4 text-center text-xs text-slate-400">暂无数据</p>
        ) : (
          <div className="max-h-[360px] overflow-y-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-400/15 text-left text-[11px] text-slate-400">
                  <th className="py-2 pl-1 font-medium">英雄</th>
                  <th className="py-2 font-medium">出场</th>
                  <th className="py-2 font-medium">胜率</th>
                  <th className="py-2 pr-1 font-medium">分位置</th>
                </tr>
              </thead>
              <tbody className="tnum">
                {champions.map((champion) => (
                  <tr
                    key={champion.key}
                    className="border-b border-slate-400/10 transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="py-2 pl-1 font-medium text-slate-100">{champion.name}</td>
                    <td className="py-2 text-slate-300">{champion.picks}</td>
                    <td
                      className={`py-2 font-semibold ${
                        champion.winRate >= 0.5 ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {pct(champion.winRate)}
                    </td>
                    <td className="py-2 pr-1 text-[11px] text-slate-400">
                      {champion.positions
                        .map((item) => `${item.label} ${item.wins}/${item.games}`)
                        .join(' · ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      )}
    </section>
  );
}
