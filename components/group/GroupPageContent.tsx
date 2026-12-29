'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import {
  PLAYERS as BASE_PLAYERS,
  type Player,
  type Position,
  type TierKey,
} from '@/data/players';
import { championDrawErrorText } from '@/lib/champions/constants';
import { drawChampionAssignments } from '@/lib/champions/draw';
import type { ChampionDraws, ChampionPoolMode } from '@/lib/champions/types';
import { normalizeTags } from '@/lib/players/tags';
import {
  loadCustomPlayers,
  sanitizePlayerName,
  saveCustomPlayers,
  validateNewPlayerName,
} from '@/lib/players/storage';
import {
  DEFAULT_ELO_THRESHOLD,
  TEAM_NAMES,
} from '@/lib/grouping/constants';
import {
  generateBalancedGroups,
  generateRandomGroups,
} from '@/lib/grouping/generate';
import { shuffle } from '@/lib/grouping/random';
import type {
  LockedPositions,
  PairConstraint,
  PairConstraintType,
  SortMode,
  Team,
} from '@/lib/grouping/types';
import { postGroupSession } from '@/lib/grouping/remote';
import {
  adminLogin,
  clearAdminToken,
  readAdminToken,
} from '@/lib/grouping/admin';
import { SHOW_INTERNAL_STATS } from '@/lib/features';
import { ChartIcon, XIcon } from '@/components/ui/Icons';
import AlgorithmModal from './AlgorithmModal';
import AnnouncementModal from './AnnouncementModal';
import ArenaBanner from './ArenaBanner';
import ChampionPoolModal from './ChampionPoolModal';
import DataCenterTabs from './DataCenterTabs';
import GroupSettings from './GroupSettings';
import PairConstraintEditor from './PairConstraintEditor';
import PlayerSelector from './PlayerSelector';
import PositionLockEditor from './PositionLockEditor';
import StatsPanel from './StatsPanel';
import TeamResult from './TeamResult';

/** 当前版本：改了版本号，版本公告会重新弹一次 */
const APP_VERSION = '2.6.0';
const ANNOUNCEMENT_SEEN_KEY = 'lol:announcement-seen';

export default function GroupPageContent() {
  const [customPlayers, setCustomPlayers] = useState<Player[]>([]);
  const [addPlayerError, setAddPlayerError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [lockedPositions, setLockedPositions] = useState<LockedPositions>({});
  const [pairConstraints, setPairConstraints] = useState<PairConstraint[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [teams, setTeams] = useState<Team[] | null>(null);
  const [championPoolMode, setChampionPoolMode] =
    useState<ChampionPoolMode>('all');
  const [championDraws, setChampionDraws] = useState<ChampionDraws>({});
  const [heroCountPerPlayer, setHeroCountPerPlayer] = useState(2);
  const [showChampionPool, setShowChampionPool] = useState(false);
  const [championDrawError, setChampionDrawError] = useState<string | null>(
    null
  );
  const [sortMode, setSortMode] = useState<SortMode>('balanced');
  const [threshold, setThreshold] = useState(DEFAULT_ELO_THRESHOLD);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAlgorithm, setShowAlgorithm] = useState(false);
  const [historyRefresh, setHistoryRefresh] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState<string | null>(null);
  const [adminBusy, setAdminBusy] = useState(false);
  const [gameStatsRefresh, setGameStatsRefresh] = useState(0);
  const [showAnnouncement, setShowAnnouncement] = useState(false);

  const [newPlayerName, setNewPlayerName] = useState('');
  const [newPlayerTiers, setNewPlayerTiers] = useState<
    Record<Position, TierKey>
  >({
    top: 'npc',
    jungle: 'npc',
    mid: 'npc',
    adc: 'npc',
    support: 'npc',
  });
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

  useEffect(() => {
    try {
      const seen = window.localStorage.getItem(ANNOUNCEMENT_SEEN_KEY);
      if (seen !== APP_VERSION) setShowAnnouncement(true);
    } catch {
      setShowAnnouncement(true);
    }
  }, []);

  function closeAnnouncement() {
    setShowAnnouncement(false);
    try {
      window.localStorage.setItem(ANNOUNCEMENT_SEEN_KEY, APP_VERSION);
    } catch {
      /* 隐私模式下忽略 */
    }
  }

  const updateCustomPlayers = useCallback((next: Player[]) => {
    setCustomPlayers(next);
    saveCustomPlayers(next);
  }, []);

  const togglePlayer = (name: string) => {
    if (selected.includes(name)) {
      setSelected(selected.filter((selectedName) => selectedName !== name));
      const nextLockedPositions = { ...lockedPositions };
      delete nextLockedPositions[name];
      setLockedPositions(nextLockedPositions);
      setPairConstraints((current) =>
        current.filter(
          (constraint) =>
            constraint.playerA !== name && constraint.playerB !== name
        )
      );
    } else {
      setSelected([...selected, name]);
      setLockedPositions({ ...lockedPositions, [name]: [] });
    }
    setTeams(null);
  };

  const togglePosition = (name: string, position: Position) => {
    const current = lockedPositions[name] || [];
    const next = current.includes(position)
      ? current.filter((lockedPosition) => lockedPosition !== position)
      : [...current, position];
    setLockedPositions({ ...lockedPositions, [name]: next });
  };

  const handleGenerate = useCallback(() => {
    if (selected.length !== 10) return;

    const picked = allPlayers.filter((player) =>
      selected.includes(player.name)
    );
    const result =
      sortMode === 'balanced'
        ? generateBalancedGroups(
            picked,
            lockedPositions,
            threshold,
            pairConstraints
          )
        : generateRandomGroups(picked, lockedPositions, pairConstraints);

    const championAssignments = drawChampionAssignments(
      [...result.team1, ...result.team2],
      championPoolMode,
      heroCountPerPlayer
    );

    if (championAssignments) {
      setChampionDraws(championAssignments);
      setChampionDrawError(null);
    } else {
      setChampionDraws({});
      setChampionDrawError(championDrawErrorText(heroCountPerPlayer));
    }

    const rawElo1 = result.team1.reduce((sum, p) => sum + p.rawElo, 0);
    const rawElo2 = result.team2.reduce((sum, p) => sum + p.rawElo, 0);
    const weightedElo1 = result.team1.reduce((sum, p) => sum + p.weightedElo, 0);
    const weightedElo2 = result.team2.reduce((sum, p) => sum + p.weightedElo, 0);

    setTeams([
      {
        name: TEAM_NAMES[0].zh,
        color: TEAM_NAMES[0].color,
        players: result.team1,
        totalRawElo: rawElo1,
        totalWeightedElo: weightedElo1,
      },
      {
        name: TEAM_NAMES[1].zh,
        color: TEAM_NAMES[1].color,
        players: result.team2,
        totalRawElo: rawElo2,
        totalWeightedElo: weightedElo2,
      },
    ]);

    if (result.team1.length > 0) {
      const championsOf = (name: string) =>
        (championAssignments?.[name] ?? []).map((champion) => ({
          key: champion.key,
          name: champion.name,
        }));

      void postGroupSession({
        createdAt: new Date().toISOString(),
        mode: sortMode,
        threshold,
        diff: Math.abs(weightedElo1 - weightedElo2),
        blue: result.team1.map((entry) => ({
          name: entry.player.name,
          position: entry.position,
          tier: entry.tier,
          weightElo: entry.weightedElo,
          champions: championsOf(entry.player.name),
        })),
        red: result.team2.map((entry) => ({
          name: entry.player.name,
          position: entry.position,
          tier: entry.tier,
          weightElo: entry.weightedElo,
          champions: championsOf(entry.player.name),
        })),
      }).then((ok) => {
        if (ok) setTimeout(() => setHistoryRefresh((value) => value + 1), 400);
      });
    }
  }, [
    selected,
    sortMode,
    lockedPositions,
    threshold,
    allPlayers,
    championPoolMode,
    heroCountPerPlayer,
    pairConstraints,
  ]);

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

  const rerollChampions = () => {
    if (
      !teams ||
      teams[0].players.length !== 5 ||
      teams[1].players.length !== 5
    ) {
      return;
    }

    const drawnPlayers = [...teams[0].players, ...teams[1].players];
    const nextDraw = drawChampionAssignments(
      drawnPlayers,
      championPoolMode,
      heroCountPerPlayer
    );

    if (nextDraw) {
      setChampionDraws(nextDraw);
      setChampionDrawError(null);

      const toEntries = (list: (typeof teams)[0]['players']) =>
        list.map((entry) => ({
          name: entry.player.name,
          position: entry.position,
          tier: entry.tier,
          weightElo: entry.weightedElo,
          champions: (nextDraw[entry.player.name] ?? []).map((champion) => ({
            key: champion.key,
            name: champion.name,
          })),
        }));

      void postGroupSession({
        createdAt: new Date().toISOString(),
        mode: sortMode,
        threshold,
        diff: Math.abs(teams[0].totalWeightedElo - teams[1].totalWeightedElo),
        isReroll: true,
        blue: toEntries(teams[0].players),
        red: toEntries(teams[1].players),
      }).then((id) => {
        if (id) setTimeout(() => setHistoryRefresh((value) => value + 1), 400);
      });
    } else {
      setChampionDraws({});
      setChampionDrawError(championDrawErrorText(heroCountPerPlayer));
    }
  };

  const changeChampionPoolMode = (mode: ChampionPoolMode) => {
    setChampionPoolMode(mode);

    if (
      teams &&
      teams[0].players.length === 5 &&
      teams[1].players.length === 5
    ) {
      const drawnPlayers = [...teams[0].players, ...teams[1].players];
      const nextDraw = drawChampionAssignments(
        drawnPlayers,
        mode,
        heroCountPerPlayer
      );
      if (nextDraw) {
        setChampionDraws(nextDraw);
        setChampionDrawError(null);
      } else {
        setChampionDraws({});
        setChampionDrawError(championDrawErrorText(heroCountPerPlayer));
      }
    }
  };

  const changeHeroCountPerPlayer = (count: number) => {
    setHeroCountPerPlayer(count);

    if (
      teams &&
      teams[0].players.length === 5 &&
      teams[1].players.length === 5
    ) {
      const drawnPlayers = [...teams[0].players, ...teams[1].players];
      const nextDraw = drawChampionAssignments(
        drawnPlayers,
        championPoolMode,
        count
      );
      if (nextDraw) {
        setChampionDraws(nextDraw);
        setChampionDrawError(null);
      } else {
        setChampionDraws({});
        setChampionDrawError(championDrawErrorText(count));
      }
    }
  };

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
    setLockedPositions({});
    setPairConstraints([]);
    setShowAdvanced(false);
    setTeams(null);
  };

  const randomSelect = () => {
    const shuffled = shuffle(allPlayers);
    const selectedNames = shuffled.slice(0, 10).map((player) => player.name);
    const nextLockedPositions: LockedPositions = {};
    selectedNames.forEach((name) => {
      nextLockedPositions[name] = [];
    });

    setSelected(selectedNames);
    setLockedPositions(nextLockedPositions);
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
      positions: { ...newPlayerTiers },
      ...(tags.length > 0 ? { tags } : {}),
    };

    updateCustomPlayers([...customPlayers, newPlayer]);
    setNewPlayerName('');
    setNewPlayerTiers({
      top: 'npc',
      jungle: 'npc',
      mid: 'npc',
      adc: 'npc',
      support: 'npc',
    });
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
    setLockedPositions((current) => {
      const next = { ...current };
      names.forEach((name) => delete next[name]);
      return next;
    });
    setPairConstraints((current) =>
      current.filter(
        (constraint) =>
          !removed.has(constraint.playerA) && !removed.has(constraint.playerB)
      )
    );
    setChampionDraws((current) => {
      const next = { ...current };
      names.forEach((name) => delete next[name]);
      return next;
    });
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

  return (
    <div className="min-h-screen">
      <div className="aurora-bg" />

      <div className="relative flex min-h-screen flex-col">
        <ArenaBanner
          mode="rift"
          isAdmin={isAdmin}
          onShowAlgorithm={() => setShowAlgorithm(true)}
          onShowAnnouncement={() => setShowAnnouncement(true)}
          onShowAdmin={() => setShowAdminLogin(true)}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-3 py-5 sm:px-6 lg:px-8">
          {/* 双栏开黑工作台：左名册 + 右粘性开黑大厅 */}
          <section className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_350px] xl:grid-cols-[minmax(0,1fr)_372px]">
            <div className="glass p-4 sm:p-5">
              <PlayerSelector
                allPlayers={allPlayers}
                customPlayers={customPlayers}
                selected={selected}
                showAddForm={showAddForm}
                newPlayerName={newPlayerName}
                newPlayerTiers={newPlayerTiers}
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
                onNewPlayerTierChange={(position, tier) =>
                  setNewPlayerTiers({ ...newPlayerTiers, [position]: tier })
                }
                onNewPlayerTagsChange={setNewPlayerTags}
                onAddCustomPlayer={addCustomPlayer}
                onRemoveCustomPlayer={(name) => removeCustomPlayers([name])}
                onClearCustomPlayers={() =>
                  removeCustomPlayers(customPlayers.map((p) => p.name))
                }
                onSearchQueryChange={setSearchQuery}
              />

              {SHOW_INTERNAL_STATS && <StatsPanel />}
            </div>

            <GroupSettings
              selected={selected}
              lockedPositions={lockedPositions}
              pairConstraintCount={pairConstraints.length}
              sortMode={sortMode}
              threshold={threshold}
              championPoolMode={championPoolMode}
              heroCountPerPlayer={heroCountPerPlayer}
              showAdvanced={showAdvanced}
              onRemoveSelected={togglePlayer}
              onToggleAdvanced={() => setShowAdvanced((v) => !v)}
              onSortModeChange={setSortMode}
              onThresholdChange={setThreshold}
              onChampionPoolModeChange={changeChampionPoolMode}
              onHeroCountChange={changeHeroCountPerPlayer}
              onShowChampionPool={() => setShowChampionPool(true)}
              onGenerate={handleGenerate}
            />
          </section>

          {/* 可展开的高级约束工作区（位置锁定 + 同队约束） */}
          <AnimatePresence>
            {showAdvanced && selected.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-5"
              >
                <PositionLockEditor
                  players={selectedPlayers}
                  lockedPositions={lockedPositions}
                  onTogglePosition={togglePosition}
                />
                {selectedPlayers.length >= 2 && (
                  <PairConstraintEditor
                    players={selectedPlayers}
                    constraints={pairConstraints}
                    onAddConstraint={addPairConstraint}
                    onRemoveConstraint={removePairConstraint}
                  />
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* 核心高光：LCK 赛事对称对位转播板 */}
          <TeamResult
            teams={teams}
            championDraws={championDraws}
            championDrawError={championDrawError}
            championPoolMode={championPoolMode}
            threshold={threshold}
            resultRef={resultRef}
            onRerollChampions={rerollChampions}
          />

          {/* 底部数据中心（历史 / 统计 / 抽签数据 / 档次对照表统一收敛） */}
          <DataCenterTabs
            gameMode="rift"
            historyRefresh={historyRefresh}
            gameStatsRefresh={gameStatsRefresh}
            isAdmin={isAdmin}
            onSettled={() => setGameStatsRefresh((value) => value + 1)}
          />
        </main>

        <footer className="mx-auto mt-8 flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-[#c89b3c]/15 px-3 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          <span className="tnum">LOL 智能分组 · v{APP_VERSION}</span>
          <div className="flex flex-wrap items-center gap-4">
            {SHOW_INTERNAL_STATS && (
              <Link
                href="/stats"
                className="inline-flex items-center gap-1 text-[#e6c678] hover:text-[#f3e4bc]"
              >
                <ChartIcon size={13} />
                内战战绩
              </Link>
            )}
            <button
              onClick={() => setShowAnnouncement(true)}
              className="hover:text-[#e6c678]"
            >
              版本公告
            </button>
            <button
              onClick={() => setShowAlgorithm(true)}
              className="hover:text-[#e6c678]"
            >
              算法原理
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

      {/* 管理员登录弹窗 */}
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
                  登录后可在「分组历史」里结算每场抽签输赢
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

      <AlgorithmModal
        isOpen={showAlgorithm}
        onClose={() => setShowAlgorithm(false)}
      />
      <ChampionPoolModal
        isOpen={showChampionPool}
        championPoolMode={championPoolMode}
        onClose={() => setShowChampionPool(false)}
      />
      <AnnouncementModal isOpen={showAnnouncement} onClose={closeAnnouncement} />
    </div>
  );
}
