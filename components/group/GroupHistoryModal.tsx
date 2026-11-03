'use client';

import { useMemo, useState } from 'react';
import { TIER_INFO, type Position } from '@/data/players';
import {
  buildPositionStats,
  clearGroupHistory,
  type GroupHistoryEntry,
} from '@/lib/grouping/history';

const POSITIONS: { key: Position; label: string }[] = [
  { key: 'top', label: '上单' },
  { key: 'jungle', label: '打野' },
  { key: 'mid', label: '中单' },
  { key: 'adc', label: 'AD' },
  { key: 'support', label: '辅助' },
];

const POSITION_COLOR: Record<Position, string> = {
  top: '#CD6D37',
  jungle: '#0AC8B9',
  mid: '#9B7DCC',
  adc: '#E84057',
  support: '#00BFFF',
};

function formatTime(value: number): string {
  return new Date(value).toLocaleString('zh-CN', {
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

export default function GroupHistoryModal({
  open,
  history,
  onChange,
  onClose,
}: {
  open: boolean;
  history: GroupHistoryEntry[];
  onChange: (next: GroupHistoryEntry[]) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'records' | 'positions'>('records');
  const [expanded, setExpanded] = useState<number | null>(null);
  const [range, setRange] = useState<number>(20);

  const stats = useMemo(
    () => buildPositionStats(history, range),
    [history, range]
  );

  if (!open) return null;

  const maxCount = Math.max(
    1,
    ...stats.flatMap((stat) => POSITIONS.map((p) => stat.counts[p.key]))
  );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto p-4 backdrop-blur-md"
      style={{ background: 'rgba(2,8,15,.84)' }}
      onClick={onClose}
    >
      <div
        className="my-6 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0d1522]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3">
          <h3 className="font-display text-lg text-white">📜 分组历史</h3>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <button
                onClick={() => {
                  if (!window.confirm('清空全部历史记录？清空后无法恢复。')) return;
                  clearGroupHistory();
                  onChange([]);
                }}
                className="rounded-lg border border-white/10 px-2.5 py-1 text-xs text-gray-400 transition-colors hover:border-rose-400/40 hover:text-rose-300"
              >
                清空
              </button>
            )}
            <button
              onClick={onClose}
              className="px-2 text-base leading-none text-gray-400 transition-colors hover:text-white"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/8 px-4 py-2">
          <div className="flex gap-1">
            <button
              onClick={() => setTab('records')}
              className={`rounded-lg px-3 py-1 text-xs transition-colors ${
                tab === 'records'
                  ? 'bg-cyan-400/20 text-cyan-200'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              分组记录（{history.length}）
            </button>
            <button
              onClick={() => setTab('positions')}
              className={`rounded-lg px-3 py-1 text-xs transition-colors ${
                tab === 'positions'
                  ? 'bg-cyan-400/20 text-cyan-200'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              位置统计
            </button>
          </div>

          {tab === 'positions' && (
            <div className="flex items-center gap-1 text-[11px] text-gray-500">
              最近
              {[10, 20, 50].map((n) => (
                <button
                  key={n}
                  onClick={() => setRange(n)}
                  className={`rounded px-1.5 py-0.5 transition-colors ${
                    range === n
                      ? 'bg-cyan-400/20 text-cyan-200'
                      : 'hover:text-gray-300'
                  }`}
                >
                  {n}
                </button>
              ))}
              次
            </div>
          )}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          {history.length === 0 ? (
            <p className="py-10 text-center text-sm text-gray-500">
              还没有记录。完成一次分组后会自动记下来。
            </p>
          ) : tab === 'records' ? (
            <ul className="space-y-2">
              {history.map((entry) => {
                const isOpen = expanded === entry.id;

                return (
                  <li
                    key={entry.id}
                    className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
                  >
                    <button
                      onClick={() => setExpanded(isOpen ? null : entry.id)}
                      className="flex w-full flex-wrap items-center justify-between gap-2 px-3 py-2 text-left transition-colors hover:bg-white/[0.04]"
                    >
                      <span className="flex items-center gap-2 text-xs text-gray-300">
                        <span className="text-gray-500">{formatTime(entry.id)}</span>
                        <span
                          className={`rounded border px-1.5 py-0.5 text-[10px] ${
                            entry.mode === 'balanced'
                              ? 'border-cyan-400/40 text-cyan-300'
                              : 'border-violet-400/40 text-violet-300'
                          }`}
                        >
                          {entry.mode === 'balanced' ? '智能平衡' : '真随机'}
                        </span>
                        <span className="text-gray-500">
                          分差 {entry.diff.toFixed(1)}
                        </span>
                      </span>
                      <span className="text-[11px] text-gray-500">
                        {isOpen ? '收起 ▲' : '查看 10 人位置 ▼'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="grid gap-2 border-t border-white/8 p-3 sm:grid-cols-2">
                        {[
                          { list: entry.blue, label: '蓝队', color: '#00BFFF' },
                          { list: entry.red, label: '红队', color: '#E84057' },
                        ].map(({ list, label, color }) => (
                          <div key={label}>
                            <div
                              className="mb-1 text-[11px] font-semibold"
                              style={{ color }}
                            >
                              {label}
                            </div>
                            <ul className="space-y-0.5 text-[11px]">
                              {list.map((player) => (
                                <li
                                  key={`${player.name}-${player.position}`}
                                  className="flex items-center justify-between gap-2 text-gray-400"
                                >
                                  <span className="truncate">{player.name}</span>
                                  <span className="flex items-center gap-1.5 shrink-0">
                                    <span
                                      className="rounded-sm px-1 text-[10px]"
                                      style={{
                                        color: POSITION_COLOR[player.position],
                                        background: `${POSITION_COLOR[player.position]}1f`,
                                      }}
                                    >
                                      {
                                        POSITIONS.find(
                                          (p) => p.key === player.position
                                        )?.label
                                      }
                                    </span>
                                    <span className="text-gray-500">
                                      {TIER_INFO[player.tier].label}
                                    </span>
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <div>
              <p className="mb-3 text-[11px] text-gray-500">
                最近 {Math.min(range, history.length)} 次分组里，每个人被分到各位置的次数。
                纯随机时每个位置应约 20%。
              </p>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-left text-[11px] text-gray-500">
                      <th className="py-1.5 pl-1 font-normal">玩家</th>
                      <th className="py-1.5 font-normal">次数</th>
                      {POSITIONS.map((p) => (
                        <th key={p.key} className="py-1.5 font-normal">
                          {p.label}
                        </th>
                      ))}
                      <th className="py-1.5 pr-1 font-normal">最常打</th>
                    </tr>
                  </thead>
                  <tbody className="tnum">
                    {stats.map((stat) => {
                      const top = POSITIONS.reduce((best, p) =>
                        stat.counts[p.key] > stat.counts[best.key] ? p : best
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
                          {POSITIONS.map((p) => {
                            const count = stat.counts[p.key];
                            const ratio = count / maxCount;

                            return (
                              <td key={p.key} className="py-1.5 pr-2">
                                <div className="flex items-center gap-1">
                                  <span
                                    className="h-1.5 rounded-full"
                                    style={{
                                      width: `${Math.max(4, ratio * 40)}px`,
                                      background:
                                        count > 0
                                          ? POSITION_COLOR[p.key]
                                          : 'transparent',
                                    }}
                                  />
                                  <span
                                    className={
                                      count > 0 ? 'text-gray-300' : 'text-gray-600'
                                    }
                                  >
                                    {count}
                                  </span>
                                  <span className="text-[10px] text-gray-600">
                                    {percent(count, stat.total)}
                                  </span>
                                </div>
                              </td>
                            );
                          })}
                          <td
                            className="py-1.5 pr-1 text-[11px]"
                            style={{ color: POSITION_COLOR[top.key] }}
                          >
                            {top.label}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
