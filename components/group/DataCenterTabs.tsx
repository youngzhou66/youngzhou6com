'use client';

import { useState } from 'react';
import type { GameMode } from '@/lib/grouping/haidou';
import {
  ChartIcon,
  DiceIcon,
  HistoryIcon,
  LayersIcon,
} from '@/components/ui/Icons';
import DiceStatsSection from './DiceStatsSection';
import GameStatsSection from './GameStatsSection';
import GroupHistorySection from './GroupHistorySection';
import TierTable from './TierTable';

type TabKey = 'history' | 'stats' | 'dice' | 'tiers';

interface DataCenterTabsProps {
  gameMode?: GameMode;
  historyRefresh: number;
  gameStatsRefresh: number;
  isAdmin: boolean;
  onSettled: () => void;
}

export default function DataCenterTabs({
  gameMode = 'rift',
  historyRefresh,
  gameStatsRefresh,
  isAdmin,
  onSettled,
}: DataCenterTabsProps) {
  const isHaidou = gameMode === 'haidou';
  const [activeTab, setActiveTab] = useState<TabKey>('history');

  const tabs: { key: TabKey; label: string; icon: JSX.Element }[] = isHaidou
    ? [
        { key: 'history', label: '海斗历史', icon: <HistoryIcon size={14} /> },
        { key: 'stats', label: '海斗统计', icon: <ChartIcon size={14} /> },
        { key: 'tiers', label: '海斗档次表', icon: <LayersIcon size={14} /> },
      ]
    : [
        { key: 'history', label: '分组历史', icon: <HistoryIcon size={14} /> },
        { key: 'stats', label: '对局统计', icon: <ChartIcon size={14} /> },
        { key: 'dice', label: '抽签数据', icon: <DiceIcon size={14} /> },
        { key: 'tiers', label: '档次对照表', icon: <LayersIcon size={14} /> },
      ];

  return (
    <section id="data-center" className="scroll-mt-20">
      <div
        id="group-history"
        className="section-panel overflow-hidden scroll-mt-20"
      >
        {/* 顶部数据中心切换条 */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c89b3c]/15 bg-[#080b12]/60 px-4 py-3 sm:px-5">
          <div>
            <div className="esports-kicker">
              {isHaidou ? 'HAIDOU ARCHIVE' : 'MATCH ARCHIVE & ANALYTICS'}
            </div>
            <h2 className="font-display mt-0.5 text-base text-[#f5f0e6] sm:text-lg">
              {isHaidou ? '海斗数据中心' : '内战数据中心'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="数据中心分类"
            className="glass-inset flex flex-wrap gap-1 rounded-lg p-1"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs transition-colors ${
                    active
                      ? 'bg-[#c89b3c]/20 font-semibold text-[#f3e4bc] ring-1 ring-inset ring-[#c89b3c]/45'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <span className={active ? 'text-[#e6c678]' : 'text-slate-500'}>
                    {tab.icon}
                  </span>
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 内容区（内嵌无额外外框叠加） */}
        <div className="p-4 sm:p-5">
          {activeTab === 'history' && (
            <GroupHistorySection
              embedded
              gameMode={gameMode}
              refreshKey={historyRefresh}
              isAdmin={isAdmin}
              onSettled={onSettled}
            />
          )}
          {activeTab === 'stats' && (
            <GameStatsSection
              embedded
              gameMode={gameMode}
              refreshKey={gameStatsRefresh}
            />
          )}
          {activeTab === 'dice' && !isHaidou && (
            <DiceStatsSection embedded refreshKey={gameStatsRefresh} />
          )}
          {activeTab === 'tiers' && <TierTable embedded gameMode={gameMode} />}
        </div>
      </div>
    </section>
  );
}
