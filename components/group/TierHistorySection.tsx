'use client';

import {
  POSITION_LABELS,
  TIER_INFO,
  type Position,
} from '@/data/players';
import { TIER_HISTORY, isUpgrade } from '@/data/tier-history';
import { TIER_STYLE } from '@/lib/ui/theme';
import { TrendUpIcon } from '@/components/ui/Icons';

/** 按日期分组，保持顺序（最新的在前） */
function groupByDate() {
  const groups: { date: string; items: typeof TIER_HISTORY }[] = [];

  for (const change of TIER_HISTORY) {
    const last = groups[groups.length - 1];

    if (last && last.date === change.date) last.items.push(change);
    else groups.push({ date: change.date, items: [change] });
  }

  return groups;
}

function formatDate(value: string): string {
  const [year, month, day] = value.split('-');

  return `${year}.${month}.${day}`;
}

export default function TierHistorySection() {
  const groups = groupByDate();

  if (groups.length === 0) return null;

  return (
    <div className="mt-6">
      <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[#f5f0e6]">
        <TrendUpIcon size={15} className="text-[#c89b3c]" />
        升降级历史
      </h3>
      <p className="mb-3 mt-0.5 text-xs text-slate-400">
        每次档位调整记录，最新在上 · 绿色 ↑ 升级 / 红色 ↓ 降级
      </p>

      <div className="space-y-4">
        {groups.map((group) => (
          <div key={group.date}>
            <div className="mb-2 flex items-center gap-2.5">
              <span className="tnum rounded-md border border-[#c89b3c]/25 bg-[#121826] px-2 py-0.5 text-[11px] font-medium text-[#f3e4bc]">
                {formatDate(group.date)}
              </span>
              <span className="h-px flex-1 bg-slate-400/10" />
              <span className="text-[11px] text-slate-400">
                {group.items.length} 项调整
              </span>
            </div>

            <ul className="space-y-1.5">
              {group.items.map((item, index) => {
                const up = isUpgrade(item.from, item.to);
                const fromTier = TIER_INFO[item.from];
                const toTier = TIER_INFO[item.to];
                const toStyle = TIER_STYLE[item.to];
                const position = POSITION_LABELS[item.position as Position];

                return (
                  <li
                    key={`${item.date}-${item.player}-${item.position}-${index}`}
                    className={`flex flex-wrap items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
                      up
                        ? 'border-emerald-400/20 bg-emerald-400/[0.05]'
                        : 'border-rose-400/20 bg-rose-400/[0.05]'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        up
                          ? 'bg-emerald-400/20 text-emerald-300'
                          : 'bg-rose-400/20 text-rose-300'
                      }`}
                    >
                      {up ? '↑' : '↓'}
                    </span>

                    <span className="font-medium text-slate-100">
                      {item.player}
                    </span>

                    <span className="rounded border border-slate-400/20 bg-[#0b111b]/60 px-1.5 py-0.5 text-[10px] text-slate-300">
                      {position?.zh ?? item.position}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <span className="text-slate-400">{fromTier.label}</span>
                      <span className={up ? 'text-emerald-300' : 'text-rose-300'}>
                        →
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-semibold ${toStyle.chipClass}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={toStyle.emblem}
                          alt={toStyle.emblemAlt}
                          className={
                            item.to === 'songbaoxianren'
                              ? 'h-3 w-3 object-contain opacity-80'
                              : 'h-3.5 w-4 object-contain'
                          }
                        />
                        {toTier.label}
                      </span>
                    </span>

                    {item.note && (
                      <span className="rounded border border-amber-400/25 bg-amber-400/10 px-1.5 py-0.5 text-[10px] text-amber-200">
                        {item.note}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
