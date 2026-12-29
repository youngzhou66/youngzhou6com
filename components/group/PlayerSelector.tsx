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
import { POSITIONS, TIER_KEYS } from '@/lib/grouping/constants';
import type { GameMode } from '@/lib/grouping/haidou';
import {
  collectAvailableTags,
  filterPlayers,
  toggleFilterTag,
} from '@/lib/players/search';
import { MAX_PLAYER_NAME_LENGTH } from '@/lib/players/tags';
import { topSignatureOf } from '@/lib/ui/share';
import { POSITION_META, TIER_STYLE } from '@/lib/ui/theme';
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
    <span className="rounded border border-slate-400/15 bg-white/[0.04] px-1.5 py-0.5 text-[10px] leading-tight text-slate-400">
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
  const selectedIndexMap = useMemo(
    () => new Map(selected.map((name, idx) => [name, idx + 1])),
    [selected]
  );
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
  const fullTen = selected.length >= 10;

  const resetFilters = () => {
    onSearchQueryChange('');
    setSelectedTags([]);
  };

  return (
    <div className="space-y-4">
      {/* 名册头部 */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="esports-kicker">
            {isHaidou ? 'HAIDOU ROSTER · NO LANE' : 'SUMMONER ROSTER · 5V5 DRAFT'}
          </div>
          <div className="mt-1 flex items-baseline gap-2.5">
            <h1 className="font-display text-xl text-[#f5f0e6] sm:text-2xl">
              {isHaidou ? '选择海斗选手' : '选择本场选手'}
            </h1>
            <span className="tnum text-xs text-slate-400" role="status">
              共 {allPlayers.length} 人
              {isFiltering && ` · 匹配 ${visiblePlayers.length} 人`}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onClearAll}
            disabled={selected.length === 0}
            className="h-9 rounded-lg border border-slate-400/15 bg-[#121826] px-3 text-xs font-medium text-slate-300 hover:border-[#c89b3c]/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            清空
          </button>
          <button
            onClick={onToggleAddForm}
            aria-expanded={showAddForm}
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-400/15 bg-[#121826] px-3 text-xs font-medium text-slate-200 hover:border-[#c89b3c]/45 hover:text-[#f3e4bc]"
          >
            {!showAddForm && <PlusIcon size={13} />}
            {showAddForm ? '收起表单' : '添加玩家'}
          </button>
          <button
            onClick={onRandomSelect}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#c89b3c]/45 bg-[#c89b3c]/15 px-3.5 text-xs font-semibold text-[#f3e4bc] hover:bg-[#c89b3c]/25"
          >
            <ShuffleIcon size={14} />
            随机选 10 人
          </button>
        </div>
      </div>

      {/* 添加临时玩家折叠表单 */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-xl border border-[#c89b3c]/30 bg-[#121826] p-4">
              <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
                <input
                  type="text"
                  value={newPlayerName}
                  onChange={(event) =>
                    onNewPlayerNameChange(event.target.value)
                  }
                  placeholder="玩家名称（最多 8 字）"
                  maxLength={MAX_PLAYER_NAME_LENGTH}
                  className="glass-inset min-w-[160px] flex-1 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#c89b3c]/60 focus:outline-none"
                />
                <button
                  onClick={onAddCustomPlayer}
                  disabled={!newPlayerName.trim()}
                  className="btn-gold h-9 rounded-lg px-4 text-xs"
                >
                  确认添加
                </button>
              </div>
              {addPlayerError && (
                <p className="-mt-1.5 mb-3 text-xs text-rose-300">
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
                    className="glass-inset px-3 py-1.5 text-xs text-slate-100 focus:border-[#c89b3c]/60 focus:outline-none"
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
                    为五个位置设置档次
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {POSITIONS.map((position) => (
                      <div
                        key={position}
                        className="glass-inset rounded-lg p-2"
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
                          className="w-full rounded border border-slate-400/15 bg-[#121826] px-1.5 py-1 text-xs text-slate-100 focus:border-[#c89b3c]/60 focus:outline-none"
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

              <div className="mt-3.5 border-t border-slate-400/15 pt-3">
                <TagPicker
                  value={newPlayerTags}
                  onChange={onNewPlayerTagsChange}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 临时玩家管理条 */}
      {customPlayers.length > 0 && (
        <div className="rounded-xl border border-[#c89b3c]/20 bg-[#121826]/70 p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f3e4bc]">
                <UsersIcon size={13} className="text-[#c89b3c]" />
                临时玩家（{customPlayers.length}）
              </span>
              <span className="text-[11px] text-slate-400">
                仅保存在当前浏览器
              </span>
            </div>
            {confirmingClear ? (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-rose-300">确认清空？</span>
                <button
                  onClick={() => {
                    onClearCustomPlayers();
                    setConfirmingClear(false);
                  }}
                  className="font-medium text-rose-300 hover:text-rose-200"
                >
                  确定
                </button>
                <button
                  onClick={() => setConfirmingClear(false)}
                  className="text-slate-400 hover:text-slate-200"
                >
                  取消
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmingClear(true)}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-rose-300"
              >
                <TrashIcon size={12} />
                清空临时
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {customPlayers.map((player) => (
              <div
                key={player.name}
                className="inline-flex items-center gap-1 rounded-full border border-[#c89b3c]/35 bg-[#c89b3c]/10 px-2.5 py-0.5 text-xs text-[#f3e4bc]"
              >
                <span>{player.name}</span>
                <button
                  onClick={() => onRemoveCustomPlayer(player.name)}
                  aria-label={`删除临时玩家 ${player.name}`}
                  className="text-slate-400 hover:text-rose-300"
                >
                  <XIcon size={11} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 搜索 + 标签筛选 */}
      <div className="space-y-2.5 border-t border-slate-400/10 pt-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <SearchIcon size={14} />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
              aria-label="搜索玩家"
              placeholder="搜索玩家 ID（空格分词）"
              className="glass-inset w-full py-1.5 pl-8 pr-8 text-xs text-slate-100 placeholder:text-slate-500 focus:border-[#c89b3c]/60 focus:outline-none sm:text-sm"
            />
            {searchQuery.length > 0 && (
              <button
                onClick={() => onSearchQueryChange('')}
                aria-label="清空搜索"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-100"
              >
                <XIcon size={13} />
              </button>
            )}
          </div>

          {isFiltering && (
            <button
              onClick={resetFilters}
              className="text-xs font-medium text-[#e6c678] hover:text-[#f3e4bc]"
            >
              重置筛选
            </button>
          )}
        </div>

        {availableTags.length > 0 && (
          <div className={styles.filters}>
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
                      ? 'border-[#c89b3c]/55 bg-[#c89b3c]/15 font-semibold text-[#f3e4bc]'
                      : 'border-slate-400/15 bg-[#121826] text-slate-400 hover:border-[#c89b3c]/30 hover:text-slate-200'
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

      {/* 选手网格 */}
      {visiblePlayers.length === 0 ? (
        <div className="rounded-xl border border-slate-400/15 bg-[#121826]/60 py-12 text-center">
          <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-full border border-[#c89b3c]/25 bg-[#080b12] text-[#c89b3c]">
            <SearchIcon size={17} />
          </div>
          <p className="text-sm font-medium text-slate-200">没有匹配的玩家</p>
          <p className="mt-1 text-xs text-slate-400">
            试试换个关键词，或重置筛选查看全部名单
          </p>
          <button
            onClick={resetFilters}
            className="mt-3.5 rounded-lg border border-[#c89b3c]/40 bg-[#c89b3c]/15 px-4 py-1.5 text-xs font-medium text-[#f3e4bc] hover:bg-[#c89b3c]/25"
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
            const slotNum = selectedIndexMap.get(player.name);
            const isSelected = slotNum !== undefined;
            const tags = player.tags ?? [];

            const sig = isHaidou ? null : topSignatureOf(player);
            const displayTier: TierKey = isHaidou
              ? haidouTierOf(player)
              : sig!.tier;
            const tierStyle = TIER_STYLE[displayTier];
            const tierInfo = TIER_INFO[displayTier];
            const bestPosLabel = sig
              ? sig.positions.length >= 4
                ? '全能'
                : sig.positions
                    .slice(0, 2)
                    .map((p) => POSITION_META[p].short)
                    .join('/')
              : '';

            return (
              <button
                key={player.name}
                className={`${styles.player} group ${
                  isCustom ? 'ring-1 ring-[#c89b3c]/40' : ''
                } ${fullTen && !isSelected ? 'opacity-65 hover:opacity-100' : ''}`}
                onClick={() => onTogglePlayer(player.name)}
                aria-pressed={isSelected}
                title={player.name}
              >
                <div className="flex w-full items-center justify-between gap-1.5">
                  <span className="truncate text-[13px] font-semibold text-[#f5f0e6]">
                    {player.name}
                  </span>
                  {isSelected && (
                    <span aria-hidden="true" className={`${styles.slotBadge} tnum shrink-0`}>
                      {slotNum}
                    </span>
                  )}
                </div>

                {/* 招牌段位速览 */}
                <div className="tnum flex w-full items-center justify-between gap-1.5 text-[11px]">
                  <span className="inline-flex min-w-0 items-center gap-1 text-slate-300">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tierStyle.emblem}
                      alt={tierStyle.emblemAlt}
                      className={
                        displayTier === 'songbaoxianren'
                          ? 'h-3 w-3 shrink-0 object-contain opacity-75'
                          : 'h-3.5 w-4 shrink-0 object-contain'
                      }
                    />
                    <span className="truncate">
                      {isHaidou
                        ? `${tierInfo.label} ${tierInfo.elo}`
                        : `${bestPosLabel} · ${tierInfo.label}`}
                    </span>
                  </span>

                  {tags.length > 0 && (
                    <span className="shrink-0 truncate max-w-[68px]">
                      <TagChip label={tags[0]} />
                    </span>
                  )}
                </div>

                {/* 多标签悬停气泡 */}
                {tags.length > 1 && (
                  <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-1.5 hidden w-max max-w-full -translate-x-1/2 flex-wrap items-center justify-center gap-1 rounded-lg border border-[#c89b3c]/35 bg-[#080b12]/95 px-2 py-1.5 shadow-xl group-hover:flex group-focus-visible:flex">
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
    </div>
  );
}
