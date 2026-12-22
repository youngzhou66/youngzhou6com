'use client';

import { CHAMPIONS_DATA } from '@/data/champions';
import {
  CHAMPION_POOL_OPTIONS,
  opggSnapshotText,
} from '@/lib/champions/constants';
import type { ChampionPoolMode } from '@/lib/champions/types';
import type { SortMode } from '@/lib/grouping/types';
import {
  DiceIcon,
  EyeIcon,
  LayersIcon,
  ScaleIcon,
  SlidersIcon,
} from '@/components/ui/Icons';

interface GroupSettingsProps {
  selectedCount: number;
  sortMode: SortMode;
  threshold: number;
  championPoolMode: ChampionPoolMode;
  heroCountPerPlayer: number;
  onSortModeChange: (mode: SortMode) => void;
  onThresholdChange: (threshold: number) => void;
  onChampionPoolModeChange: (mode: ChampionPoolMode) => void;
  onHeroCountChange: (count: number) => void;
  onShowChampionPool: () => void;
  onGenerate: () => void;
}

export default function GroupSettings({
  selectedCount,
  sortMode,
  threshold,
  championPoolMode,
  heroCountPerPlayer,
  onSortModeChange,
  onThresholdChange,
  onChampionPoolModeChange,
  onHeroCountChange,
  onShowChampionPool,
  onGenerate,
}: GroupSettingsProps) {
  const selectedPoolOption = CHAMPION_POOL_OPTIONS.find(
    (option) => option.id === championPoolMode
  );
  const ready = selectedCount === 10;

  return (
    <>
      <div className="mt-6 border-t border-slate-400/15 pt-5">
        <div className="mb-4 flex flex-wrap items-baseline gap-3">
          <h3 className="font-display text-lg text-slate-100">
            分组与英雄设置
          </h3>
          <span className="text-xs text-slate-400">
            分组后更改英雄池或数量会自动重抽
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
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
              智能平衡按位置加权 ELO 均衡实力；真随机只保证能凑成 5v5
            </p>
          </div>

          <div className="rounded-xl border border-slate-400/15 bg-[#161f2e] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm font-medium text-slate-200">
                <ScaleIcon size={15} className="text-teal-300" />
                加权 ELO 阈值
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
                  aria-label="加权 ELO 差值阈值"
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
                  只限制两队总分差；无达标阵容时取分差最小的一组
                </p>
              </>
            ) : (
              <p className="text-xs leading-relaxed text-slate-400">
                真随机模式不参与加权 ELO 均衡，无需设置阈值
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-400/15 bg-[#161f2e] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm font-medium text-slate-200">
                <LayersIcon size={15} className="text-teal-300" />
                英雄池
              </span>
              <button
                onClick={onShowChampionPool}
                className="inline-flex items-center gap-1 text-xs font-medium text-teal-300 transition-colors hover:text-teal-200"
              >
                <EyeIcon size={13} />
                查看英雄
              </button>
            </div>
            <div className="glass-inset grid grid-cols-2 gap-1 rounded-lg p-1">
              {CHAMPION_POOL_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => onChampionPoolModeChange(option.id)}
                  title={option.hint}
                  className={`rounded-md px-2 py-2 text-xs leading-tight transition-colors ${
                    championPoolMode === option.id
                      ? 'bg-teal-400/20 font-semibold text-teal-200 ring-1 ring-inset ring-teal-400/35'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-xs text-slate-400">
              {selectedPoolOption?.hint}
            </p>
          </div>

          <div className="rounded-xl border border-slate-400/15 bg-[#161f2e] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm font-medium text-slate-200">
                <DiceIcon size={15} className="text-teal-300" />
                每人英雄数
              </span>
              <span className="tnum rounded-full border border-teal-400/30 bg-teal-400/10 px-2 py-0.5 text-xs font-semibold text-teal-200">
                {heroCountPerPlayer} 个
              </span>
            </div>
            <input
              aria-label="每人英雄数"
              type="range"
              min="1"
              max="3"
              step="1"
              value={heroCountPerPlayer}
              onChange={(event) =>
                onHeroCountChange(Number(event.target.value))
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700/70 accent-[#35d0b3]"
            />
            <div className="mt-1.5 flex justify-between px-0.5 text-[11px] text-slate-400">
              <span>1</span>
              <span>2</span>
              <span>3</span>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              10 人共需 {heroCountPerPlayer * 10} 个不重复英雄
            </p>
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
            开始分组
            {selectedCount < 10 && `（还需 ${10 - selectedCount} 人）`}
            {selectedCount > 10 && `（请取消 ${selectedCount - 10} 人）`}
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-slate-400/10 pt-4 text-xs text-slate-400">
        <span>
          分组完成后自动为每位玩家抽取 {heroCountPerPlayer} 个本位置不重复英雄
        </span>
        <a
          href={CHAMPIONS_DATA.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="text-teal-300/85 transition-colors hover:text-teal-200"
        >
          英雄数据：OP.GG · Patch {CHAMPIONS_DATA.patch} · {opggSnapshotText()}
        </a>
      </div>
    </>
  );
}
