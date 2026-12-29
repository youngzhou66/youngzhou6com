'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CHAMPIONS_DATA } from '@/data/champions';
import { POSITION_LABELS } from '@/data/players';
import { CHAMPION_POOL_OPTIONS } from '@/lib/champions/constants';
import { championPoolFor } from '@/lib/champions/pool';
import type { ChampionPoolMode } from '@/lib/champions/types';
import { POSITIONS } from '@/lib/grouping/constants';
import { POSITION_META } from '@/lib/ui/theme';
import { LayersIcon, PositionIcon, XIcon } from '@/components/ui/Icons';

interface ChampionPoolModalProps {
  isOpen: boolean;
  championPoolMode: ChampionPoolMode;
  onClose: () => void;
}

export default function ChampionPoolModal({
  isOpen,
  championPoolMode,
  onClose,
}: ChampionPoolModalProps) {
  const selectedPoolOption = CHAMPION_POOL_OPTIONS.find(
    (option) => option.id === championPoolMode
  );
  const championCount = POSITIONS.reduce(
    (sum, position) => sum + championPoolFor(position, championPoolMode).length,
    0
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            className="glass-strong max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-1 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display flex items-center gap-2 text-xl text-[#f5f0e6]">
                  <LayersIcon size={18} className="text-[#c89b3c]" />
                  当前英雄池
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {selectedPoolOption?.label} · 共 {championCount} 名英雄 · Patch{' '}
                  {CHAMPIONS_DATA.patch}
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="关闭弹窗"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <XIcon size={18} />
              </button>
            </div>
            <p className="mb-5 text-xs text-slate-400">
              按位置显示当前可选英雄，抽取时会从对应位置的池子中随机选择
            </p>

            <div className="space-y-5">
              {POSITIONS.map((position) => {
                const list = championPoolFor(position, championPoolMode);
                const meta = POSITION_META[position];

                return (
                  <div key={position}>
                    <div className="mb-2.5 flex items-center gap-2">
                      <span
                        className="flex items-center gap-1.5 text-sm font-semibold"
                        style={{ color: meta.color }}
                      >
                        <PositionIcon position={position} size={15} />
                        {POSITION_LABELS[position].zh}
                      </span>
                      <span className="tnum text-xs text-slate-400">
                        {list.length}
                      </span>
                      <div className="h-px flex-1 bg-slate-400/15" />
                    </div>
                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
                      {list.map((champion) => (
                        <div
                          key={champion.key}
                          title={champion.name}
                          className="flex flex-col items-center gap-1.5 rounded-lg border border-slate-400/10 bg-[#080b12]/70 p-2 transition-colors hover:border-[#c89b3c]/40 hover:bg-[#121826]"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={champion.imageUrl}
                            alt={champion.name}
                            loading="lazy"
                            className="h-10 w-10 rounded-full border border-slate-400/15 object-cover"
                          />
                          <span className="max-w-full truncate text-[11px] text-slate-300">
                            {champion.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
