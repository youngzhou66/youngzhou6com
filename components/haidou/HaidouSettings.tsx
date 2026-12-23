'use client';

import type { SortMode } from '@/lib/grouping/types';
import { ScaleIcon, SlidersIcon } from '@/components/ui/Icons';

interface HaidouSettingsProps {
  selectedCount: number;
  sortMode: SortMode;
  threshold: number;
  onSortModeChange: (mode: SortMode) => void;
  onThresholdChange: (threshold: number) => void;
  onGenerate: () => void;
}

export default function HaidouSettings({
  selectedCount,
  sortMode,
  threshold,
  onSortModeChange,
  onThresholdChange,
  onGenerate,
}: HaidouSettingsProps) {
  const ready = selectedCount === 10;

  return (
    <div className="mt-6 border-t border-slate-400/15 pt-5">
      <div className="mb-4 flex flex-wrap items-baseline gap-3">
        <h3 className="font-display text-lg text-slate-100">海斗分组设置</h3>
        <span className="text-xs text-slate-400">
          无位置、不抽英雄 · 精确枚举全部 126 种 5v5 切分
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-400/15 bg-[#161f2e] p-4">
          <div className="mb-3 flex items-center gap-1.5 text-sm font-medium text-slate-200">
            <SlidersIcon size={15} className="text-teal-300" />
            分组模式
          </div>
          <div className="glass-inset flex rounded-lg p-1">
            <button
              onClick={() => onSortModeChange('balanced')}
              className={`flex-1 rounded-md px-3 py-2 text-sm transition-colors ${
                sortMode === 'balanced'
                  ? 'bg-teal-400/20 font-semibold text-teal-200 ring-1 ring-inset ring-teal-400/35'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              智能平衡
            </button>
            <button
              onClick={() => onSortModeChange('random')}
              className={`flex-1 rounded-md px-3 py-2 text-sm transition-colors ${
                sortMode === 'random'
                  ? 'bg-teal-400/20 font-semibold text-teal-200 ring-1 ring-inset ring-teal-400/35'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              真随机
            </button>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
            智能平衡按海斗专属 ELO 均衡两队总分；真随机在满足约束的组合里等概率挑选
          </p>
        </div>

        <div className="rounded-xl border border-slate-400/15 bg-[#161f2e] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-sm font-medium text-slate-200">
              <ScaleIcon size={15} className="text-teal-300" />
              总分差阈值
            </span>
            {sortMode === 'balanced' && (
              <span className="tnum text-sm font-bold text-teal-300">
                {(threshold * 100).toFixed(0)}%
              </span>
            )}
          </div>
          {sortMode === 'balanced' ? (
            <>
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
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700/70 accent-[#35d0b3]"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
                <span>严格 5%</span>
                <span>宽松 60%</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                从 126 种切分里随机挑满足阈值的组合；若无达标则取分差最小的一组
              </p>
            </>
          ) : (
            <p className="text-xs leading-relaxed text-slate-400">
              真随机模式不按海斗 ELO 均衡，无需设置阈值
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          onClick={onGenerate}
          disabled={!ready}
          className={`tnum rounded-xl px-10 py-3 text-sm font-bold tracking-wide transition-all ${
            ready
              ? 'bg-[#35d0b3] text-[#05201c] shadow-[0_14px_30px_-14px_rgba(53,208,179,0.9)] hover:bg-[#5eead4]'
              : 'cursor-not-allowed border border-slate-500/20 bg-slate-800/60 text-slate-400'
          }`}
        >
          开始海斗分组
          {selectedCount < 10 && `（还需 ${10 - selectedCount} 人）`}
          {selectedCount > 10 && `（请取消 ${selectedCount - 10} 人）`}
        </button>
      </div>
    </div>
  );
}
