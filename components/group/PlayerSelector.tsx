'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import {
  POSITION_LABELS,
  TIER_INFO,
  type Player,
  type Position,
  type TierKey,
} from '@/data/players';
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
import TagPicker from './TagPicker';
import styles from './arena.module.css';

interface PlayerSelectorProps {
  allPlayers: Player[];
  customPlayers: Player[];
  selected: string[];
  showAddForm: boolean;
  newPlayerName: string;
  newPlayerTiers: Record<Position, TierKey>;
  newPlayerTags: string[];
  addPlayerError: string | null;
  searchQuery: string;
  onTogglePlayer: (name: string) => void;
  onRandomSelect: () => void;
  onClearAll: () => void;
  onToggleAddForm: () => void;
  onShowAlgorithm: () => void;
  onNewPlayerNameChange: (value: string) => void;
  onNewPlayerTierChange: (position: Position, tier: TierKey) => void;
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
  allPlayers,
  customPlayers,
  selected,
  showAddForm,
  newPlayerName,
  newPlayerTiers,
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
  onNewPlayerTagsChange,
  onAddCustomPlayer,
  onRemoveCustomPlayer,
  onClearCustomPlayers,
  onSearchQueryChange,
}: PlayerSelectorProps) {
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
            {Array.from({ length: 10 }, (_, i) => <i key={i} data-filled={i < selected.length} />)}
          </span>
          <span role="status" data-over={selected.length > 10}>已选 {selected.length} / 10</span>
        </div>
        <div className={styles.actions}>
          <button onClick={onShowAlgorithm}>算法原理</button>
          <button onClick={onClearAll} disabled={!selected.length}>清空</button>
          <button onClick={onToggleAddForm} aria-expanded={showAddForm}>{showAddForm ? '收起表单' : '+ 添加玩家'}</button>
          <button onClick={onRandomSelect}>
            <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3c2 0 3-2 4-3.5m4-5C15 8 16 6 18 6h3m-3-3 3 3-3 3" /></svg>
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
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-4 mb-4 flex-wrap">
                <input
                  type="text"
                  value={newPlayerName}
                  onChange={(event) =>
                    onNewPlayerNameChange(event.target.value)
                  }
                  placeholder="玩家名称"
                  maxLength={MAX_PLAYER_NAME_LENGTH}
                  className="flex-1 min-w-[150px] px-3 py-2 bg-black/30 border border-white/10 rounded-lg text-gray-100 text-sm focus:outline-none focus:border-cyan-500/50"
                />
                <button
                  onClick={onAddCustomPlayer}
                  disabled={!newPlayerName.trim()}
                  className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition-all ${
                    newPlayerName.trim()
                      ? 'bg-cyan-500 hover:bg-cyan-400'
                      : 'border border-white/10 bg-white/[0.06] text-gray-400 cursor-not-allowed'
                  }`}
                >
                  确认添加
                </button>
              </div>
              {addPlayerError && (
                <p className="-mt-2 mb-3 text-xs text-red-400">
                  ⚠️ {addPlayerError}
                </p>
              )}
              <div className="text-xs text-gray-400 mb-2">
                为每个位置选择档次:
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {POSITIONS.map((position) => (
                  <div
                    key={position}
                    className="bg-black/30 rounded-lg p-2 border border-white/5"
                  >
                    <div className="text-xs text-gray-400 mb-1 text-center">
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
                      className="w-full text-xs bg-black/35 border border-white/10 rounded px-1 py-1 text-gray-100 focus:outline-none focus:border-cyan-500/50"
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

              <div className="mt-4 border-t border-white/10 pt-3">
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
        <div className="mb-4 bg-white/5 border border-white/10 rounded-xl p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-gray-300">
                🧑‍💻 临时玩家（{customPlayers.length}）
              </span>
              <span className="text-[10px] text-gray-500">
                仅保存在本机浏览器，换设备或清缓存会丢失
              </span>
            </div>
            {confirmingClear ? (
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-red-300">
                  确定删除全部 {customPlayers.length} 人？
                </span>
                <button
                  onClick={() => {
                    onClearCustomPlayers();
                    setConfirmingClear(false);
                  }}
                  className="text-xs text-red-300 hover:text-red-200"
                >
                  确定删除
                </button>
                <button
                  onClick={() => setConfirmingClear(false)}
                  className="text-xs text-gray-400 hover:text-gray-200"
                >
                  取消
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmingClear(true)}
                className="text-xs text-gray-500 transition-colors hover:text-red-400"
              >
                🗑️ 全部删除
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {customPlayers.map((player) => (
              <div
                key={player.name}
                className="flex items-center gap-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-2 py-1"
              >
                <span className="text-xs text-cyan-300">{player.name}</span>
                <button
                  onClick={() => onRemoveCustomPlayer(player.name)}
                  title={`删除临时玩家 ${player.name}`}
                  className="text-gray-500 hover:text-red-400 text-xs ml-1"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mb-4 border-t border-white/10 pt-4">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
              aria-label="搜索玩家"
              placeholder="搜索玩家 ID，空格分隔关键词"
              className="w-full rounded-lg border border-white/10 bg-black/30 py-2 pl-9 pr-8 text-sm text-gray-100 focus:border-cyan-500/50 focus:outline-none"
            />
            {searchQuery.length > 0 && (
              <button
                onClick={() => onSearchQueryChange('')}
                title="清空搜索"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-1 text-gray-500 transition-colors hover:text-gray-200"
              >
                ✕
              </button>
            )}
          </div>

          <span className="text-xs text-gray-400" role="status">
            共 {allPlayers.length} 人{isFiltering && `，匹配 ${visiblePlayers.length} 人`}
          </span>

          {isFiltering && (
            <button
              onClick={resetFilters}
              className="text-xs text-cyan-400/80 transition-colors hover:text-cyan-300"
            >
              重置筛选
            </button>
          )}
        </div>

        {availableTags.length > 0 && (
          <div className={styles.filters}>
            <span className="mr-1 text-xs text-gray-400">
              标签多选
            </span>
            {availableTags.map((tag) => {
              const active = selectedTags.includes(tag);

              return (
                <button
                  key={tag}
                  aria-pressed={active}
                  onClick={() =>
                    setSelectedTags(toggleFilterTag(selectedTags, tag))
                  }
                  className={`rounded-full border px-2.5 py-1 text-[11px] transition-all ${
                    active
                      ? `${tagStyleFor(tag)} font-bold`
                      : 'border-white/10 bg-white/5 text-gray-400 hover:bg-white/10 hover:text-gray-200'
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
        <div className="rounded-xl border border-white/10 bg-white/5 py-10 text-center">
          <div className="mb-2 text-3xl">🔍</div>
          <p className="text-sm text-gray-400">没有匹配的玩家</p>
          <p className="mt-1 text-xs text-gray-500">
            试试换个关键词，或点下方按钮重置筛选
          </p>
          <button
            onClick={resetFilters}
            className="mt-3 rounded-lg border border-cyan-500/30 bg-cyan-500/20 px-4 py-1.5 text-xs text-cyan-300 transition-colors hover:bg-cyan-500/30"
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
                className={`${styles.player} group ${isCustom ? 'ring-1 ring-cyan-400/50' : ''}`}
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

                {tags.length > 0 && (
                  <span className={styles.tags}>
                    {tags.slice(0, 2).map((tag) => (
                      <TagChip key={tag} label={tag} />
                    ))}
                    {tags.length > 2 && (
                      <span
                        className="rounded-full border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] leading-tight text-gray-400"
                        title={tags.join(' / ')}
                      >
                        +{tags.length - 2}
                      </span>
                    )}
                  </span>
                )}

                {/* 悬停时浮出完整标签，避免卡片里塞不下 */}
                {tags.length > 2 && (
                  <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-1 hidden w-max max-w-full -translate-x-1/2 flex-wrap items-center justify-center gap-1 rounded-lg border border-white/15 bg-[#0b1220]/95 px-2 py-1.5 shadow-lg group-hover:flex group-focus-visible:flex">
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
