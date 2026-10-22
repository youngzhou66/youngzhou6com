'use client';

import { useState } from 'react';
import StatsBoard from '@/components/stats/StatsBoard';

/**
 * 主页里的可折叠战绩区（海克斯风）：
 * - 默认折叠，展开才挂载 StatsBoard 并请求后端（首屏零开销）
 * - 放在「分组与英雄设置」上方，不打断"选人 → 设置 → 分组"的主流程
 */
export default function StatsPanel() {
  const [open, setOpen] = useState(false);

  return (
    <div className="hex-panel mt-4">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left"
      >
        <span className="flex items-center gap-2">
          <span className="hex-tech text-xs" style={{ color: 'var(--hex-gold)' }}>
            ◆
          </span>
          <span className="hex-title text-sm">内战战绩</span>
          <span className="hex-label hidden sm:inline">选手看板 · 战绩看板</span>
        </span>

        <span className="hex-label flex items-center gap-1.5">
          {open ? '收起' : '展开'}
          <span
            className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            style={{ color: 'var(--hex-gold)' }}
          >
            ▾
          </span>
        </span>
      </button>

      {open && (
        <div
          className="border-t px-3 py-3"
          style={{ borderColor: 'rgba(200,155,60,.15)' }}
        >
          <StatsBoard variant="panel" />
        </div>
      )}
    </div>
  );
}
