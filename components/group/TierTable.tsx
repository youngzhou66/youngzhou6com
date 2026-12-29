'use client';

import { motion } from 'framer-motion';
import { TIER_INFO, type TierKey } from '@/data/players';
import { TIER_STYLE } from '@/lib/ui/theme';

import type { GameMode } from '@/lib/grouping/haidou';

const MAX_ELO = Math.max(...Object.values(TIER_INFO).map((item) => item.elo));

interface TierTableProps {
  gameMode?: GameMode;
  embedded?: boolean;
}

export default function TierTable({
  gameMode = 'rift',
  embedded = false,
}: TierTableProps) {
  const isHaidou = gameMode === 'haidou';
  const entries = Object.entries(TIER_INFO) as [
    TierKey,
    (typeof TIER_INFO)[TierKey]
  ][];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className={embedded ? '' : 'section-panel mt-6 p-5 sm:p-6'}
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-base text-[#f5f0e6]">
          {isHaidou ? '海斗档次对照表' : '档次对照表'}
        </h3>
        <p className="text-xs text-slate-400">
          {isHaidou
            ? '海斗专属评级 · 不绑定位置、不乘位置权重 · 当前默认全员 NPC（100 ELO）'
            : '位置权重：上单 / AD ×0.95 · 中单 / 打野 ×1.05 · 辅助 ×1.00'}
        </p>
      </div>

      <div className="tnum grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
        {entries.map(([key, info]) => {
          const style = TIER_STYLE[key];
          const isUnranked = key === 'songbaoxianren';
          const barPct = Math.max(6, Math.round((info.elo / MAX_ELO) * 100));

          return (
            <div
              key={key}
              className="group relative flex flex-col items-center overflow-hidden rounded-xl border bg-[#121826]/90 px-2.5 pb-3 pt-3.5 text-center transition-all duration-200 hover:-translate-y-0.5"
              style={{ borderColor: style.cardBorder }}
            >
              {/* 顶部柔光晕 */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-20 opacity-75 transition-opacity duration-200 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(70% 100% at 50% 0%, ${style.glow}, transparent 75%)`,
                }}
              />

              {/* LOL 段位徽章 */}
              <div className="relative mb-2 flex h-14 w-full items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={style.emblem}
                  alt={style.emblemAlt}
                  loading="lazy"
                  className={`object-contain transition-transform duration-200 group-hover:scale-110 ${
                    isUnranked ? 'h-9 w-9 opacity-75' : 'h-14 w-[72px]'
                  }`}
                />
              </div>

              <div className="relative text-sm font-semibold text-slate-100">
                {info.label}
              </div>
              <div className="relative mt-0.5 text-xs text-slate-300">
                {info.elo} <span className="text-[11px] text-slate-400">ELO</span>
              </div>

              {/* 实力阶梯能量条 */}
              <div className="relative mt-2.5 h-1 w-full overflow-hidden rounded-full bg-slate-800/90">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${barPct}%`,
                    background: style.barColor,
                  }}
                />
              </div>

              <div className="relative mt-2.5 rounded-md border border-slate-400/15 bg-[#0b111b]/80 px-2 py-0.5 text-[11px] text-slate-300">
                {info.rank}
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
