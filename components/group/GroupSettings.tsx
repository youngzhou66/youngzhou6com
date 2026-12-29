'use client';

import { CHAMPIONS_DATA } from '@/data/champions';
import {
  CHAMPION_POOL_OPTIONS,
  opggSnapshotText,
} from '@/lib/champions/constants';
import type { ChampionPoolMode } from '@/lib/champions/types';
import type { LockedPositions, SortMode } from '@/lib/grouping/types';
import {
  ChevronDownIcon,
  EyeIcon,
  LockIcon,
  UsersIcon,
  XIcon,
} from '@/components/ui/Icons';

interface GroupSettingsProps {
  selected: string[];
  lockedPositions: LockedPositions;
  pairConstraintCount: number;
  sortMode: SortMode;
  threshold: number;
  championPoolMode: ChampionPoolMode;
  heroCountPerPlayer: number;
  showAdvanced: boolean;
  onRemoveSelected: (name: string) => void;
  onToggleAdvanced: () => void;
  onSortModeChange: (mode: SortMode) => void;
  onThresholdChange: (threshold: number) => void;
  onChampionPoolModeChange: (mode: ChampionPoolMode) => void;
  onHeroCountChange: (count: number) => void;
  onShowChampionPool: () => void;
  onGenerate: () => void;
}

export default function GroupSettings({
  selected,
  lockedPositions,
  pairConstraintCount,
  sortMode,
  threshold,
  championPoolMode,
  heroCountPerPlayer,
  showAdvanced,
  onRemoveSelected,
  onToggleAdvanced,
  onSortModeChange,
  onThresholdChange,
  onChampionPoolModeChange,
  onHeroCountChange,
  onShowChampionPool,
  onGenerate,
}: GroupSettingsProps) {
  const selectedCount = selected.length;
  const ready = selectedCount === 10;
  const over = selectedCount > 10;
  const lockedPlayerCount = selected.filter(
    (name) => (lockedPositions[name]?.length ?? 0) > 0
  ).length;

  return (
    <aside className="glass space-y-4 p-4 sm:p-5 lg:sticky lg:top-20">
      {/* 大厅头 + 10 槽进度条 */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="esports-kicker">MATCH LOBBY</div>
            <h2 className="font-display mt-0.5 text-lg text-[#f5f0e6]">
              开黑大厅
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

        {/* 5+5 赛事刻度条 */}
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

      {/* 10 人实时入场槽位 */}
      <div className="grid grid-cols-2 gap-1.5">
        {Array.from({ length: 10 }, (_, idx) => {
          const name = selected[idx];
          const lockCount = name ? lockedPositions[name]?.length ?? 0 : 0;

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
              <span className="flex shrink-0 items-center gap-1">
                {lockCount > 0 && (
                  <span
                    className="tnum rounded bg-[#c89b3c]/20 px-1 text-[10px] text-[#e6c678]"
                    title={`已锁定 ${lockCount} 个位置`}
                  >
                    锁{lockCount}
                  </span>
                )}
                <button
                  onClick={() => onRemoveSelected(name)}
                  aria-label={`移出 ${name}`}
                  className="text-slate-500 hover:text-rose-300"
                >
                  <XIcon size={11} />
                </button>
              </span>
            </div>
          );
        })}
      </div>

      {over && (
        <p className="rounded-lg border border-rose-400/35 bg-rose-400/10 px-3 py-1.5 text-xs text-rose-200">
          当前多选了 {selectedCount - 10} 人，请取消至 10 人再分组
        </p>
      )}

      {/* 紧凑规则设置 */}
      <div className="space-y-3 border-t border-slate-400/15 pt-3.5 text-xs">
        {/* 分组模式 */}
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

        {/* 平衡阈值 */}
        {sortMode === 'balanced' && (
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-slate-400">总分差阈值</span>
              <span className="tnum font-semibold text-[#e6c678]">
                {(threshold * 100).toFixed(0)}%
              </span>
            </div>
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
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-[#c89b3c]"
            />
          </div>
        )}

        {/* 英雄池 */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="font-medium text-slate-300">抽英雄池</span>
            <button
              onClick={onShowChampionPool}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#e6c678] hover:text-[#f3e4bc]"
            >
              <EyeIcon size={12} />
              预览英雄池
            </button>
          </div>
          <div className="glass-inset grid grid-cols-2 gap-1 rounded-lg p-1">
            {CHAMPION_POOL_OPTIONS.map((option) => (
              <button
                key={option.id}
                onClick={() => onChampionPoolModeChange(option.id)}
                title={option.hint}
                className={`rounded-md px-2 py-1.5 text-[11px] leading-tight transition-colors ${
                  championPoolMode === option.id
                    ? 'bg-[#c89b3c]/20 font-semibold text-[#f3e4bc] ring-1 ring-inset ring-[#c89b3c]/45'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* 每人英雄数 */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium text-slate-300">每人英雄数</span>
          <div className="glass-inset flex gap-1 rounded-lg p-0.5 tnum">
            {[1, 2, 3].map((count) => (
              <button
                key={count}
                onClick={() => onHeroCountChange(count)}
                className={`rounded-md px-3 py-1 text-xs transition-colors ${
                  heroCountPerPlayer === count
                    ? 'bg-[#c89b3c]/20 font-semibold text-[#f3e4bc] ring-1 ring-inset ring-[#c89b3c]/45'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {count} 个
              </button>
            ))}
          </div>
        </div>

        {/* 位置锁定与同队约束折叠入口 */}
        <button
          onClick={onToggleAdvanced}
          disabled={selectedCount === 0}
          className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
            showAdvanced || lockedPlayerCount > 0 || pairConstraintCount > 0
              ? 'border-[#c89b3c]/35 bg-[#c89b3c]/10 text-[#f3e4bc]'
              : 'border-slate-400/15 bg-[#121826] text-slate-300 hover:border-[#c89b3c]/35'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <LockIcon size={13} className="text-[#c89b3c]" />
            <span>位置锁定 ({lockedPlayerCount})</span>
            <span className="text-slate-500">·</span>
            <UsersIcon size={13} className="text-[#c89b3c]" />
            <span>同队约束 ({pairConstraintCount})</span>
          </span>
          <ChevronDownIcon
            size={14}
            className={`transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {/* 主行动按钮 */}
      <button
        onClick={onGenerate}
        disabled={!ready}
        className="btn-gold tnum w-full rounded-xl py-3 text-sm tracking-wide"
      >
        {ready
          ? '开始分组并抽英雄'
          : selectedCount < 10
          ? `还需选择 ${10 - selectedCount} 人`
          : `请取消 ${selectedCount - 10} 人`}
      </button>

      {/* OP.GG 数据版本脚注 */}
      <div className="border-t border-slate-400/10 pt-2.5 text-center text-[11px] text-slate-500">
        <a
          href={CHAMPIONS_DATA.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-[#e6c678]"
        >
          OP.GG Patch {CHAMPIONS_DATA.patch} · {opggSnapshotText()}
        </a>
      </div>
    </aside>
  );
}
