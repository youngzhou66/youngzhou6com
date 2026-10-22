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
type Tab = 'players' | 'matches';

const GRADE_STYLE: Record<Grade, { text: string; ring: string; chip: string }> = {
  S: {
    text: 'text-amber-300',
    ring: 'ring-amber-300/50',
    chip: 'bg-amber-400/15 text-amber-300 border-amber-300/40',
  },
  A: {
    text: 'text-cyan-300',
    ring: 'ring-cyan-300/50',
    chip: 'bg-cyan-400/15 text-cyan-300 border-cyan-300/40',
  },
  B: {
    text: 'text-emerald-300',
    ring: 'ring-emerald-300/40',
    chip: 'bg-emerald-400/15 text-emerald-300 border-emerald-300/40',
  },
  C: {
    text: 'text-slate-300',
    ring: 'ring-slate-300/30',
    chip: 'bg-slate-400/15 text-slate-300 border-slate-300/30',
  },
  D: {
    text: 'text-rose-300',
    ring: 'ring-rose-300/40',
    chip: 'bg-rose-400/15 text-rose-300 border-rose-300/40',
  },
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

function withScore(player: PlayerStat): Row {
  return {
    ...player,
    score: scorePlayer({
      winRate: player.winRate,
      avgKda: player.avgKda,
      avgCsPerMin: player.avgCsPerMin,
      avgDamage: player.avgDamage,
      avgVision: player.avgVision,
    }),
  };
}

function PlayerCard({ row, rank, compact }: { row: Row; rank: number; compact: boolean }) {
  const style = GRADE_STYLE[row.score.grade];

  return (
    <div
      className={`rounded-xl border border-white/10 bg-white/[0.03] ${compact ? 'p-3' : 'p-4'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <div
            className={`flex ${compact ? 'h-8 w-8 text-sm' : 'h-11 w-11 text-lg'} items-center justify-center rounded-full bg-white/[0.06] font-semibold text-white ring-2 ${style.ring}`}
          >
            {row.playerName.slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div
              className={`truncate font-semibold text-white ${compact ? 'text-sm' : ''}`}
            >
              {row.playerName}
            </div>
            <div className="mt-0.5 text-[11px] text-gray-500">
              第 {rank} 名 · {row.games} 场
            </div>
          </div>
        </div>
        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-bold ${style.chip}`}>
          {row.score.grade}
        </span>
      </div>

      <div className={`tnum flex items-end gap-2 ${compact ? 'mt-2' : 'mt-4'}`}>
        <span className={`font-bold ${style.text} ${compact ? 'text-2xl' : 'text-3xl'}`}>
          {row.score.total.toFixed(1)}
        </span>
        <span className="pb-1 text-[11px] text-gray-500">评分</span>
      </div>

      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-amber-300"
          style={{ width: `${Math.min(row.score.total, 100)}%` }}
        />
      </div>

      <dl
        className={`tnum mt-3 grid grid-cols-2 gap-x-3 ${compact ? 'gap-y-1.5 text-[11px]' : 'gap-y-2 text-xs'}`}
      >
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
          <dt className="text-gray-500">CS/分</dt>
          <dd className="mt-0.5 font-medium text-white">{row.avgCsPerMin.toFixed(1)}</dd>
        </div>
        {!compact && (
          <>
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
          </>
        )}
      </dl>
    </div>
  );
}

function RankTable({ rows, compact }: { rows: Row[]; compact: boolean }) {
  const [sortKey, setSortKey] = useState<SortKey>('score');

  const sorted = useMemo(() => {
    const list = [...rows];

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
  }, [rows, sortKey]);

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xs font-semibold text-gray-400">排行榜</h3>
        <div className="flex gap-1">
          {(Object.keys(SORT_LABEL) as SortKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setSortKey(key)}
              className={`rounded-md px-2 py-0.5 text-[11px] transition-colors ${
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
        <table className={`w-full border-collapse ${compact ? 'text-xs' : 'text-sm'}`}>
          <thead>
            <tr className="text-left text-[11px] text-gray-500">
              <th className="py-1.5 pl-1">#</th>
              <th className="py-1.5">选手</th>
              <th className="py-1.5">评分</th>
              <th className="py-1.5">场次</th>
              <th className="py-1.5">胜负</th>
              <th className="py-1.5">胜率</th>
              <th className="py-1.5">KDA</th>
              <th className="py-1.5 pr-1">CS/分</th>
            </tr>
          </thead>
          <tbody className="tnum">
            {sorted.map((row, index) => (
              <tr key={row.playerName} className="border-t border-white/[0.07]">
                <td className="py-1.5 pl-1 text-gray-600">{index + 1}</td>
                <td className="py-1.5 font-medium text-white">{row.playerName}</td>
                <td className={`py-1.5 font-semibold ${GRADE_STYLE[row.score.grade].text}`}>
                  {row.score.total.toFixed(1)}
                  <span className="ml-1 text-[10px] text-gray-500">{row.score.grade}</span>
                </td>
                <td className="py-1.5 text-gray-300">{row.games}</td>
                <td className="py-1.5 text-gray-400">
                  <span className="text-emerald-300">{row.wins}</span>
                  {' / '}
                  <span className="text-rose-300">{row.losses}</span>
                </td>
                <td className="py-1.5 text-cyan-300">{percent(row.winRate)}</td>
                <td className="py-1.5 text-gray-300">{row.avgKda.toFixed(2)}</td>
                <td className="py-1.5 pr-1 text-gray-400">{row.avgCsPerMin.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RecentMatches({ matches, compact }: { matches: MatchSummary[]; compact: boolean }) {
  return (
    <ul className={`tnum divide-y divide-white/[0.07] ${compact ? 'text-xs' : 'text-sm'}`}>
      {matches.map((match) => (
        <li
          key={match.id}
          className="flex flex-wrap items-center justify-between gap-2 py-2"
        >
          <span className="text-gray-300">
            {new Date(match.played_at).toLocaleString('zh-CN', {
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
          <span className="text-gray-500">
            {match.mode || '自定义'} · {duration(match.duration_sec)} · {match.player_count} 人
            {match.patch ? ` · ${match.patch}` : ''}
          </span>
        </li>
      ))}
    </ul>
  );
}

export interface StatsBoardProps {
  /** page = /stats 独立页；panel = 主页折叠面板 */
  variant?: 'page' | 'panel';
}

export default function StatsBoard({ variant = 'page' }: StatsBoardProps) {
  const compact = variant === 'panel';
  const [players, setPlayers] = useState<PlayerStat[]>([]);
  const [matches, setMatches] = useState<MatchSummary[]>([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('players');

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
          fetchRecentMatches(10),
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

  const rows = useMemo(() => players.map(withScore), [players]);

  const summary = useMemo(() => {
    if (rows.length === 0) return null;

    const bestWin = [...rows].sort((a, b) => b.winRate - a.winRate)[0];
    const bestScore = [...rows].sort((a, b) => b.score.total - a.score.total)[0];

    return { bestWin, bestScore };
  }, [rows]);

  if (!statsApiConfigured) {
    return (
      <p className="text-xs text-gray-500">
        战绩后端还没配置（构建时需设置 NEXT_PUBLIC_STATS_API_BASE），详见
        docs/CLOUDFLARE-SETUP.md
      </p>
    );
  }

  if (loading) {
    return <p className="text-xs text-gray-500">正在读取战绩…</p>;
  }

  if (error) {
    return <p className="text-xs text-rose-300">加载失败：{error}</p>;
  }

  if (totalMatches === 0) {
    return (
      <p className="text-xs text-gray-500">
        还没有战绩数据。用 tools/lol-uploader 上传一局后就会出现在这里。
      </p>
    );
  }

  return (
    <div>
      {!compact && summary && (
        <p className="mb-3 text-xs text-gray-400">
          共 {totalMatches} 局 · {rows.length} 位选手 · 最高胜率{' '}
          <span className="text-cyan-300">
            {summary.bestWin.playerName} {percent(summary.bestWin.winRate)}
          </span>{' '}
          · 最高评分 <span className="text-amber-300">{summary.bestScore.playerName}</span>
        </p>
      )}

      <div className="mb-3 inline-flex gap-1 rounded-lg bg-black/30 p-1">
        <button
          onClick={() => setTab('players')}
          className={`rounded-md px-3 py-1 text-xs transition-colors ${
            tab === 'players' ? 'bg-cyan-400/20 text-cyan-200' : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          选手看板（{rows.length}）
        </button>
        <button
          onClick={() => setTab('matches')}
          className={`rounded-md px-3 py-1 text-xs transition-colors ${
            tab === 'matches'
              ? 'bg-cyan-400/20 text-cyan-200'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          战绩看板（{totalMatches}）
        </button>
      </div>

      {tab === 'players' ? (
        <div className="space-y-3">
          <div
            className={`grid gap-2 ${compact ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-3'}`}
          >
            {rows.map((row, index) => (
              <PlayerCard key={row.playerName} row={row} rank={index + 1} compact={compact} />
            ))}
          </div>

          <RankTable rows={rows} compact={compact} />
        </div>
      ) : (
        <div className="space-y-3">
          <RecentMatches matches={matches} compact={compact} />
          <p className="text-[11px] leading-relaxed text-gray-500">
            评分算法：胜率 35 + KDA 25 + 补刀（CS/分）15 + 对英雄伤害 15 + 视野 10；
            各项有满分线（KDA 5、CS 8/分、伤害 2.5 万、视野 40），超过按满分算。
            等级：S ≥ 75、A ≥ 65、B ≥ 55、C ≥ 45。
          </p>
        </div>
      )}
    </div>
  );
}
