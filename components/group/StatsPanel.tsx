'use client';

import { useState } from 'react';
import StatsBoard from '@/components/stats/StatsBoard';

/**
 * 主页里的可折叠战绩区：
 * - 默认折叠（不请求后端，首屏零开销）
 * - 展开后才挂载 StatsBoard，才开始拉数据
 * - 放在「分组与英雄设置」上方，不打断"选人 → 设置 → 分组"的主流程
 */
export default function StatsPanel() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left"
      >
        <span className="flex items-center gap-2 text-sm font-medium text-gray-300">
          <span>📊</span>
          <span>内战战绩</span>
          <span className="hidden text-[11px] font-normal text-gray-500 sm:inline">
            选手看板 · 战绩看板
          </span>
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-gray-500">
          {open ? '收起' : '展开'}
          <span
            className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          >
            ⌄
          </span>
        </span>
      </button>

      {open && (
        <div className="border-t border-white/10 px-3 py-3">
          <StatsBoard variant="panel" />
        </div>
      )}
    </div>
  );
}
