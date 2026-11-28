'use client';

import { useEffect, useState } from 'react';
import {
  adminApiConfigured,
  fetchGameStats,
  type GameStats,
} from '@/lib/grouping/admin';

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

  const overview = stats?.overview;
  const players = stats?.players ?? [];
  const teammates = stats?.teammates ?? [];
  const opponents = stats?.opponents ?? [];
  const champions = stats?.champions ?? [];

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
        <h3 className="font-display text-base text-gray-200">玩家实际胜率</h3>
        <p className="mb-2 text-[11px] text-gray-500">
          只算打过的局；「均加权」是该玩家这些场次的赛前加权 ELO 均值
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/10 text-left text-[11px] text-gray-500">
                <th className="py-1.5 pl-1 font-normal">玩家</th>
                <th className="py-1.5 font-normal">场次</th>
                <th className="py-1.5 font-normal">胜率</th>
                <th className="py-1.5 font-normal">均加权</th>
                <th className="py-1.5 font-normal">位置胜率</th>
                <th className="py-1.5 pr-1 font-normal">状态</th>
              </tr>
            </thead>
            <tbody className="tnum">
              {players.map((player) => (
                <tr
                  key={player.name}
                  className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                >
                  <td className="py-1.5 pl-1 font-medium text-gray-200">{player.name}</td>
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
                  <td className="py-1.5 text-gray-400">{player.avgWeightElo.toFixed(1)}</td>
                  <td className="py-1.5 text-[10px] text-gray-500">
                    {player.positions
                      .map((item) => `${item.label} ${pct(item.winRate)}（${item.games}）`)
                      .join(' · ') || '-'}
                  </td>
                  <td className="py-1.5 pr-1">
                    <StreakBadge streak={player.streak} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 队友 / 对手 */}
      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-base text-gray-200">最佳队友</h3>
          <p className="mb-2 text-[11px] text-gray-500">同队胜率（≥3 场）</p>

          {teammates.length === 0 ? (
            <p className="py-4 text-center text-xs text-gray-500">样本还不够</p>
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
            作为对手时的胜率（越低越难打，≥3 场）
          </p>

          {opponents.length === 0 ? (
            <p className="py-4 text-center text-xs text-gray-500">样本还不够</p>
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

      {/* 英雄胜率 */}
      <div>
        <h3 className="font-display text-base text-gray-200">英雄胜率</h3>
        <p className="mb-2 text-[11px] text-gray-500">
          抽到该英雄时的队伍胜率（≥3 次才统计）
        </p>

        {champions.length === 0 ? (
          <p className="py-4 text-center text-xs text-gray-500">样本还不够</p>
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
