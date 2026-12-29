'use client';

import { useState, type RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { POSITION_LABELS, TIER_INFO } from '@/data/players';
import { CHAMPION_POOL_OPTIONS } from '@/lib/champions/constants';
import type { ChampionDraws, ChampionPoolMode } from '@/lib/champions/types';
import { DEFAULT_ELO_THRESHOLD, POSITIONS } from '@/lib/grouping/constants';
import { formatElo, formatWeight, winProbabilityFor } from '@/lib/grouping/elo';
import type { GroupedPlayer, Team } from '@/lib/grouping/types';
import { formatRiftShareText } from '@/lib/ui/share';
import { POSITION_META, TIER_STYLE } from '@/lib/ui/theme';
import {
  CheckIcon,
  CopyIcon,
  PositionIcon,
  RefreshIcon,
} from '@/components/ui/Icons';
import ChampionPickCard from './ChampionPickCard';

interface TeamResultProps {
  teams: Team[] | null;
  championDraws: ChampionDraws;
  championDrawError: string | null;
  championPoolMode: ChampionPoolMode;
  threshold: number;
  resultRef: RefObject<HTMLDivElement>;
  onRerollChampions: () => void;
}

function PlayerLaneSide({
  entry,
  champions,
  side,
}: {
  entry: GroupedPlayer;
  champions: ChampionDraws[string];
  side: 'blue' | 'red';
}) {
  const tier = TIER_INFO[entry.tier];
  const tierStyle = TIER_STYLE[entry.tier];
  const tags = entry.player.tags ?? [];
  const isRed = side === 'red';
  const count = champions?.length ?? 0;

  return (
    <div
      className={`flex min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between ${
        isRed ? 'lg:flex-row-reverse' : ''
      }`}
    >
      {/* 选手信息块 */}
      <div
        className={`min-w-0 shrink-0 sm:w-[168px] ${
          isRed ? 'lg:text-right' : 'text-left'
        }`}
      >
        <div
          className={`flex items-center gap-1.5 ${
            isRed ? 'lg:justify-end' : ''
          }`}
        >
          <span className="truncate text-sm font-bold text-[#f5f0e6]">
            {entry.player.name}
          </span>
        </div>

        <div
          className={`tnum mt-1 flex flex-wrap items-center gap-1.5 text-[11px] ${
            isRed ? 'lg:justify-end' : ''
          }`}
        >
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold ${tierStyle.badgeClass}`}
            title={`${POSITION_LABELS[entry.position].zh}位置权重 ×${formatWeight(
              entry.weight
            )}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={tierStyle.emblem}
              alt={tierStyle.emblemAlt}
              className={
                entry.tier === 'songbaoxianren'
                  ? 'h-3 w-3 object-contain opacity-80'
                  : 'h-3.5 w-4 object-contain'
              }
            />
            {tier.label} {formatElo(entry.rawElo)}
          </span>
          <span className="text-slate-400">
            加权 {formatElo(entry.weightedElo)}
          </span>
        </div>

        {tags.length > 0 && (
          <div
            className={`mt-1 flex flex-wrap gap-1 ${
              isRed ? 'lg:justify-end' : ''
            }`}
          >
            {tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded border border-slate-400/15 bg-white/[0.04] px-1.5 py-0.5 text-[10px] leading-tight text-slate-400"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 抽到的英雄卡 */}
      {count > 0 && (
        <div
          className={`grid min-w-0 flex-1 gap-1.5 ${
            count >= 3
              ? 'grid-cols-3'
              : count === 2
              ? 'grid-cols-2'
              : 'grid-cols-1 max-w-[200px]'
          }`}
        >
          {champions.map((champion) => (
            <ChampionPickCard
              key={champion.key}
              champion={champion}
              compact={count >= 3}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function TeamResult({
  teams,
  championDraws,
  championDrawError,
  championPoolMode,
  threshold,
  resultRef,
  onRerollChampions,
}: TeamResultProps) {
  const [copied, setCopied] = useState(false);

  const signedEloDiffFromBlue = teams
    ? teams[0].totalWeightedElo - teams[1].totalWeightedElo
    : 0;
  const eloDiff = Math.abs(signedEloDiffFromBlue);
  const maxElo = teams
    ? Math.max(teams[0].totalWeightedElo, teams[1].totalWeightedElo)
    : 1;
  const diffRatio = maxElo > 0 ? eloDiff / maxElo : 0;

  const withinStrict = diffRatio <= DEFAULT_ELO_THRESHOLD;
  const withinThreshold = diffRatio <= threshold;
  const balanceBadge = withinStrict
    ? 'border-[#c89b3c]/50 bg-[#c89b3c]/15 text-[#f3e4bc]'
    : withinThreshold
    ? 'border-amber-400/40 bg-amber-400/15 text-amber-200'
    : 'border-rose-400/40 bg-rose-400/15 text-rose-200';
  const balanceLabel = withinStrict
    ? '势均力敌'
    : withinThreshold
    ? '差距不大'
    : '有一定差距';

  const blueWinRate = teams ? winProbabilityFor(signedEloDiffFromBlue) : 0.5;
  const bluePercent = Math.round(blueWinRate * 1000) / 10;
  const redPercent = Math.round((1 - blueWinRate) * 1000) / 10;
  const formatWinRate = (value: number) => `${(value * 100).toFixed(1)}%`;

  async function handleCopy() {
    if (!teams) return;
    const text = formatRiftShareText(teams, championDraws);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* 剪贴板不可用时静默忽略 */
    }
  }

  return (
    <AnimatePresence mode="wait">
      {teams && (
        <motion.section
          key="result"
          ref={resultRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="scroll-mt-20"
        >
          {teams[0].players.length === 5 && teams[1].players.length === 5 ? (
            <div className="glass overflow-hidden">
              {/* 顶部 LCK 赛事计分台 */}
              <div
                className="border-b border-[#c89b3c]/20 p-4 sm:p-5"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(59,130,246,0.14) 0%, rgba(13,17,26,0.2) 34%, rgba(13,17,26,0.2) 66%, rgba(239,68,68,0.14) 100%)',
                }}
              >
                <div className="tnum flex flex-wrap items-center justify-between gap-4">
                  {/* 蓝方总分 */}
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-1.5 rounded-full bg-[#3b82f6] shadow-[0_0_12px_rgba(59,130,246,0.75)]" />
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.14em] text-[#60a5fa]">
                        BLUE SIDE · {formatWinRate(blueWinRate)}
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-white sm:text-3xl">
                          {formatElo(teams[0].totalWeightedElo)}
                        </span>
                        <span className="text-xs text-slate-400">
                          原始 {formatElo(teams[0].totalRawElo)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 中央对局评估 + 快捷操作 */}
                  <div className="order-last flex w-full flex-col items-center gap-2 sm:order-none sm:w-auto">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold ${balanceBadge}`}
                    >
                      <span>{balanceLabel}</span>
                      <span className="opacity-50">·</span>
                      <span>
                        分差 {formatElo(eloDiff)} ({(diffRatio * 100).toFixed(1)}%)
                      </span>
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        onClick={onRerollChampions}
                        title="保持当前队伍和位置，只重新抽取英雄"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#c89b3c]/40 bg-[#c89b3c]/15 px-3 py-1.5 text-xs font-semibold text-[#f3e4bc] hover:bg-[#c89b3c]/25"
                      >
                        <RefreshIcon size={13} />
                        重新抽英雄
                      </button>
                      <button
                        onClick={() => void handleCopy()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-[#121826] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#c89b3c]/45 hover:text-[#f3e4bc]"
                      >
                        {copied ? (
                          <>
                            <CheckIcon size={13} className="text-emerald-300" />
                            <span className="text-emerald-300">已复制</span>
                          </>
                        ) : (
                          <>
                            <CopyIcon size={13} />
                            复制文字发群
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* 红方总分 */}
                  <div className="flex flex-row-reverse items-center gap-3 text-right">
                    <div className="h-11 w-1.5 rounded-full bg-[#ef4444] shadow-[0_0_12px_rgba(239,68,68,0.75)]" />
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.14em] text-[#f87171]">
                        {formatWinRate(1 - blueWinRate)} · RED SIDE
                      </div>
                      <div className="flex flex-row-reverse items-baseline gap-2">
                        <span className="text-2xl font-bold text-white sm:text-3xl">
                          {formatElo(teams[1].totalWeightedElo)}
                        </span>
                        <span className="text-xs text-slate-400">
                          原始 {formatElo(teams[1].totalRawElo)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 精密蓝红胜算对冲条（带 50% 中线刻度） */}
                <div className="relative mt-4 flex h-2 w-full overflow-hidden rounded-full bg-[#080b12]">
                  <div
                    className="h-full bg-gradient-to-r from-[#2563eb] to-[#60a5fa] transition-all duration-500"
                    style={{ width: `${bluePercent}%` }}
                  />
                  <div
                    className="h-full bg-gradient-to-r from-[#f87171] to-[#dc2626] transition-all duration-500"
                    style={{ width: `${redPercent}%` }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white/80"
                  />
                </div>

                {championDrawError && (
                  <div className="mt-3 rounded-lg border border-rose-400/35 bg-rose-400/10 px-3.5 py-2 text-xs text-rose-200">
                    {championDrawError}
                  </div>
                )}
              </div>

              {/* 五路对称对位表 */}
              <div className="divide-y divide-[#c89b3c]/10">
                {POSITIONS.map((position) => {
                  const bluePlayer = teams[0].players.find(
                    (p) => p.position === position
                  );
                  const redPlayer = teams[1].players.find(
                    (p) => p.position === position
                  );
                  if (!bluePlayer || !redPlayer) return null;

                  const posMeta = POSITION_META[position];
                  const laneDiff =
                    Math.round(
                      (bluePlayer.weightedElo - redPlayer.weightedElo) * 10
                    ) / 10;
                  const laneDiffLabel =
                    Math.abs(laneDiff) < 0.05
                      ? '均势'
                      : laneDiff > 0
                      ? `蓝 +${formatElo(laneDiff)}`
                      : `红 +${formatElo(Math.abs(laneDiff))}`;
                  const laneDiffColor =
                    Math.abs(laneDiff) < 0.05
                      ? 'text-[#c89b3c]'
                      : laneDiff > 0
                      ? 'text-[#60a5fa]'
                      : 'text-[#f87171]';

                  return (
                    <div
                      key={position}
                      className="grid grid-cols-1 items-center gap-3 px-3.5 py-3 transition-colors hover:bg-white/[0.02] sm:px-5 lg:grid-cols-[minmax(0,1fr)_104px_minmax(0,1fr)]"
                    >
                      {/* 移动端位置分界头 */}
                      <div className="flex items-center justify-between border-b border-slate-400/10 pb-2 lg:hidden">
                        <span
                          className="inline-flex items-center gap-1.5 text-xs font-semibold"
                          style={{ color: posMeta.color }}
                        >
                          <PositionIcon position={position} size={14} />
                          {POSITION_LABELS[position].zh}
                        </span>
                        <span
                          className={`tnum text-xs font-semibold ${laneDiffColor}`}
                        >
                          单路 {laneDiffLabel}
                        </span>
                      </div>

                      {/* 蓝方 */}
                      <div className="border-l-2 border-[#3b82f6]/60 pl-2.5 lg:border-l-0 lg:pl-0">
                        <PlayerLaneSide
                          entry={bluePlayer}
                          champions={championDraws[bluePlayer.player.name] ?? []}
                          side="blue"
                        />
                      </div>

                      {/* 桌面端中轴位置与单路分差 */}
                      <div className="glass-inset hidden flex-col items-center justify-center rounded-lg px-2 py-2 text-center lg:flex">
                        <span style={{ color: posMeta.color }}>
                          <PositionIcon position={position} size={17} />
                        </span>
                        <span className="mt-1 text-[11px] font-semibold text-slate-200">
                          {POSITION_LABELS[position].zh}
                        </span>
                        <span
                          className={`tnum mt-0.5 text-[10px] font-semibold ${laneDiffColor}`}
                        >
                          {laneDiffLabel}
                        </span>
                      </div>

                      {/* 红方 */}
                      <div className="border-l-2 border-[#ef4444]/60 pl-2.5 lg:border-l-0 lg:pl-0">
                        <PlayerLaneSide
                          entry={redPlayer}
                          champions={championDraws[redPlayer.player.name] ?? []}
                          side="red"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 底部精简脚注 */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#c89b3c]/15 bg-[#080b12]/70 px-4 py-2.5 text-[11px] text-slate-400 sm:px-5">
                <span>
                  英雄池：
                  {
                    CHAMPION_POOL_OPTIONS.find(
                      (option) => option.id === championPoolMode
                    )?.label
                  }
                  （悬停英雄卡可看 OP.GG 排名）
                </span>
                <span>
                  加权总分均衡，中轴数字为单路对位加权差 · 胜算按 ELO 公式估算
                </span>
              </div>
            </div>
          ) : (
            <div className="glass px-6 py-12 text-center">
              <h3 className="font-display mb-2 text-xl text-[#f5f0e6]">
                分组失败
              </h3>
              <p className="text-sm text-slate-300">
                无法为 10 位玩家分配满足当前约束的阵容，请检查位置锁定或同队约束，或切换「真随机」/ 调高阈值后重试。
              </p>
            </div>
          )}
        </motion.section>
      )}
    </AnimatePresence>
  );
}
