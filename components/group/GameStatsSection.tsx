'use client';

import { Fragment, useEffect, useMemo, useState } from 'react';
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
import { TIER_HISTORY, isUpgrade } from '@/data/tier-history';

const POS_LABEL: Record<string, string> = {
  top: '上单',
  jungle: '打野',
  mid: '中单',
  adc: 'AD',
  support: '辅助',
};

const POS_COLOR: Record<string, string> = {
  top: '#CD6D37',
  jungle: '#0AC8B9',
  mid: '#9B7DCC',
  adc: '#E84057',
  support: '#00BFFF',
};

function pct(value: number): string {
  return `${Math.round(value * 100)}%`;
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

export default function GameStatsSection({ refreshKey = 0 }: { refreshKey?: number }) {
  const [stats, setStats] = useState<GameStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<{ key: 'games' | 'winRate' | 'weightElo'; dir: 'desc' | 'asc' } | null>(null);
  const [matchupPos, setMatchupPos] = useState<'all' | 'top' | 'jungle' | 'mid' | 'adc' | 'support'>('all');
  const [expandedPlayer, setExpandedPlayer] = useState<string | null>(null);

  // 每个玩家的档位调整记录（按日期倒序，组件只取最近 5 条展示）
  const historyByPlayer = useMemo(() => {
    const map = new Map<string, typeof TIER_HISTORY>();

    for (const change of [...TIER_HISTORY].sort((a, b) => b.date.localeCompare(a.date))) {
      const list = map.get(change.player) ?? [];
      list.push(change);
      map.set(change.player, list);
    }

    return map;
  }, []);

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

    fetchGameStats()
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
  }, [refreshKey]);

  if (!adminApiConfigured) return null;

  if (loading && !stats) {
    return (
      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <p className="py-6 text-center text-xs text-gray-500">正在读取对局统计…</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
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
      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <h2 className="font-display text-xl text-white">📊 对局统计</h2>
        <p className="mt-2 text-xs text-gray-500">
          还没有已结算的对局。管理员登录后，在「分组历史 → 待结算」里给每场抽签记录输赢，
          这里就会出现玩家胜率、位置胜率、队友/对手和英雄胜率。
        </p>
      </section>
    );
  }

  return (
    <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <header className="mb-4">
        <h2 className="font-display text-xl text-white">📊 对局统计</h2>
        <p className="mt-1 text-xs text-gray-500">
          只统计已结算的 {overview.settledSessions} 场，和上面的抽签次数分开
        </p>
      </header>

      {/* 总览 */}
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="text-[11px] text-gray-500">已结算对局</div>
          <div className="tnum mt-1 text-2xl font-bold text-white">
            {overview.settledSessions}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="text-[11px] text-gray-500">赛前预测命中</div>
          <div className="tnum mt-1 text-2xl font-bold text-cyan-300">
            {overview.predict.samples > 0 ? pct(overview.predict.hitRate) : '-'}
          </div>
          <div className="mt-0.5 text-[10px] text-gray-600">
            {overview.predict.hits}/{overview.predict.samples} 场（分差为 0 不计）
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="text-[11px] text-gray-500">玩家</div>
          <div className="tnum mt-1 text-2xl font-bold text-white">{players.length}</div>
        </div>
      </div>

      {/* 玩家胜率 */}
      <div className="mb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-base text-gray-200">玩家实际胜率</h3>
          <span className="text-[10px] text-gray-600">
            点表头「场次 / 胜率 / 均加权」可切换正序倒序
          </span>
        </div>
        <p className="mb-2 text-[11px] text-gray-500">
          默认按「综合分」排：胜率向 50% 收缩（3 场先验），场次少不会因为 1 胜 0 负排到第一
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/10 text-left text-[11px] text-gray-500">
                <th className="py-1.5 pl-1 font-normal">玩家</th>
                {([
                  ['games', '场次'],
                  ['winRate', '胜率'],
                  ['weightElo', '均加权'],
                ] as const).map(([key, label]) => {
                  const active = sort?.key === key;

                  return (
                    <th key={key} className="py-1.5 font-normal">
                      <button
                        onClick={() => cycleSort(key)}
                        className={`inline-flex items-center gap-0.5 transition-colors hover:text-gray-200 ${
                          active ? 'text-cyan-300' : ''
                        }`}
                        title={`按${label}排序`}
                      >
                        {label}
                        <span className="text-[9px]">
                          {active ? (sort?.dir === 'desc' ? '▼' : '▲') : '⇅'}
                        </span>
                      </button>
                    </th>
                  );
                })}
                <th className="py-1.5 font-normal">位置胜率</th>
                <th className="py-1.5 pr-1 font-normal">状态</th>
              </tr>
            </thead>
            <tbody className="tnum">
              {sortedPlayers.map((player) => {
                const history = (historyByPlayer.get(player.name) ?? []).slice(0, 5);
                const hasHistory = history.length > 0;
                const expanded = expandedPlayer === player.name;

                return (
                  <Fragment key={player.name}>
                    <tr className="border-b border-white/5 transition-colors hover:bg-white/[0.03]">
                      <td className="py-1.5 pl-1 font-medium text-gray-200">
                        {hasHistory ? (
                          <button
                            onClick={() => setExpandedPlayer(expanded ? null : player.name)}
                            className="inline-flex items-center gap-1 transition-colors hover:text-cyan-300"
                            title={`查看${player.name}最近的档位调整`}
                          >
                            <span className="text-[9px] text-gray-500">
                              {expanded ? '▼' : '▶'}
                            </span>
                            {player.name}
                            {/* 最近一次调整的方向：升级绿↑ / 降级红↓ */}
                            {isUpgrade(history[0].from, history[0].to) ? (
                              <span className="text-[11px] font-bold text-emerald-400">↑</span>
                            ) : (
                              <span className="text-[11px] font-bold text-rose-400">↓</span>
                            )}
                          </button>
                        ) : (
                          player.name
                        )}
                      </td>
                      <td className="py-1.5 text-gray-400">{player.games}</td>
                      <td
                        className={`py-1.5 font-semibold ${
                          player.winRate >= 0.5 ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {pct(player.winRate)}
                        <span className="ml-1 text-[10px] text-gray-600">
                          {player.wins}/{player.games}
                        </span>
                      </td>
                      <td className="py-1.5 text-gray-400">
                        {player.avgWeightElo.toFixed(1)}
                      </td>
                      <td className="py-1.5 text-[10px] text-gray-500">
                        {player.positions
                          .map((item) => `${item.label} ${pct(item.winRate)}（${item.games}）`)
                          .join(' · ') || '-'}
                      </td>
                      <td className="py-1.5 pr-1">
                        <StreakBadge streak={player.streak} />
                      </td>
                    </tr>

                    {expanded && (
                      <tr className="border-b border-white/5 bg-black/20">
                        <td colSpan={6} className="px-1 py-2">
                          <div className="rounded-lg border border-white/10 bg-white/[0.02] p-2">
                            <div className="mb-1.5 text-[10px] text-gray-500">
                              {player.name} 最近 {history.length} 次档位调整
                            </div>
                            <ul className="space-y-1">
                              {history.map((item, index) => {
                                const up = isUpgrade(item.from, item.to);
                                const fromTier = TIER_INFO[item.from];
                                const toTier = TIER_INFO[item.to];
                                const position = POSITION_LABELS[item.position as Position];

                                return (
                                  <li
                                    key={`${item.date}-${item.position}-${index}`}
                                    className={`flex flex-wrap items-center gap-2 rounded border px-2 py-1 text-[11px] ${
                                      up
                                        ? 'border-emerald-500/20 bg-emerald-500/[0.05]'
                                        : 'border-rose-500/20 bg-rose-500/[0.05]'
                                    }`}
                                  >
                                    <span
                                      className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold ${
                                        up
                                          ? 'bg-emerald-500/20 text-emerald-300'
                                          : 'bg-rose-500/20 text-rose-300'
                                      }`}
                                    >
                                      {up ? '↑' : '↓'}
                                    </span>
                                    <span className="text-gray-400">{item.date}</span>
                                    <span className="rounded border border-white/10 px-1 text-[10px] text-gray-400">
                                      {position?.zh ?? item.position}
                                    </span>
                                    <span className="text-gray-500">{fromTier.label}</span>
                                    <span className="text-gray-600">→</span>
                                    <span
                                      className={
                                        up ? 'font-semibold text-emerald-300' : 'font-semibold text-rose-300'
                                      }
                                    >
                                      {toTier.icon} {toTier.label}
                                    </span>
                                    <span
                                      className={`rounded px-1 text-[10px] ${
                                        up
                                          ? 'bg-emerald-500/15 text-emerald-300'
                                          : 'bg-rose-500/15 text-rose-300'
                                      }`}
                                    >
                                      {up ? '升级' : '降级'}
                                    </span>
                                    {item.note && (
                                      <span className="rounded bg-amber-500/15 px-1 text-[10px] text-amber-300">
                                        {item.note}
                                      </span>
                                    )}
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 队友 / 对手 */}
      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-base text-gray-200">最佳队友</h3>
          <p className="mb-2 text-[11px] text-gray-500">同队胜率</p>

          {teammates.length === 0 ? (
            <p className="py-4 text-center text-xs text-gray-500">暂无数据</p>
          ) : (
            <ul className="space-y-1">
              {teammates.slice(0, 8).map((pair) => (
                <li
                  key={`${pair.a}-${pair.b}`}
                  className="flex items-center justify-between gap-2 rounded border border-white/[0.06] px-2 py-1 text-[11px]"
                >
                  <span className="text-gray-300">
                    {pair.a} + {pair.b}
                  </span>
                  <span className="tnum text-emerald-300">
                    {pct(pair.winRate)}
                    <span className="ml-1 text-gray-600">{pair.games} 场</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h3 className="font-display text-base text-gray-200">最难对手</h3>
          <p className="mb-2 text-[11px] text-gray-500">
            作为对手时的胜率（越低越难打）
          </p>

          {opponents.length === 0 ? (
            <p className="py-4 text-center text-xs text-gray-500">暂无数据</p>
          ) : (
            <ul className="space-y-1">
              {opponents.slice(0, 8).map((pair) => (
                <li
                  key={`${pair.a}-${pair.b}`}
                  className="flex items-center justify-between gap-2 rounded border border-white/[0.06] px-2 py-1 text-[11px]"
                >
                  <span className="text-gray-300">
                    {pair.a} vs {pair.b}
                  </span>
                  <span className="tnum text-rose-300">
                    {pct(pair.winRate)}
                    <span className="ml-1 text-gray-600">{pair.games} 场</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* 对位胜率 */}
      <div className="mb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-base text-gray-200">⚔️ 对位胜率</h3>
          <div className="flex flex-wrap gap-1">
            {(['all', 'top', 'jungle', 'mid', 'adc', 'support'] as const).map((value) => (
              <button
                key={value}
                onClick={() => setMatchupPos(value)}
                className={`rounded-lg px-2 py-0.5 text-[11px] transition-colors ${
                  matchupPos === value
                    ? 'bg-cyan-400/20 text-cyan-200'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {value === 'all' ? '全部' : POS_LABEL[value]}
              </button>
            ))}
          </div>
        </div>
        <p className="mb-2 text-[11px] text-gray-500">
          同位置对决（蓝方 vs 红方），只统计已结算的对局；胜负按队伍结果算
        </p>

        {filteredMatchups.length === 0 ? (
          <p className="py-4 text-center text-xs text-gray-500">暂无数据</p>
        ) : (
          <div className="max-h-[360px] overflow-y-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-left text-[11px] text-gray-500">
                  <th className="py-1.5 pl-1 font-normal">位置</th>
                  <th className="py-1.5 font-normal">蓝方</th>
                  <th className="py-1.5 font-normal">红方</th>
                  <th className="py-1.5 font-normal">场次</th>
                  <th className="py-1.5 font-normal">战绩</th>
                  <th className="py-1.5 pr-1 font-normal">蓝方胜率</th>
                </tr>
              </thead>
              <tbody className="tnum">
                {filteredMatchups.map((item) => (
                  <tr
                    key={`${item.position}-${item.a}-${item.b}`}
                    className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="py-1.5 pl-1">
                      <span
                        className="rounded-sm px-1 text-[10px] leading-4"
                        style={{
                          color: POS_COLOR[item.position],
                          background: `${POS_COLOR[item.position]}1f`,
                        }}
                      >
                        {POS_LABEL[item.position] ?? item.position}
                      </span>
                    </td>
                    <td className="py-1.5 font-medium text-gray-200">{item.a}</td>
                    <td className="py-1.5 text-gray-400">{item.b}</td>
                    <td className="py-1.5 text-gray-500">{item.games}</td>
                    <td className="py-1.5 text-gray-400">
                      {item.aWins}:{item.games - item.aWins}
                    </td>
                    <td
                      className={`py-1.5 pr-1 font-semibold ${
                        item.aWinRate >= 0.5 ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {pct(item.aWinRate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 英雄胜率 */}
      <div>
        <h3 className="font-display text-base text-gray-200">英雄胜率</h3>
        <p className="mb-2 text-[11px] text-gray-500">
          抽到该英雄时的队伍胜率
        </p>

        {champions.length === 0 ? (
          <p className="py-4 text-center text-xs text-gray-500">暂无数据</p>
        ) : (
          <div className="max-h-[360px] overflow-y-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-left text-[11px] text-gray-500">
                  <th className="py-1.5 pl-1 font-normal">英雄</th>
                  <th className="py-1.5 font-normal">出场</th>
                  <th className="py-1.5 font-normal">胜率</th>
                  <th className="py-1.5 pr-1 font-normal">分位置</th>
                </tr>
              </thead>
              <tbody className="tnum">
                {champions.map((champion) => (
                  <tr
                    key={champion.key}
                    className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="py-1.5 pl-1 font-medium text-gray-200">{champion.name}</td>
                    <td className="py-1.5 text-gray-400">{champion.picks}</td>
                    <td
                      className={`py-1.5 font-semibold ${
                        champion.winRate >= 0.5 ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {pct(champion.winRate)}
                    </td>
                    <td className="py-1.5 pr-1 text-[10px] text-gray-500">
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
    </section>
  );
}
