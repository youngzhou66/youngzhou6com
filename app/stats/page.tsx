'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  fetchPlayerStats,
  fetchRecentMatches,
  statsApiConfigured,
  type MatchSummary,
  type PlayerStat,
} from '@/lib/stats/api';
import { scorePlayer, type Grade, type ScoreBreakdown } from '@/lib/stats/score';

type Row = PlayerStat & { score: ScoreBreakdown };
type SortKey = 'score' | 'winRate' | 'kda' | 'cs';

const GRADE_STYLE: Record<Grade, { text: string; ring: string; chip: string }> = {
  S: { text: 'text-amber-300', ring: 'ring-amber-300/50', chip: 'bg-amber-400/15 text-amber-300 border-amber-300/40' },
  A: { text: 'text-cyan-300', ring: 'ring-cyan-300/50', chip: 'bg-cyan-400/15 text-cyan-300 border-cyan-300/40' },
  B: { text: 'text-emerald-300', ring: 'ring-emerald-300/40', chip: 'bg-emerald-400/15 text-emerald-300 border-emerald-300/40' },
  C: { text: 'text-slate-300', ring: 'ring-slate-300/30', chip: 'bg-slate-400/15 text-slate-300 border-slate-300/30' },
  D: { text: 'text-rose-300', ring: 'ring-rose-300/40', chip: 'bg-rose-400/15 text-rose-300 border-rose-300/40' },
};

const SORT_LABEL: Record<SortKey, string> = {
  score: '评分',
  winRate: '胜率',
  kda: 'KDA',
  cs: 'CS/分',
};

function percent(value: number): string {
  return `${(value * 100).toFixed(0)}%`;
}

function duration(seconds: number): string {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;

  return `${min}:${String(sec).padStart(2, '0')}`;
}

function BuildRow(player: PlayerStat): Row {
  const score = scorePlayer({
    winRate: player.winRate,
    avgKda: player.avgKda,
    avgCsPerMin: player.avgCsPerMin,
    avgDamage: player.avgDamage,
    avgVision: player.avgVision,
  });

  return { ...player, score };
}

function PlayerCard({ row, rank }: { row: Row; rank: number }) {
  const style = GRADE_STYLE[row.score.grade];
  const initial = row.playerName.slice(0, 1).toUpperCase();

  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.06] text-lg font-semibold text-white ring-2 ${style.ring}`}
          >
            {initial}
          </div>
          <div className="min-w-0">
            <div className="truncate font-semibold text-white">{row.playerName}</div>
            <div className="mt-0.5 text-xs text-gray-500">
              第 {rank} 名 · {row.games} 场
            </div>
          </div>
        </div>
        <span className={`rounded-full border px-2 py-0.5 text-xs font-bold ${style.chip}`}>
          {row.score.grade}
        </span>
      </div>

      <div className="tnum mt-4 flex items-end gap-2">
        <span className={`text-3xl font-bold ${style.text}`}>{row.score.total.toFixed(1)}</span>
        <span className="pb-1 text-xs text-gray-500">综合评分</span>
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-amber-300"
          style={{ width: `${Math.min(row.score.total, 100)}%` }}
        />
      </div>

      <dl className="tnum mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
        <div>
          <dt className="text-gray-500">胜率</dt>
          <dd className="mt-0.5 font-medium text-white">{percent(row.winRate)}</dd>
        </div>
        <div>
          <dt className="text-gray-500">战绩</dt>
          <dd className="mt-0.5 font-medium text-white">
            <span className="text-emerald-300">{row.wins}</span>
            <span className="text-gray-600"> / </span>
            <span className="text-rose-300">{row.losses}</span>
          </dd>
        </div>
        <div>
          <dt className="text-gray-500">KDA</dt>
          <dd className="mt-0.5 font-medium text-white">{row.avgKda.toFixed(2)}</dd>
        </div>
        <div>
          <dt className="text-gray-500">场均补刀</dt>
          <dd className="mt-0.5 font-medium text-white">
            {row.avgCs.toFixed(0)}
            <span className="ml-1 text-gray-500">({row.avgCsPerMin.toFixed(1)}/分)</span>
          </dd>
        </div>
        <div>
          <dt className="text-gray-500">场均伤害</dt>
          <dd className="mt-0.5 font-medium text-white">
            {Math.round(row.avgDamage).toLocaleString('zh-CN')}
          </dd>
        </div>
        <div>
          <dt className="text-gray-500">场均视野</dt>
          <dd className="mt-0.5 font-medium text-white">{row.avgVision.toFixed(0)}</dd>
        </div>
      </dl>
    </div>
  );
}

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-gray-200">
      <h1 className="font-display text-4xl text-white">📊 内战战绩</h1>
      <div className="glass mt-6 rounded-2xl p-6 text-sm text-gray-300">
        <p className="font-semibold text-white">{title}</p>
        <div className="mt-2 space-y-1.5 text-gray-400">{children}</div>
      </div>
    </main>
  );
}

export default function StatsPage() {
  const [players, setPlayers] = useState<PlayerStat[]>([]);
  const [matches, setMatches] = useState<MatchSummary[]>([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>('score');

  useEffect(() => {
    if (!statsApiConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const [stats, recent] = await Promise.all([
          fetchPlayerStats(),
          fetchRecentMatches(20),
        ]);

        if (cancelled) return;

        setPlayers(stats.players);
        setTotalMatches(stats.totalMatches);
        setMatches(recent);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : '加载失败');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const rows = useMemo(() => {
    const list = players.map(BuildRow);

    list.sort((a, b) => {
      switch (sortKey) {
        case 'winRate':
          return b.winRate - a.winRate || b.score.total - a.score.total;
        case 'kda':
          return b.avgKda - a.avgKda || b.score.total - a.score.total;
        case 'cs':
          return b.avgCsPerMin - a.avgCsPerMin || b.score.total - a.score.total;
        default:
          return b.score.total - a.score.total || b.games - a.games;
      }
    });

    return list;
  }, [players, sortKey]);

  const summary = useMemo(() => {
    if (rows.length === 0) return null;

    const bestWin = [...rows].sort((a, b) => b.winRate - a.winRate)[0];
    const mostGames = [...rows].sort((a, b) => b.games - a.games)[0];

    return { bestWin, mostGames };
  }, [rows]);

  if (!statsApiConfigured) {
    return (
      <Notice title="战绩后端还没配置">
        <p>1. 按 api/README.md 把后端部署到 Cloudflare（免费额度足够）</p>
        <p>
          2. 构建前端时加环境变量{' '}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyan-300">
            NEXT_PUBLIC_STATS_API_BASE=https://你的后端域名
          </code>
        </p>
        <p>3. 用 tools/lol-uploader 上传第一局</p>
        <p className="pt-2 text-gray-500">详细步骤见 docs/CLOUDFLARE-SETUP.md</p>
      </Notice>
    );
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-24 text-gray-400">
        <p className="text-sm">正在读取战绩…</p>
      </main>
    );
  }

  if (error) {
    return (
      <Notice title="加载失败">
        <p className="text-rose-300">{error}</p>
        <p className="text-gray-500">检查后端地址是否正确、Worker 是否已部署。</p>
      </Notice>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-24 text-gray-200">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl text-white">📊 内战战绩</h1>
          <p className="mt-2 text-sm text-gray-400">
            共 {totalMatches} 局 · {rows.length} 位选手
            {summary && (
              <>
                {' · '}最高胜率 {summary.bestWin.playerName} {percent(summary.bestWin.winRate)}
                {' · '}最勤快 {summary.mostGames.playerName} {summary.mostGames.games} 场
              </>
            )}
          </p>
        </div>
        <a href="/" className="text-sm text-cyan-300/80 transition-colors hover:text-cyan-200">
          ← 回到分组
        </a>
      </div>

      {rows.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center text-sm text-gray-400">
          还没有战绩数据，先用 tools/lol-uploader 上传一局。
        </div>
      ) : (
        <>
          <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map((row, index) => (
              <PlayerCard key={row.playerName} row={row} rank={index + 1} />
            ))}
          </section>

          <section className="glass mt-6 rounded-2xl p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-2">
              <h2 className="text-sm font-semibold text-gray-300">排行榜</h2>
              <div className="flex gap-1">
                {(Object.keys(SORT_LABEL) as SortKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setSortKey(key)}
                    className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                      sortKey === key
                        ? 'bg-cyan-400/20 text-cyan-200'
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    按{SORT_LABEL[key]}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="text-left text-xs text-gray-500">
                    <th className="py-2 pl-2">#</th>
                    <th className="py-2">选手</th>
                    <th className="py-2">评分</th>
                    <th className="py-2">场次</th>
                    <th className="py-2">胜负</th>
                    <th className="py-2">胜率</th>
                    <th className="py-2">KDA</th>
                    <th className="py-2 pr-2">CS/分</th>
                  </tr>
                </thead>
                <tbody className="tnum">
                  {rows.map((row, index) => (
                    <tr key={row.playerName} className="border-t border-white/10">
                      <td className="py-2.5 pl-2 text-gray-500">{index + 1}</td>
                      <td className="py-2.5 font-medium text-white">{row.playerName}</td>
                      <td className={`py-2.5 font-semibold ${GRADE_STYLE[row.score.grade].text}`}>
                        {row.score.total.toFixed(1)}
                        <span className="ml-1 text-xs text-gray-500">{row.score.grade}</span>
                      </td>
                      <td className="py-2.5 text-gray-300">{row.games}</td>
                      <td className="py-2.5 text-gray-400">
                        <span className="text-emerald-300">{row.wins}</span>
                        {' / '}
                        <span className="text-rose-300">{row.losses}</span>
                      </td>
                      <td className="py-2.5 text-cyan-300">{percent(row.winRate)}</td>
                      <td className="py-2.5 text-gray-300">{row.avgKda.toFixed(2)}</td>
                      <td className="py-2.5 pr-2 text-gray-400">{row.avgCsPerMin.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {matches.length > 0 && (
        <section className="glass mt-6 rounded-2xl p-4">
          <h2 className="mb-3 px-2 text-sm font-semibold text-gray-300">最近对局</h2>
          <ul className="tnum divide-y divide-white/10 text-sm">
            {matches.map((match) => (
              <li
                key={match.id}
                className="flex flex-wrap items-center justify-between gap-2 px-2 py-2.5"
              >
                <span className="text-gray-300">
                  {new Date(match.played_at).toLocaleString('zh-CN')}
                </span>
                <span className="text-gray-500">
                  {match.mode || '自定义'} · {duration(match.duration_sec)} · {match.player_count} 人
                  {match.patch ? ` · ${match.patch}` : ''}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="glass mt-6 rounded-2xl p-4 text-xs text-gray-500">
        <h2 className="mb-2 px-2 text-sm font-semibold text-gray-300">评分怎么算的</h2>
        <p className="px-2 leading-relaxed">
          综合评分 0~100：胜率 35 分、KDA 25 分、补刀（CS/分）15 分、对英雄伤害 15 分、视野 10 分。
          各项有满分线（KDA 5、CS 8/分、伤害 2.5 万、视野 40），超过就按满分算，避免单局大顺风虚高。
          等级：S ≥ 75、A ≥ 65、B ≥ 55、C ≥ 45，其余 D。
        </p>
      </section>
    </main>
  );
}
