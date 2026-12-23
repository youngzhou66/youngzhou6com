'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import {
  haidouTierOf,
  POSITION_LABELS,
  TIER_INFO,
  type Player,
  type Position,
  type TierKey,
} from '@/data/players';
import type { GameMode } from '@/lib/grouping/haidou';
import { TIER_STYLE } from '@/lib/ui/theme';
import { POSITIONS, TIER_KEYS } from '@/lib/grouping/constants';
import {
  collectAvailableTags,
  filterPlayers,
  toggleFilterTag,
} from '@/lib/players/search';
import {
  MAX_PLAYER_NAME_LENGTH,
  tagStyleFor,
} from '@/lib/players/tags';
import {
  PlusIcon,
  SearchIcon,
  ShuffleIcon,
  TrashIcon,
  UsersIcon,
  XIcon,
} from '@/components/ui/Icons';
import TagPicker from './TagPicker';
import styles from './arena.module.css';

interface PlayerSelectorProps {
  gameMode?: GameMode;
  allPlayers: Player[];
  customPlayers: Player[];
  selected: string[];
  showAddForm: boolean;
  newPlayerName: string;
  newPlayerTiers: Record<Position, TierKey>;
  newPlayerHaidouTier?: TierKey;
  newPlayerTags: string[];
  addPlayerError: string | null;
  searchQuery: string;
  onTogglePlayer: (name: string) => void;
  onRandomSelect: () => void;
  onClearAll: () => void;
  onToggleAddForm: () => void;
  onShowAlgorithm?: () => void;
  onNewPlayerNameChange: (value: string) => void;
  onNewPlayerTierChange: (position: Position, tier: TierKey) => void;
  onNewPlayerHaidouTierChange?: (tier: TierKey) => void;
  onNewPlayerTagsChange: (tags: string[]) => void;
  onAddCustomPlayer: () => void;
  onRemoveCustomPlayer: (name: string) => void;
  onClearCustomPlayers: () => void;
  onSearchQueryChange: (value: string) => void;
}

function TagChip({ label }: { label: string }) {
  return (
    <span
      className={`rounded-full border px-1.5 py-0.5 text-[10px] leading-tight ${tagStyleFor(
        label
      )}`}
    >
      {label}
    </span>
  );
}

export default function PlayerSelector({
  gameMode = 'rift',
  allPlayers,
  customPlayers,
  selected,
  showAddForm,
  newPlayerName,
  newPlayerTiers,
  newPlayerHaidouTier = 'npc',
  newPlayerTags,
  addPlayerError,
  searchQuery,
  onTogglePlayer,
  onRandomSelect,
  onClearAll,
  onToggleAddForm,
  onShowAlgorithm,
  onNewPlayerNameChange,
  onNewPlayerTierChange,
  onNewPlayerHaidouTierChange,
  onNewPlayerTagsChange,
  onAddCustomPlayer,
  onRemoveCustomPlayer,
  onClearCustomPlayers,
  onSearchQueryChange,
}: PlayerSelectorProps) {
  const isHaidou = gameMode === 'haidou';
  const selectedSet = new Set(selected);
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const availableTags = useMemo(
    () => collectAvailableTags(allPlayers),
    [allPlayers]
  );
  const visiblePlayers = useMemo(
    () => filterPlayers(allPlayers, { query: searchQuery, tags: selectedTags }),
    [allPlayers, searchQuery, selectedTags]
  );

  const isFiltering = searchQuery.trim().length > 0 || selectedTags.length > 0;

  const resetFilters = () => {
    onSearchQueryChange('');
    setSelectedTags([]);
  };

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.progress}>
          <h2>选择玩家</h2>
          <span className={styles.slots} aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} data-filled={i < selected.length} />
            ))}
          </span>
          <span role="status" className="tnum" data-over={selected.length > 10}>
            已选 {selected.length} / 10
          </span>
        </div>
        <div className={styles.actions}>
          {onShowAlgorithm && (
            <button className={styles.actionBtn} onClick={onShowAlgorithm}>
              算法原理
            </button>
          )}
          <button
            className={styles.actionBtn}
            onClick={onClearAll}
            disabled={!selected.length}
          >
            清空
          </button>
          <button
            className={styles.actionBtn}
            onClick={onToggleAddForm}
            aria-expanded={showAddForm}
          >
            {!showAddForm && <PlusIcon size={14} />}
            {showAddForm ? '收起表单' : '添加玩家'}
          </button>
          <button className={styles.actionPrimary} onClick={onRandomSelect}>
            <ShuffleIcon size={15} />
            随机选 10 人
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 overflow-hidden"
          >
            <div className="rounded-xl border border-slate-400/20 bg-[#161f2e] p-4">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  value={newPlayerName}
                  onChange={(event) =>
                    onNewPlayerNameChange(event.target.value)
                  }
                  placeholder="玩家名称（最多 8 字）"
                  maxLength={MAX_PLAYER_NAME_LENGTH}
                  className="glass-inset min-w-[160px] flex-1 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-400/60 focus:outline-none"
                />
                <button
                  onClick={onAddCustomPlayer}
                  disabled={!newPlayerName.trim()}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                    newPlayerName.trim()
                      ? 'bg-[#35d0b3] text-[#06211d] hover:bg-[#5eead4]'
                      : 'cursor-not-allowed border border-slate-500/20 bg-slate-700/30 text-slate-400'
                  }`}
                >
                  确认添加
                </button>
              </div>
              {addPlayerError && (
                <p className="-mt-2 mb-3 text-xs text-rose-300">
                  {addPlayerError}
                </p>
              )}
              {isHaidou ? (
                <div className="mb-1 flex flex-wrap items-center gap-3">
                  <span className="text-xs text-slate-300">海斗专属评级</span>
                  <select
                    value={newPlayerHaidouTier}
                    onChange={(event) =>
                      onNewPlayerHaidouTierChange?.(
                        event.target.value as TierKey
                      )
                    }
                    className="rounded-lg border border-slate-400/20 bg-[#0b111b] px-3 py-1.5 text-xs text-slate-100 focus:border-teal-400/60 focus:outline-none"
                  >
                    {TIER_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {TIER_INFO[key].label} ({TIER_INFO[key].elo})
                      </option>
                    ))}
                  </select>
                  <span className="text-[11px] text-slate-400">
                    海斗不绑定位置；峡谷各位置将默认设为 NPC
                  </span>
                </div>
              ) : (
                <>
                  <div className="mb-2 text-xs text-slate-300">
                    为每个位置选择档次
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {POSITIONS.map((position) => (
                      <div
                        key={position}
                        className="rounded-lg border border-slate-400/15 bg-[#0b111b] p-2"
                      >
                        <div className="mb-1 text-center text-xs text-slate-400">
                          {POSITION_LABELS[position].zh}
                        </div>
                        <select
                          value={newPlayerTiers[position]}
                          onChange={(event) =>
                            onNewPlayerTierChange(
                              position,
                              event.target.value as TierKey
                            )
                          }
                          className="w-full rounded border border-slate-400/15 bg-[#111824] px-1.5 py-1 text-xs text-slate-100 focus:border-teal-400/60 focus:outline-none"
                        >
                          {TIER_KEYS.map((key) => (
                            <option key={key} value={key}>
                              {TIER_INFO[key].label} ({TIER_INFO[key].elo})
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <div className="mt-4 border-t border-slate-400/15 pt-3">
                <TagPicker
                  value={newPlayerTags}
                  onChange={onNewPlayerTagsChange}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {customPlayers.length > 0 && (
        <div className="mb-4 rounded-xl border border-slate-400/15 bg-[#161f2e]/70 p-3.5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
                <UsersIcon size={14} className="text-teal-300" />
                临时玩家（{customPlayers.length}）
              </span>
              <span className="text-[11px] text-slate-400">
                仅保存在本机浏览器，换设备或清缓存会丢失
              </span>
            </div>
            {confirmingClear ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-rose-300">
                  确定删除全部 {customPlayers.length} 人？
                </span>
                <button
                  onClick={() => {
                    onClearCustomPlayers();
                    setConfirmingClear(false);
                  }}
                  className="text-xs font-medium text-rose-300 hover:text-rose-200"
                >
                  确定删除
                </button>
                <button
                  onClick={() => setConfirmingClear(false)}
                  className="text-xs text-slate-400 hover:text-slate-200"
                >
                  取消
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmingClear(true)}
                className="inline-flex items-center gap-1 text-xs text-slate-400 transition-colors hover:text-rose-300"
              >
                <TrashIcon size={13} />
                全部删除
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {customPlayers.map((player) => (
              <div
                key={player.name}
                className="flex items-center gap-1 rounded-full border border-teal-400/30 bg-teal-400/10 px-2.5 py-1"
              >
                <span className="text-xs text-teal-200">{player.name}</span>
                <button
                  onClick={() => onRemoveCustomPlayer(player.name)}
                  aria-label={`删除临时玩家 ${player.name}`}
                  title={`删除临时玩家 ${player.name}`}
                  className="ml-0.5 text-slate-400 hover:text-rose-300"
                >
                  <XIcon size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mb-4 border-t border-slate-400/15 pt-4">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <SearchIcon size={15} />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
              aria-label="搜索玩家"
              placeholder="搜索玩家 ID，空格分隔关键词"
              className="glass-inset w-full py-2 pl-9 pr-8 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-400/60 focus:outline-none"
            />
            {searchQuery.length > 0 && (
              <button
                onClick={() => onSearchQueryChange('')}
                aria-label="清空搜索"
                title="清空搜索"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-100"
              >
                <XIcon size={14} />
              </button>
            )}
          </div>

          <span className="text-xs text-slate-400" role="status">
            共 {allPlayers.length} 人{isFiltering && `，匹配 ${visiblePlayers.length} 人`}
          </span>

          {isFiltering && (
            <button
              onClick={resetFilters}
              className="text-xs font-medium text-teal-300 transition-colors hover:text-teal-200"
            >
              重置筛选
            </button>
          )}
        </div>

        {availableTags.length > 0 && (
          <div className={styles.filters}>
            <span className="mr-1 text-xs text-slate-400">标签筛选</span>
            {availableTags.map((tag) => {
              const active = selectedTags.includes(tag);

              return (
                <button
                  key={tag}
                  aria-pressed={active}
                  onClick={() =>
                    setSelectedTags(toggleFilterTag(selectedTags, tag))
                  }
                  className={`rounded-full border px-2.5 py-1 text-xs transition-all ${
                    active
                      ? `${tagStyleFor(tag)} font-semibold`
                      : 'border-slate-400/15 bg-[#161f2e] text-slate-400 hover:border-slate-400/30 hover:text-slate-200'
                  }`}
                >
                  {active ? '✓ ' : ''}
                  {tag}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {visiblePlayers.length === 0 ? (
        <div className="rounded-xl border border-slate-400/15 bg-[#161f2e]/60 py-12 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-slate-400/20 bg-slate-800/60 text-slate-400">
            <SearchIcon size={18} />
          </div>
          <p className="text-sm font-medium text-slate-300">没有匹配的玩家</p>
          <p className="mt-1 text-xs text-slate-400">
            试试换个关键词，或点击下方按钮重置筛选
          </p>
          <button
            onClick={resetFilters}
            className="mt-4 rounded-lg border border-teal-400/35 bg-teal-400/15 px-4 py-1.5 text-xs font-medium text-teal-200 transition-colors hover:bg-teal-400/25"
          >
            重置筛选
          </button>
        </div>
      ) : (
        <div className={styles.roster}>
          {visiblePlayers.map((player) => {
            const isCustom = customPlayers.some(
              (customPlayer) => customPlayer.name === player.name
            );
            const isSelected = selectedSet.has(player.name);
            const tags = player.tags ?? [];

            return (
              <button
                key={player.name}
                className={`${styles.player} group ${
                  isCustom ? 'ring-1 ring-teal-400/40' : ''
                }`}
                onClick={() => onTogglePlayer(player.name)}
                aria-pressed={isSelected}
                title={player.name}
              >
                {isSelected && (
                  <span aria-hidden="true" className={styles.check}>
                    ✓
                  </span>
                )}

                <span className={styles.name}>{player.name}</span>

                {isHaidou && (() => {
                  const tierKey = haidouTierOf(player);
                  const tierStyle = TIER_STYLE[tierKey];
                  const tier = TIER_INFO[tierKey];

                  return (
                    <span
                      className={`tnum inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] leading-tight ${tierStyle.chipClass}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={tierStyle.emblem}
                        alt={tierStyle.emblemAlt}
                        className={
                          tierKey === 'songbaoxianren'
                            ? 'h-3 w-3 object-contain opacity-80'
                            : 'h-3.5 w-4 object-contain'
                        }
                      />
                      {tier.label} {tier.elo}
                    </span>
                  );
                })()}

                {tags.length > 0 && (
                  <span className={styles.tags}>
                    {tags.slice(0, 2).map((tag) => (
                      <TagChip key={tag} label={tag} />
                    ))}
                    {tags.length > 2 && (
                      <span
                        className="rounded-full border border-slate-400/20 bg-slate-800/80 px-1.5 py-0.5 text-[10px] leading-tight text-slate-300"
                        title={tags.join(' / ')}
                      >
                        +{tags.length - 2}
                      </span>
                    )}
                  </span>
                )}

                {tags.length > 2 && (
                  <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-1.5 hidden w-max max-w-full -translate-x-1/2 flex-wrap items-center justify-center gap-1 rounded-lg border border-slate-400/25 bg-[#0b111b]/95 px-2 py-1.5 shadow-xl group-hover:flex group-focus-visible:flex">
                    {tags.map((tag) => (
                      <TagChip key={tag} label={tag} />
                    ))}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
