'use client';

import { motion } from 'framer-motion';
import {
  POSITION_LABELS,
  TIER_INFO,
  type Player,
  type Position,
} from '@/data/players';
import { POSITIONS } from '@/lib/grouping/constants';
import type { LockedPositions } from '@/lib/grouping/types';
import { POSITION_META, TIER_STYLE } from '@/lib/ui/theme';
import { LockIcon, PositionIcon } from '@/components/ui/Icons';

interface PositionLockEditorProps {
  players: Player[];
  lockedPositions: LockedPositions;
  onTogglePosition: (name: string, position: Position) => void;
}

export default function PositionLockEditor({
  players,
  lockedPositions,
  onTogglePosition,
}: PositionLockEditorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="glass p-4 sm:p-5"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2">
          <LockIcon size={15} className="text-[#c89b3c]" />
          <h3 className="font-display text-base text-[#f5f0e6]">
            位置锁定（可选）
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          点击位置按钮锁定，每位玩家支持同时锁定多个位置
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-5">
        {players.map((player) => {
          const locked = lockedPositions[player.name] || [];

          return (
            <div
              key={player.name}
              className={`rounded-xl border p-3 transition-colors ${
                locked.length > 0
                  ? 'border-[#c89b3c]/45 bg-[#c89b3c]/[0.06]'
                  : 'border-slate-400/15 bg-[#121826]'
              }`}
            >
              <div className="mb-2.5 flex items-center justify-between gap-1.5">
                <span
                  className={`truncate text-sm font-semibold ${
                    locked.length > 0 ? 'text-[#f3e4bc]' : 'text-[#f5f0e6]'
                  }`}
                  title={player.name}
                >
                  {player.name}
                </span>
                {locked.length > 0 && (
                  <span className="tnum shrink-0 rounded-full border border-[#c89b3c]/40 bg-[#c89b3c]/15 px-1.5 py-0.5 text-[10px] font-medium text-[#f3e4bc]">
                    锁 {locked.length}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-1.5">
                {POSITIONS.map((position) => {
                  const isLocked = locked.includes(position);
                  const tierKey = player.positions[position];
                  const tier = TIER_INFO[tierKey];
                  const tierStyle = TIER_STYLE[tierKey];
                  const posMeta = POSITION_META[position];

                  return (
                    <button
                      key={position}
                      onClick={() => onTogglePosition(player.name, position)}
                      aria-pressed={isLocked}
                      title={`${POSITION_LABELS[position].zh}: ${tier.label} (${tier.elo})`}
                      className={`tnum flex items-center justify-between gap-1.5 rounded-lg border px-2 py-1.5 text-xs transition-all ${
                        isLocked
                          ? `${tierStyle.lockedClass} font-semibold`
                          : 'border-slate-400/10 bg-[#0b111b]/65 text-slate-300 hover:border-slate-400/25 hover:bg-[#1c2738]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <span style={{ color: posMeta.color }}>
                          <PositionIcon position={position} size={13} />
                        </span>
                        <span>{POSITION_LABELS[position].zh}</span>
                      </span>
                      <span className="flex items-center gap-1 text-[11px]">
                        {isLocked && <LockIcon size={11} />}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={tierStyle.emblem}
                          alt={tierStyle.emblemAlt}
                          className={
                            tierKey === 'songbaoxianren'
                              ? 'h-3.5 w-3.5 object-contain opacity-80'
                              : 'h-4 w-5 object-contain'
                          }
                        />
                        <span className={isLocked ? '' : 'text-slate-300'}>
                          {tier.elo}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
