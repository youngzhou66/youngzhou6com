'use client';

import type { SortMode } from '@/lib/grouping/types';
import { ChevronDownIcon, UsersIcon, XIcon } from '@/components/ui/Icons';

interface HaidouSettingsProps {
  selected: string[];
  pairConstraintCount: number;
  sortMode: SortMode;
  threshold: number;
  showConstraints: boolean;
  onRemoveSelected: (name: string) => void;
  onToggleConstraints: () => void;
  onSortModeChange: (mode: SortMode) => void;
  onThresholdChange: (threshold: number) => void;
  onGenerate: () => void;
}

export default function HaidouSettings({
  selected,
  pairConstraintCount,
  sortMode,
  threshold,
  showConstraints,
  onRemoveSelected,
  onToggleConstraints,
  onSortModeChange,
  onThresholdChange,
  onGenerate,
}: HaidouSettingsProps) {
  const selectedCount = selected.length;
  const ready = selectedCount === 10;
  const over = selectedCount > 10;

  return (
    <aside className="glass space-y-4 p-4 sm:p-5 lg:sticky lg:top-20">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="esports-kicker">HAIDOU LOBBY</div>
            <h2 className="font-display mt-0.5 text-lg text-[#f5f0e6]">
              海斗开黑大厅
            </h2>
          </div>
          <span
            role="status"
            className={`tnum rounded-md border px-2.5 py-0.5 text-xs font-bold ${
              over
                ? 'border-rose-400/50 bg-rose-400/15 text-rose-200'
                : ready
                ? 'border-[#c89b3c]/60 bg-[#c89b3c]/20 text-[#f3e4bc]'
                : 'border-slate-400/20 bg-[#080b12] text-slate-300'
            }`}
          >
            {selectedCount} / 10
          </span>
        </div>

        <div className="mt-2.5 flex items-center gap-1" aria-hidden="true">
          {Array.from({ length: 10 }, (_, idx) => (
            <span
              key={idx}
              className={`h-1.5 flex-1 rounded-sm transition-colors ${
                idx === 4 ? 'mr-1.5' : ''
              } ${
                idx < selectedCount
                  ? over
                    ? 'bg-rose-400'
                    : idx < 5
                    ? 'bg-[#3b82f6]'
                    : 'bg-[#ef4444]'
                  : 'bg-white/10'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 10 人槽位 */}
      <div className="grid grid-cols-2 gap-1.5">
        {Array.from({ length: 10 }, (_, idx) => {
          const name = selected[idx];
          if (!name) {
            return (
              <div
                key={idx}
                className="glass-inset tnum flex h-8 items-center px-2.5 text-[11px] text-slate-600"
              >
                <span className="mr-1.5 w-4 text-slate-600">{idx + 1}.</span>
                等待入场
              </div>
            );
          }

          return (
            <div
              key={name}
              className="flex h-8 items-center justify-between gap-1 rounded-md border border-[#c89b3c]/25 bg-[#121826] px-2 text-xs text-slate-100"
            >
              <span className="flex min-w-0 items-center gap-1">
                <span className="tnum w-4 shrink-0 text-[10px] text-[#c89b3c]">
                  {idx + 1}.
                </span>
                <span className="truncate font-medium" title={name}>
                  {name}
                </span>
              </span>
              <button
                onClick={() => onRemoveSelected(name)}
                aria-label={`移出 ${name}`}
                className="text-slate-500 hover:text-rose-300"
              >
                <XIcon size={11} />
              </button>
            </div>
          );
        })}
      </div>

      {over && (
        <p className="rounded-lg border border-rose-400/35 bg-rose-400/10 px-3 py-1.5 text-xs text-rose-200">
          当前多选了 {selectedCount - 10} 人，请取消至 10 人再分组
        </p>
      )}

      {/* 海斗规则设置 */}
      <div className="space-y-3 border-t border-slate-400/15 pt-3.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium text-slate-300">分组模式</span>
          <div className="glass-inset flex gap-1 rounded-lg p-0.5">
            <button
              onClick={() => onSortModeChange('balanced')}
              className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                sortMode === 'balanced'
                  ? 'bg-[#c89b3c]/20 font-semibold text-[#f3e4bc] ring-1 ring-inset ring-[#c89b3c]/45'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              智能平衡
            </button>
            <button
              onClick={() => onSortModeChange('random')}
              className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                sortMode === 'random'
                  ? 'bg-[#c89b3c]/20 font-semibold text-[#f3e4bc] ring-1 ring-inset ring-[#c89b3c]/45'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              真随机
            </button>
          </div>
        </div>

        {sortMode === 'balanced' && (
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-slate-400">总分差阈值</span>
              <span className="tnum font-semibold text-[#e6c678]">
                {(threshold * 100).toFixed(0)}%
              </span>
            </div>
            <input
              aria-label="海斗总分差阈值"
              type="range"
              min="5"
              max="60"
              step="5"
              value={threshold * 100}
              onChange={(event) =>
                onThresholdChange(Number(event.target.value) / 100)
              }
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-[#c89b3c]"
            />
          </div>
        )}

        <button
          onClick={onToggleConstraints}
          disabled={selectedCount < 2}
          className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
            showConstraints || pairConstraintCount > 0
              ? 'border-[#c89b3c]/35 bg-[#c89b3c]/10 text-[#f3e4bc]'
              : 'border-slate-400/15 bg-[#121826] text-slate-300 hover:border-[#c89b3c]/35'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <UsersIcon size={13} className="text-[#c89b3c]" />
            <span>同队约束（{pairConstraintCount} 条）</span>
          </span>
          <ChevronDownIcon
            size={14}
            className={`transition-transform ${showConstraints ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      <button
        onClick={onGenerate}
        disabled={!ready}
        className="btn-gold tnum w-full rounded-xl py-3 text-sm tracking-wide"
      >
        {ready
          ? '开始海斗分组'
          : selectedCount < 10
          ? `还需选择 ${10 - selectedCount} 人`
          : `请取消 ${selectedCount - 10} 人`}
      </button>

      <p className="border-t border-slate-400/10 pt-2.5 text-center text-[11px] text-slate-500">
        无位置 · 不抽英雄 · 精确枚举全部 126 种 5v5 切分
      </p>
    </aside>
  );
}
