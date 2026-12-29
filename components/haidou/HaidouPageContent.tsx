'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  DEFAULT_HAIDOU_TIER,
  PLAYERS as BASE_PLAYERS,
  type Player,
  type Position,
  type TierKey,
} from '@/data/players';
import { DEFAULT_ELO_THRESHOLD } from '@/lib/grouping/constants';
import {
  adminLogin,
  clearAdminToken,
  readAdminToken,
} from '@/lib/grouping/admin';
import {
  buildHaidouTeams,
  generateHaidouBalancedGroups,
  generateHaidouRandomGroups,
  type HaidouTeam,
} from '@/lib/grouping/haidou';
import { shuffle } from '@/lib/grouping/random';
import { postGroupSession } from '@/lib/grouping/remote';
import type {
  PairConstraint,
  PairConstraintType,
  SortMode,
} from '@/lib/grouping/types';
import {
  loadCustomPlayers,
  sanitizePlayerName,
  saveCustomPlayers,
  validateNewPlayerName,
} from '@/lib/players/storage';
import { normalizeTags } from '@/lib/players/tags';
import AnnouncementModal from '@/components/group/AnnouncementModal';
import ArenaBanner from '@/components/group/ArenaBanner';
import DataCenterTabs from '@/components/group/DataCenterTabs';
import PairConstraintEditor from '@/components/group/PairConstraintEditor';
import PlayerSelector from '@/components/group/PlayerSelector';
import { XIcon } from '@/components/ui/Icons';
import HaidouSettings from './HaidouSettings';
import HaidouTeamResult from './HaidouTeamResult';

const DEFAULT_POSITION_TIERS: Record<Position, TierKey> = {
  top: 'npc',
  jungle: 'npc',
  mid: 'npc',
  adc: 'npc',
  support: 'npc',
};

export default function HaidouPageContent() {
  const [customPlayers, setCustomPlayers] = useState<Player[]>([]);
  const [addPlayerError, setAddPlayerError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [pairConstraints, setPairConstraints] = useState<PairConstraint[]>([]);
  const [showConstraints, setShowConstraints] = useState(false);
  const [teams, setTeams] = useState<HaidouTeam[] | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>('balanced');
  const [threshold, setThreshold] = useState(DEFAULT_ELO_THRESHOLD);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(false);
  const [historyRefresh, setHistoryRefresh] = useState(0);
  const [gameStatsRefresh, setGameStatsRefresh] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState<string | null>(null);
  const [adminBusy, setAdminBusy] = useState(false);

  const [newPlayerName, setNewPlayerName] = useState('');
  const [newPlayerHaidouTier, setNewPlayerHaidouTier] = useState<TierKey>(
    DEFAULT_HAIDOU_TIER
  );
  const [newPlayerTags, setNewPlayerTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const resultRef = useRef<HTMLDivElement>(null);

  const allPlayers = useMemo(
    () => [...BASE_PLAYERS, ...customPlayers],
    [customPlayers]
  );
  const selectedPlayers = useMemo(
    () => allPlayers.filter((player) => selected.includes(player.name)),
    [allPlayers, selected]
  );

  useEffect(() => {
    setCustomPlayers(
      loadCustomPlayers(BASE_PLAYERS.map((player) => player.name))
    );
    setIsAdmin(Boolean(readAdminToken()));
  }, []);

  const updateCustomPlayers = useCallback((next: Player[]) => {
    setCustomPlayers(next);
    saveCustomPlayers(next);
  }, []);

  const togglePlayer = (name: string) => {
    if (selected.includes(name)) {
      setSelected(selected.filter((selectedName) => selectedName !== name));
      setPairConstraints((current) =>
        current.filter(
          (constraint) =>
            constraint.playerA !== name && constraint.playerB !== name
        )
      );
    } else {
      setSelected([...selected, name]);
    }
    setTeams(null);
  };

  const handleGenerate = useCallback(() => {
    if (selected.length !== 10) return;

    const picked = allPlayers.filter((player) =>
      selected.includes(player.name)
    );
    const result =
      sortMode === 'balanced'
        ? generateHaidouBalancedGroups(picked, threshold, pairConstraints)
        : generateHaidouRandomGroups(picked, pairConstraints);

    const nextTeams = buildHaidouTeams(result);
    setTeams(nextTeams);

    if (result.blue.length === 5 && result.red.length === 5) {
      void postGroupSession({
        createdAt: new Date().toISOString(),
        gameMode: 'haidou',
        mode: sortMode,
        threshold,
        diff: Math.abs(nextTeams[0].totalElo - nextTeams[1].totalElo),
        blue: result.blue.map((entry) => ({
          name: entry.player.name,
          position: 'any',
          tier: entry.tier,
          weightElo: entry.elo,
          champions: [],
        })),
        red: result.red.map((entry) => ({
          name: entry.player.name,
          position: 'any',
          tier: entry.tier,
          weightElo: entry.elo,
          champions: [],
        })),
      }).then((ok) => {
        if (ok) setTimeout(() => setHistoryRefresh((value) => value + 1), 400);
      });
    }
  }, [selected, allPlayers, sortMode, threshold, pairConstraints]);

  useEffect(() => {
    if (!teams || !resultRef.current) return;

    const timeoutId = window.setTimeout(() => {
      resultRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 100);

    return () => window.clearTimeout(timeoutId);
  }, [teams]);

  const clearAll = () => {
    setSelected([]);
    setPairConstraints([]);
    setShowConstraints(false);
    setTeams(null);
  };

  const randomSelect = () => {
    const names = shuffle(allPlayers)
      .slice(0, 10)
      .map((player) => player.name);

    setSelected(names);
    setPairConstraints([]);
    setTeams(null);
  };

  const addCustomPlayer = () => {
    const error = validateNewPlayerName(
      newPlayerName,
      allPlayers.map((player) => player.name)
    );
    if (error) {
      setAddPlayerError(error);
      return;
    }

    const tags = normalizeTags(newPlayerTags);
    const newPlayer: Player = {
      name: sanitizePlayerName(newPlayerName),
      positions: { ...DEFAULT_POSITION_TIERS },
      haidouTier: newPlayerHaidouTier,
      ...(tags.length > 0 ? { tags } : {}),
    };

    updateCustomPlayers([...customPlayers, newPlayer]);
    setNewPlayerName('');
    setNewPlayerHaidouTier(DEFAULT_HAIDOU_TIER);
    setNewPlayerTags([]);
    setAddPlayerError(null);
    setShowAddForm(false);
  };

  const removeCustomPlayers = (names: string[]) => {
    if (names.length === 0) return;

    const removed = new Set(names);
    updateCustomPlayers(
      customPlayers.filter((player) => !removed.has(player.name))
    );
    setSelected((current) => current.filter((name) => !removed.has(name)));
    setPairConstraints((current) =>
      current.filter(
        (constraint) =>
          !removed.has(constraint.playerA) && !removed.has(constraint.playerB)
      )
    );
    setTeams(null);
  };

  const addPairConstraint = (
    playerA: string,
    playerB: string,
    type: PairConstraintType
  ) => {
    if (playerA === playerB) return;

    setPairConstraints((current) => [
      ...current.filter(
        (constraint) =>
          !(
            (constraint.playerA === playerA && constraint.playerB === playerB) ||
            (constraint.playerA === playerB && constraint.playerB === playerA)
          )
      ),
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        playerA,
        playerB,
        type,
      },
    ]);
    setTeams(null);
  };

  const removePairConstraint = (id: string) => {
    setPairConstraints((current) =>
      current.filter((constraint) => constraint.id !== id)
    );
    setTeams(null);
  };

  async function handleAdminLogin() {
    if (!adminPassword.trim()) return;
    setAdminBusy(true);
    setAdminError(null);

    const ok = await adminLogin(adminPassword.trim());
    setAdminBusy(false);

    if (ok) {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setAdminPassword('');
    } else {
      setAdminError('密码不对，或后端还没配置 ADMIN_PASSWORD');
    }
  }

  function handleAdminLogout() {
    clearAdminToken();
    setIsAdmin(false);
    setShowAdminLogin(false);
  }

  return (
    <div className="min-h-screen">
      <div className="aurora-bg" />

      <div className="relative flex min-h-screen flex-col">
        <ArenaBanner
          mode="haidou"
          isAdmin={isAdmin}
          onShowAnnouncement={() => setShowAnnouncement(true)}
          onShowAdmin={() => setShowAdminLogin(true)}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-3 py-5 sm:px-6 lg:px-8">
          <section className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_350px] xl:grid-cols-[minmax(0,1fr)_372px]">
            <div className="glass p-4 sm:p-5">
              <PlayerSelector
                gameMode="haidou"
                allPlayers={allPlayers}
                customPlayers={customPlayers}
                selected={selected}
                showAddForm={showAddForm}
                newPlayerName={newPlayerName}
                newPlayerTiers={DEFAULT_POSITION_TIERS}
                newPlayerHaidouTier={newPlayerHaidouTier}
                newPlayerTags={newPlayerTags}
                addPlayerError={addPlayerError}
                searchQuery={searchQuery}
                onTogglePlayer={togglePlayer}
                onRandomSelect={randomSelect}
                onClearAll={clearAll}
                onToggleAddForm={() => setShowAddForm(!showAddForm)}
                onNewPlayerNameChange={(value) => {
                  setNewPlayerName(value);
                  setAddPlayerError(null);
                }}
                onNewPlayerTierChange={() => {}}
                onNewPlayerHaidouTierChange={setNewPlayerHaidouTier}
                onNewPlayerTagsChange={setNewPlayerTags}
                onAddCustomPlayer={addCustomPlayer}
                onRemoveCustomPlayer={(name) => removeCustomPlayers([name])}
                onClearCustomPlayers={() =>
                  removeCustomPlayers(customPlayers.map((p) => p.name))
                }
                onSearchQueryChange={setSearchQuery}
              />
            </div>

            <HaidouSettings
              selected={selected}
              pairConstraintCount={pairConstraints.length}
              sortMode={sortMode}
              threshold={threshold}
              showConstraints={showConstraints}
              onRemoveSelected={togglePlayer}
              onToggleConstraints={() => setShowConstraints((v) => !v)}
              onSortModeChange={setSortMode}
              onThresholdChange={setThreshold}
              onGenerate={handleGenerate}
            />
          </section>

          <AnimatePresence>
            {showConstraints && selectedPlayers.length >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <PairConstraintEditor
                  players={selectedPlayers}
                  constraints={pairConstraints}
                  onAddConstraint={addPairConstraint}
                  onRemoveConstraint={removePairConstraint}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <HaidouTeamResult
            teams={teams}
            threshold={threshold}
            resultRef={resultRef}
          />

          <DataCenterTabs
            gameMode="haidou"
            historyRefresh={historyRefresh}
            gameStatsRefresh={gameStatsRefresh}
            isAdmin={isAdmin}
            onSettled={() => setGameStatsRefresh((value) => value + 1)}
          />
        </main>

        <footer className="mx-auto mt-8 flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-[#c89b3c]/15 px-3 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          <span className="tnum">海斗智能分组 · 独立战绩库</span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => setShowAnnouncement(true)}
              className="hover:text-[#e6c678]"
            >
              版本公告
            </button>
            <button
              onClick={() => setShowAdminLogin(true)}
              className="hover:text-[#e6c678]"
            >
              {isAdmin ? '退出管理员' : '管理员登录'}
            </button>
          </div>
        </footer>
      </div>

      {showAdminLogin && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setShowAdminLogin(false)}
        >
          <div
            className="glass-strong w-full max-w-sm rounded-2xl p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg text-[#f5f0e6]">
                  管理员登录
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  登录后可在「海斗历史」里结算每场输赢（与峡谷共用登录态）
                </p>
              </div>
              <button
                onClick={() => setShowAdminLogin(false)}
                aria-label="关闭登录弹窗"
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <XIcon size={16} />
              </button>
            </div>

            {isAdmin ? (
              <div className="mt-4 space-y-3">
                <p className="text-xs text-emerald-300">
                  已登录，token 有效 7 天
                </p>
                <button
                  onClick={handleAdminLogout}
                  className="w-full rounded-lg border border-slate-400/20 py-2 text-sm text-slate-200 hover:border-rose-400/45 hover:text-rose-300"
                >
                  退出登录
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(event) => {
                    setAdminPassword(event.target.value);
                    setAdminError(null);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') void handleAdminLogin();
                  }}
                  placeholder="管理员密码"
                  className="glass-inset w-full px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#c89b3c]/60 focus:outline-none"
                />
                {adminError && (
                  <p className="text-xs text-rose-300">{adminError}</p>
                )}
                <button
                  onClick={() => void handleAdminLogin()}
                  disabled={adminBusy || !adminPassword.trim()}
                  className="btn-gold w-full rounded-lg py-2 text-sm"
                >
                  {adminBusy ? '登录中…' : '登录'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <AnnouncementModal
        isOpen={showAnnouncement}
        onClose={() => setShowAnnouncement(false)}
      />
    </div>
  );
}
