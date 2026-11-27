'use client';

import { useEffect, useState } from 'react';
import type { Position } from '@/data/players';
import {
  diceApiConfigured,
  fetchGroupSessions,
  type DiceEntry,
  type DiceSession,
} from '@/lib/grouping/remote';

const PAGE_SIZE = 20;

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

function TeamCell({ list, color }: { list: DiceEntry[]; color: string }) {
  return (
    <div className="flex flex-wrap gap-x-2 gap-y-0.5">
      {list.map((entry) => (
        <span
          key={`${entry.name}-${entry.position}`}
          className="whitespace-nowrap text-[11px] text-gray-400"
        >
          {entry.name}
          <span
            className="ml-0.5 rounded-sm px-1 text-[10px]"
            style={{
              color: POSITION_COLOR[entry.position],
              background: `${POSITION_COLOR[entry.position]}1f`,
            }}
          >
            {POSITION_LABEL[entry.position]}
          </span>
        </span>
      ))}
      <span className="sr-only">{color}</span>
    </div>
  );
}

export default function GroupDiceBoard() {
  const [page, setPage] = useState(0);
  const [sessions, setSessions] = useState<DiceSession[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!diceApiConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    fetchGroupSessions(PAGE_SIZE, page * PAGE_SIZE)
      .then((result) => {
        if (cancelled) return;
        setSessions(result.sessions);
        setTotal(result.total);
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
  }, [page]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);

  if (!diceApiConfigured) {
    return null;
  }

  return (
    <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-lg text-white">🎲 摇骰子记录</h2>
          <p className="mt-1 text-[11px] text-gray-500">
            每次分组的位置结果都会记一笔，所有人看到的是同一份（纯随机时每个位置应约 20%）
          </p>
        </div>

        {total > PAGE_SIZE && (
          <div className="flex items-center gap-1 text-[11px]">
            <button
              onClick={() => setPage(Math.max(0, safePage - 1))}
              disabled={safePage === 0}
              className="rounded border border-white/15 px-2 py-1 text-gray-300 transition-colors disabled:cursor-not-allowed disabled:opacity-35 hover:border-white/30"
            >
              ‹ 上一页
            </button>
            <span className="px-2 text-gray-400">
              {safePage + 1} / {totalPages}
            </span>
            <button
              onClick={() => setPage(Math.min(totalPages - 1, safePage + 1))}
              disabled={safePage >= totalPages - 1}
              className="rounded border border-white/15 px-2 py-1 text-gray-300 transition-colors disabled:cursor-not-allowed disabled:opacity-35 hover:border-white/30"
            >
              下一页 ›
            </button>
          </div>
        )}
      </div>

      {loading && sessions.length === 0 ? (
        <p className="py-6 text-center text-xs text-gray-500">正在读取记录…</p>
      ) : error ? (
        <p className="py-6 text-center text-xs text-rose-300">{error}</p>
      ) : total === 0 ? (
        <p className="py-6 text-center text-xs text-gray-500">
          还没有记录。完成一次分组后就会出现在这里。
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/10 text-left text-[11px] text-gray-500">
                <th className="py-1.5 pl-1 font-normal">时间</th>
                <th className="py-1.5 font-normal">模式</th>
                <th className="py-1.5 font-normal">分差</th>
                <th className="py-1.5 font-normal">蓝队（位置）</th>
                <th className="py-1.5 pr-1 font-normal">红队（位置）</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session) => (
                <tr
                  key={session.id}
                  className="border-b border-white/5 align-top transition-colors hover:bg-white/[0.03]"
                >
                  <td className="whitespace-nowrap py-2 pl-1 text-gray-400">
                    {formatTime(session.createdAt)}
                  </td>
                  <td className="whitespace-nowrap py-2">
                    <span
                      className={`rounded border px-1.5 py-0.5 text-[10px] ${
                        session.mode === 'balanced'
                          ? 'border-cyan-400/40 text-cyan-300'
                          : 'border-violet-400/40 text-violet-300'
                      }`}
                    >
                      {session.mode === 'balanced' ? '平衡' : '随机'}
                    </span>
                  </td>
                  <td className="whitespace-nowrap py-2 text-gray-400">
                    {session.diff.toFixed(1)}
                  </td>
                  <td className="py-2">
                    <TeamCell list={session.blue} color="#00BFFF" />
                  </td>
                  <td className="py-2 pr-1">
                    <TeamCell list={session.red} color="#E84057" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {total > 0 && (
        <div className="mt-2 flex items-center justify-between text-[11px] text-gray-500">
          <span>
            第 {safePage * PAGE_SIZE + 1}–{Math.min((safePage + 1) * PAGE_SIZE, total)} 条 /
            共 {total} 次分组
          </span>
          {total > PAGE_SIZE && (
            <span>
              {safePage + 1} / {totalPages} 页
            </span>
          )}
        </div>
      )}
    </section>
  );
}
