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
import MatchDetailModal from '@/components/stats/MatchDetailModal';

type Row = PlayerStat & { score: ScoreBreakdown };
type SortKey = 'score' | 'winRate' | 'kda' | 'cs';
type Tab = 'players' | 'matches';

/** 海克斯风配色（取自英雄联盟官方视觉） */
const GRADE_COLOR: Record<Grade, string> = {
  S: '#C89B3C',
  A: '#0AC8B9',
  B: '#A09B8C',
  C: '#8C8778',
  D: '#E84057',
};

const RANK_COLOR = ['#C89B3C', '#A09B8C', '#CD6D37'];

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

function StatCell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="hex-label">{label}</div>
      <div className="hex-tech mt-0.5 text-sm" style={{ color: 'var(--hex-text)' }}>
        {value}
      </div>
    </div>
  );
}

function PlayerCard({ row, rank }: { row: Row; rank: number }) {
  const gradeColor = GRADE_COLOR[row.score.grade];
  const rankColor = RANK_COLOR[rank - 1] ?? 'var(--hex-muted)';

  return (
    <div className="hex-card p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="hex-tech shrink-0 text-lg font-semibold leading-none"
            style={{ color: rankColor }}
          >
            {String(rank).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <div
              className="truncate text-sm font-semibold"
              style={{ color: 'var(--hex-gold-bright)' }}
            >
              {row.playerName}
            </div>
            <div className="hex-label mt-0.5">{row.games} 场</div>
          </div>
        </div>

        <span
          className="hex-tech shrink-0 border px-1.5 py-0.5 text-[11px] font-bold leading-none"
          style={{ color: gradeColor, borderColor: `${gradeColor}66` }}
        >
          {row.score.grade}
        </span>
      </div>

      <div className="mt-3 flex items-end justify-between gap-2">
        <div>
          <div className="hex-label">评分</div>
          <div
            className="hex-tech text-3xl font-bold leading-none"
            style={{ color: 'var(--hex-gold-bright)' }}
          >
            {row.score.total.toFixed(1)}
          </div>
        </div>
        <div className="text-right">
          <div className="hex-label">胜率</div>
          <div
            className="hex-tech text-xl font-semibold leading-none"
            style={{ color: 'var(--hex-teal)' }}
          >
            {percent(row.winRate)}
          </div>
        </div>
      </div>

      <div className="hex-bar mt-2">
        <span style={{ width: `${Math.min(row.score.total, 100)}%` }} />
      </div>

      <div
        className="mt-3 grid grid-cols-3 gap-2 border-t pt-2"
        style={{ borderColor: 'rgba(200,155,60,.12)' }}
      >
        <StatCell label="KDA" value={row.avgKda.toFixed(2)} />
        <StatCell label="CS/分" value={row.avgCsPerMin.toFixed(1)} />
        <StatCell
          label="伤害"
          value={`${Math.round(row.avgDamage / 1000)}k`}
        />
      </div>
    </div>
  );
}

const CARD_PAGE_SIZE = 12;
const RANK_PAGE_SIZE = 20;

/** 通用分页条（不足一页时自动隐藏） */
function Pager({
  page,
  totalPages,
  onChange,
  label,
}: {
  page: number;
  totalPages: number;
  onChange: (next: number) => void;
  label: string;
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="hex-tech text-[11px]" style={{ color: 'var(--hex-text-dim)' }}>
        {label}
      </span>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onChange(Math.max(0, page - 1))}
          disabled={page === 0}
          className="hex-tech border px-2 py-1 text-[11px] transition-colors disabled:cursor-not-allowed disabled:opacity-35"
          style={{ borderColor: 'rgba(200,155,60,.3)', color: 'var(--hex-gold)' }}
        >
          ‹ 上一页
        </button>
        <span className="hex-tech px-2 text-[11px]" style={{ color: 'var(--hex-text)' }}>
          {page + 1} / {totalPages}
        </span>
        <button
          onClick={() => onChange(Math.min(totalPages - 1, page + 1))}
          disabled={page >= totalPages - 1}
          className="hex-tech border px-2 py-1 text-[11px] transition-colors disabled:cursor-not-allowed disabled:opacity-35"
          style={{ borderColor: 'rgba(200,155,60,.3)', color: 'var(--hex-gold)' }}
        >
          下一页 ›
        </button>
      </div>
    </div>
  );
}

function RankTable({ rows }: { rows: Row[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('score');
  const [page, setPage] = useState(0);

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

  // 换排序方式时回到第一页，避免停在越界页
  useEffect(() => {
    setPage(0);
  }, [sortKey]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / RANK_PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const current = sorted.slice(safePage * RANK_PAGE_SIZE, (safePage + 1) * RANK_PAGE_SIZE);

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="hex-label">排行榜</h3>
        <div className="flex gap-1">
          {(Object.keys(SORT_LABEL) as SortKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setSortKey(key)}
              className={`hex-tech border px-2 py-0.5 text-[11px] transition-colors ${
                sortKey === key ? 'hex-tab-active' : ''
              }`}
              style={{
                borderColor: sortKey === key ? undefined : 'transparent',
                color: sortKey === key ? undefined : 'var(--hex-muted)',
              }}
            >
              按{SORT_LABEL[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr
              className="hex-label border-b text-left"
              style={{ borderColor: 'rgba(200,155,60,.28)' }}
            >
              <th className="py-1.5 pl-1 font-normal">#</th>
              <th className="py-1.5 font-normal">选手</th>
              <th className="py-1.5 font-normal">评分</th>
              <th className="py-1.5 font-normal">场次</th>
              <th className="py-1.5 font-normal">胜负</th>
              <th className="py-1.5 font-normal">胜率</th>
              <th className="py-1.5 font-normal">KDA</th>
              <th className="py-1.5 pr-1 font-normal">CS/分</th>
            </tr>
          </thead>
          <tbody className="hex-tech">
            {current.map((row, index) => (
              <tr
                key={row.playerName}
                className="border-b transition-colors hover:bg-[rgba(200,155,60,.05)]"
                style={{ borderColor: 'rgba(200,155,60,.1)' }}
              >
                <td
                  className="py-2 pl-1"
                  style={{
                    color:
                      RANK_COLOR[safePage * RANK_PAGE_SIZE + index] ?? 'var(--hex-muted)',
                  }}
                >
                  {safePage * RANK_PAGE_SIZE + index + 1}
                </td>
                <td className="py-1.5" style={{ color: 'var(--hex-gold-bright)' }}>
                  {row.playerName}
                </td>
                <td
                  className="py-1.5 font-semibold"
                  style={{ color: GRADE_COLOR[row.score.grade] }}
                >
                  {row.score.total.toFixed(1)}
                  <span className="ml-1 text-[10px]" style={{ color: 'var(--hex-muted)' }}>
                    {row.score.grade}
                  </span>
                </td>
                <td className="py-1.5" style={{ color: 'var(--hex-text)' }}>
                  {row.games}
                </td>
                <td className="py-1.5">
                  <span style={{ color: 'var(--hex-teal)' }}>{row.wins}</span>
                  <span style={{ color: 'var(--hex-muted)' }}> / </span>
                  <span style={{ color: 'var(--hex-crimson)' }}>{row.losses}</span>
                </td>
                <td className="py-1.5" style={{ color: 'var(--hex-teal)' }}>
                  {percent(row.winRate)}
                </td>
                <td className="py-1.5" style={{ color: 'var(--hex-text)' }}>
                  {row.avgKda.toFixed(2)}
                </td>
                <td className="py-1.5 pr-1" style={{ color: 'var(--hex-text)' }}>
                  {row.avgCsPerMin.toFixed(1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-2">
        <Pager
          page={safePage}
          totalPages={totalPages}
          onChange={setPage}
          label={`第 ${safePage * RANK_PAGE_SIZE + 1}–${Math.min(
            (safePage + 1) * RANK_PAGE_SIZE,
            sorted.length
          )} 名 / 共 ${sorted.length} 人`}
        />
      </div>
    </div>
  );
}

function RecentMatches({
  matches,
  onSelect,
}: {
  matches: MatchSummary[];
  onSelect: (id: string) => void;
}) {
  return (
    <ul>
      {matches.map((match) => (
        <li
          key={match.id}
          onClick={() => onSelect(match.id)}
          className="flex cursor-pointer flex-wrap items-center justify-between gap-2 border-b py-2 transition-colors hover:bg-[rgba(200,155,60,.06)]"
          style={{ borderColor: 'rgba(200,155,60,.1)' }}
        >
          <span className="hex-tech text-xs" style={{ color: 'var(--hex-text)' }}>
            {new Date(match.played_at).toLocaleString('zh-CN', {
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
          <span className="hex-tech text-[11px]" style={{ color: 'var(--hex-text-dim)' }}>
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

const PAGE_SIZE = 20;

export default function StatsBoard({ variant = 'page' }: StatsBoardProps) {
  const compact = variant === 'panel';
  const [players, setPlayers] = useState<PlayerStat[]>([]);
  const [matches, setMatches] = useState<MatchSummary[]>([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [matchTotal, setMatchTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [matchLoading, setMatchLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('players');
  const [detailId, setDetailId] = useState<string | null>(null);
  const [cardPage, setCardPage] = useState(0);

  // 选手聚合：只需拉一次
  useEffect(() => {
    if (!statsApiConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const stats = await fetchPlayerStats();

        if (cancelled) return;

        setPlayers(stats.players);
        setTotalMatches(stats.totalMatches);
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

  // 对局列表：跟随页码翻页（战绩多了也不怕）
  useEffect(() => {
    if (!statsApiConfigured) return;

    let cancelled = false;
    setMatchLoading(true);

    fetchRecentMatches(PAGE_SIZE, page * PAGE_SIZE)
      .then((result) => {
        if (cancelled) return;
        setMatches(result.matches);
        setMatchTotal(result.total);
      })
      .catch(() => {
        if (!cancelled) setMatches([]);
      })
      .finally(() => {
        if (!cancelled) setMatchLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page]);

  // 按评分降序，卡片与排行榜的"名次"含义保持一致
  const rows = useMemo(
    () => players.map(withScore).sort((a, b) => b.score.total - a.score.total),
    [players]
  );
  const totalPages = Math.max(1, Math.ceil(matchTotal / PAGE_SIZE));

  const cardTotalPages = Math.max(1, Math.ceil(rows.length / CARD_PAGE_SIZE));
  const safeCardPage = Math.min(cardPage, cardTotalPages - 1);
  const visibleCards = rows.slice(
    safeCardPage * CARD_PAGE_SIZE,
    (safeCardPage + 1) * CARD_PAGE_SIZE
  );

  if (!statsApiConfigured) {
    return (
      <p className="hex-tech text-xs" style={{ color: 'var(--hex-text-dim)' }}>
        战绩后端还没配置（构建时需设置 NEXT_PUBLIC_STATS_API_BASE）
      </p>
    );
  }

  if (loading) {
    return (
      <p className="hex-tech text-xs" style={{ color: 'var(--hex-text-dim)' }}>
        正在读取战绩…
      </p>
    );
  }

  if (error) {
    return (
      <p className="hex-tech text-xs" style={{ color: 'var(--hex-crimson)' }}>
        加载失败：{error}
      </p>
    );
  }

  if (totalMatches === 0) {
    return (
      <p className="hex-tech text-xs" style={{ color: 'var(--hex-text-dim)' }}>
        还没有战绩数据。用本地工具上传一局后就会出现在这里。
      </p>
    );
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1">
          <button
            onClick={() => setTab('players')}
            className={`hex-tab hex-tech border ${tab === 'players' ? 'hex-tab-active' : ''}`}
            style={{ borderColor: tab === 'players' ? undefined : 'rgba(200,155,60,.18)' }}
          >
            选手看板 <span style={{ color: 'var(--hex-muted)' }}>{rows.length}</span>
          </button>
          <button
            onClick={() => setTab('matches')}
            className={`hex-tab hex-tech border ${tab === 'matches' ? 'hex-tab-active' : ''}`}
            style={{ borderColor: tab === 'matches' ? undefined : 'rgba(200,155,60,.18)' }}
          >
             战绩看板 <span style={{ color: 'var(--hex-muted)' }}>{matchTotal}</span>
            </button>
          </div>

          <div className="hex-tech text-[11px]" style={{ color: 'var(--hex-text-dim)' }}>
            共 {totalMatches} 局 · {rows.length} 位选手
          </div>
        </div>

        <div className="hex-divider mb-3" />

        {tab === 'players' ? (
          <div className="space-y-3">
            <div className={`grid gap-2.5 ${compact ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'}`}>
              {visibleCards.map((row, index) => (
                <PlayerCard
                  key={row.playerName}
                  row={row}
                  rank={safeCardPage * CARD_PAGE_SIZE + index + 1}
                />
              ))}
            </div>

            <Pager
              page={safeCardPage}
              totalPages={cardTotalPages}
              onChange={setCardPage}
              label={`第 ${safeCardPage * CARD_PAGE_SIZE + 1}–${Math.min(
                (safeCardPage + 1) * CARD_PAGE_SIZE,
                rows.length
              )} 位 / 共 ${rows.length} 人`}
            />

            <RankTable rows={rows} />
          </div>
        ) : (
          <div className="space-y-3">
            {matchLoading && matches.length === 0 ? (
              <p className="hex-tech text-xs" style={{ color: 'var(--hex-text-dim)' }}>
                正在读取对局…
              </p>
            ) : (
              <RecentMatches matches={matches} onSelect={setDetailId} />
            )}

            {matchTotal > PAGE_SIZE && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="hex-tech text-[11px]" style={{ color: 'var(--hex-text-dim)' }}>
                  {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, matchTotal)} / 共 {matchTotal} 局
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPage((value) => Math.max(0, value - 1))}
                    disabled={page === 0}
                    className="hex-tech border px-2 py-1 text-[11px] transition-colors disabled:cursor-not-allowed disabled:opacity-35"
                    style={{ borderColor: 'rgba(200,155,60,.3)', color: 'var(--hex-gold)' }}
                  >
                    ‹ 上一页
                  </button>
                  <span className="hex-tech px-2 text-[11px]" style={{ color: 'var(--hex-text)' }}>
                    {page + 1} / {totalPages}
                  </span>
                  <button
                    onClick={() => setPage((value) => Math.min(totalPages - 1, value + 1))}
                    disabled={page >= totalPages - 1}
                    className="hex-tech border px-2 py-1 text-[11px] transition-colors disabled:cursor-not-allowed disabled:opacity-35"
                    style={{ borderColor: 'rgba(200,155,60,.3)', color: 'var(--hex-gold)' }}
                  >
                    下一页 ›
                  </button>
                </div>
              </div>
            )}

            <p className="hex-tech text-[11px] leading-relaxed" style={{ color: 'var(--hex-muted)' }}>
              评分 = 胜率 35 + KDA 25 + 补刀 15 + 伤害 15 + 视野 10；各项有满分线
              （KDA 5、CS 8/分、伤害 2.5 万、视野 40），超过按满分算。
              等级：S ≥ 75、A ≥ 65、B ≥ 55、C ≥ 45。
            </p>
          </div>
        )}

      {detailId && (
        <MatchDetailModal matchId={detailId} onClose={() => setDetailId(null)} />
      )}
    </div>
  );
}
