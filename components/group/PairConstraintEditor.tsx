'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { Player } from '@/data/players';
import type {
  PairConstraint,
  PairConstraintType,
} from '@/lib/grouping/types';
import { PlusIcon, UsersIcon, XIcon } from '@/components/ui/Icons';

interface PairConstraintEditorProps {
  players: Player[];
  constraints: PairConstraint[];
  onAddConstraint: (
    playerA: string,
    playerB: string,
    type: PairConstraintType
  ) => void;
  onRemoveConstraint: (id: string) => void;
}

const CONSTRAINT_OPTIONS: {
  id: PairConstraintType;
  label: string;
  hint: string;
}[] = [
  { id: 'avoid', label: '不要同队', hint: '两人必须分在蓝红不同队' },
  { id: 'require', label: '必须同队', hint: '两人必须分在同一队' },
];

export default function PairConstraintEditor({
  players,
  constraints,
  onAddConstraint,
  onRemoveConstraint,
}: PairConstraintEditorProps) {
  const [playerA, setPlayerA] = useState('');
  const [playerB, setPlayerB] = useState('');
  const [type, setType] = useState<PairConstraintType>('avoid');

  useEffect(() => {
    setPlayerA(players[0]?.name ?? '');
    setPlayerB(players[1]?.name ?? '');
  }, [players]);

  const canAdd =
    players.length >= 2 && playerA !== '' && playerB !== '' && playerA !== playerB;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass mb-6 p-4 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2">
          <UsersIcon size={16} className="text-teal-300" />
          <h3 className="font-display text-lg text-slate-100">
            同队约束（可选）
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          指定任意两名玩家“必须同队”或“不要同队”，两种模式均会遵守
        </p>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <label className="min-w-[150px] flex-1">
          <span className="mb-1 block text-xs text-slate-400">玩家 A</span>
          <select
            value={playerA}
            onChange={(event) => setPlayerA(event.target.value)}
            className="glass-inset w-full px-3 py-2 text-sm text-slate-100 focus:border-teal-400/60 focus:outline-none"
          >
            {players.map((player) => (
              <option key={player.name} value={player.name}>
                {player.name}
              </option>
            ))}
          </select>
        </label>

        <label className="w-[140px]">
          <span className="mb-1 block text-xs text-slate-400">关系</span>
          <select
            value={type}
            onChange={(event) =>
              setType(event.target.value as PairConstraintType)
            }
            className="glass-inset w-full px-3 py-2 text-sm text-slate-100 focus:border-teal-400/60 focus:outline-none"
          >
            {CONSTRAINT_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="min-w-[150px] flex-1">
          <span className="mb-1 block text-xs text-slate-400">玩家 B</span>
          <select
            value={playerB}
            onChange={(event) => setPlayerB(event.target.value)}
            className="glass-inset w-full px-3 py-2 text-sm text-slate-100 focus:border-teal-400/60 focus:outline-none"
          >
            {players.map((player) => (
              <option key={player.name} value={player.name}>
                {player.name}
              </option>
            ))}
          </select>
        </label>

        <button
          onClick={() => onAddConstraint(playerA, playerB, type)}
          disabled={!canAdd}
          className={`inline-flex h-[38px] items-center gap-1.5 rounded-lg px-4 text-sm font-semibold transition-all ${
            canAdd
              ? 'bg-[#35d0b3] text-[#06211d] hover:bg-[#5eead4]'
              : 'cursor-not-allowed border border-slate-500/20 bg-slate-800/60 text-slate-400'
          }`}
        >
          <PlusIcon size={14} />
          添加约束
        </button>
      </div>

      {constraints.length > 0 ? (
        <div className="mt-4 space-y-2">
          {constraints.map((constraint) => {
            const option = CONSTRAINT_OPTIONS.find(
              (item) => item.id === constraint.type
            );

            return (
              <div
                key={constraint.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-400/15 bg-[#161f2e] px-4 py-2.5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-sm text-slate-200">
                    <span className="font-semibold text-slate-100">
                      {constraint.playerA}
                    </span>
                    <span className="text-slate-400">与</span>
                    <span className="font-semibold text-slate-100">
                      {constraint.playerB}
                    </span>
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-medium ${
                        constraint.type === 'avoid'
                          ? 'border-rose-400/30 bg-rose-400/10 text-rose-200'
                          : 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
                      }`}
                    >
                      {option?.label}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    {option?.hint}
                  </div>
                </div>
                <button
                  onClick={() => onRemoveConstraint(constraint.id)}
                  aria-label="删除约束"
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-slate-400 transition-colors hover:bg-rose-400/10 hover:text-rose-300"
                >
                  <XIcon size={13} />
                  删除
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-4 text-xs text-slate-400">
          暂无同队约束 · 同位置两人无法“必须同队”，约束冲突时分组会提示失败
        </p>
      )}
    </motion.div>
  );
}
