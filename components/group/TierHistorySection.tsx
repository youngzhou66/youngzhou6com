'use client';

import {
  POSITION_LABELS,
  TIER_INFO,
  type Position,
  type TierKey,
} from '@/data/players';
import { TIER_HISTORY, isUpgrade } from '@/data/tier-history';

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
    <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <header className="mb-4">
        <h2 className="font-display text-xl text-white">📈 升降级历史</h2>
        <p className="mt-1 text-xs text-gray-500">
          每次档位调整都记在这里，最新在上 · 绿色 ↑ 升级 / 红色 ↓ 降级
        </p>
      </header>

      <div className="space-y-5">
        {groups.map((group) => (
          <div key={group.date}>
            <div className="mb-2 flex items-center gap-2">
              <span className="tnum rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-gray-400">
                {formatDate(group.date)}
              </span>
              <span className="h-px flex-1 bg-white/10" />
              <span className="text-[10px] text-gray-600">{group.items.length} 项调整</span>
            </div>

            <ul className="space-y-1.5">
              {group.items.map((item, index) => {
                const up = isUpgrade(item.from, item.to);
                const fromTier = TIER_INFO[item.from];
                const toTier = TIER_INFO[item.to];
                const position = POSITION_LABELS[item.position as Position];

                return (
                  <li
                    key={`${item.date}-${item.player}-${item.position}-${index}`}
                    className={`flex flex-wrap items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs ${
                      up
                        ? 'border-emerald-500/25 bg-emerald-500/[0.06]'
                        : 'border-rose-500/25 bg-rose-500/[0.06]'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        up
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {up ? '↑' : '↓'}
                    </span>

                    <span className="font-medium text-gray-100">{item.player}</span>

                    <span className="rounded border border-white/10 px-1 py-0.5 text-[10px] text-gray-400">
                      {position?.zh ?? item.position}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <span className="text-gray-500">{fromTier.label}</span>
                      <span className={up ? 'text-emerald-400' : 'text-rose-400'}>
                        {up ? '→' : '→'}
                      </span>
                      <span
                        className={`font-semibold ${
                          up ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {toTier.icon} {toTier.label}
                      </span>
                    </span>

                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                        up
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : 'bg-rose-500/15 text-rose-300'
                      }`}
                    >
                      {up ? '升级' : '降级'}
                    </span>

                    {item.note && (
                      <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-300">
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
    </section>
  );
}
