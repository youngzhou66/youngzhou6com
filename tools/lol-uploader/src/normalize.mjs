/**
 * 把 LCU 的原始对局详情归一化成本项目自定义的 payload。
 *
 * LCU 各版本字段略有差异（summonerName 有时在顶层、有时在 player 下），
 * 这里都做兜底，尽量不因为版本变化整局报废。
 */

function pickName(participant) {
  return (
    participant?.player?.summonerName ||
    participant?.summonerName ||
    participant?.player?.gameName ||
    participant?.riotIdGameName ||
    ''
  ).trim();
}

function pickPosition(participant) {
  const raw =
    participant?.teamPosition ||
    participant?.individualPosition ||
    participant?.timeline?.lane ||
    '';
  const upper = String(raw).toUpperCase();

  // LCU 自定义对局经常给 "INVALID"/空值，这时按空处理
  if (!upper || upper === 'INVALID' || upper === 'NONE') return '';
  if (upper === 'BOTTOM') return 'BOTTOM';
  if (upper === 'UTILITY') return 'UTILITY';

  return upper;
}


/** 从 LCU 的 stats 里推导表现徽章（前端按 key 渲染） */
function deriveBadges(p) {
  const badges = [];
  if (statOf(p, 'tripleKills') > 0) badges.push('kill3');
  if (statOf(p, 'quadraKills') > 0) badges.push('kill4');
  if (statOf(p, 'pentaKills') > 0) badges.push('kill5');
  if (statOf(p, 'largestKillingSpree') >= 8) badges.push('god');
  if (statOf(p, 'firstBloodKill') > 0) badges.push('firstBlood');
  return badges;
}

/** 从 detail.teams[].bans 提取双方 BAN（championId <= 0 表示空 ban 位） */
function extractBans(detail) {
  const bans = [];
  const teams = Array.isArray(detail?.teams) ? detail.teams : [];

  for (const team of teams) {
    const teamId = Number(team?.teamId);
    if (teamId !== 100 && teamId !== 200) continue;

    const list = Array.isArray(team?.bans) ? team.bans : [];
    for (const ban of list) {
      const championId = Number(ban?.championId ?? 0);
      if (!Number.isFinite(championId) || championId <= 0) continue;

      const pickTurn = Number(ban?.pickTurn ?? 0);
      bans.push({ teamId, championId, ...(pickTurn > 0 ? { pickTurn } : {}) });
    }
  }

  return bans;
}
function statOf(participant, key) {
  const value = participant?.stats?.[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

function teamOf(participant, index) {
  const teamId = participant?.teamId;
  if (teamId === 100 || teamId === 200) return teamId;
  return index < 5 ? 100 : 200;
}

/**
 * @param {any} detail LCU 返回的单局详情
 * @param {Record<string,string>} nameMap 召唤师名 -> 站内玩家名
 */
export function normalizeMatch(detail, nameMap = {}) {
  const participantsRaw = detail?.participants ?? [];
  if (!Array.isArray(participantsRaw) || participantsRaw.length === 0) {
    throw new Error('这局没有参与者数据（可能还没同步完，稍后重试）');
  }

  // 胜方：优先从 teams 里取，取不到就用第一个 win=true 的队伍
  let winningTeam = 0;
  const teams = detail?.teams ?? [];
  for (const team of teams) {
    const win = team?.win ?? team?.isWinningTeam;
    if (win === 'Win' || win === true) {
      winningTeam = Number(team.teamId);
      break;
    }
  }

  const participants = participantsRaw.map((p, index) => {
    const summonerName = pickName(p) || `玩家${index + 1}`;
    const cs = statOf(p, 'totalMinionsKilled') + statOf(p, 'neutralMinionsKilled');
    const win = Boolean(p?.stats?.win);

    if (!winningTeam && win) winningTeam = teamOf(p, index);

    return {
      summonerName,
      playerName: nameMap[summonerName] || summonerName,
      teamId: teamOf(p, index),
      position: pickPosition(p),
      championId: p?.championId ?? undefined,
      championName: p?.championName ?? undefined,
      win,
      kills: statOf(p, 'kills'),
      deaths: statOf(p, 'deaths'),
      assists: statOf(p, 'assists'),
      cs,
      gold: statOf(p, 'goldEarned'),
      damageToChampions: statOf(p, 'totalDamageDealtToChampions'),
      damageTaken: statOf(p, 'totalDamageTaken'),
      visionScore: statOf(p, 'visionScore'),
      wardsPlaced: statOf(p, 'wardsPlaced'),
      wardsKilled: statOf(p, 'wardsKilled'),
      items: [0, 1, 2, 3, 4, 5, 6]
        .map((slot) => p?.stats?.[`item${slot}`])
        .filter((id) => typeof id === 'number' && id > 0),
      spells: [p?.spell1Id, p?.spell2Id].filter((id) => typeof id === 'number' && id > 0),
      perks: p?.perks?.perkIds ? { perkIds: p.perks.perkIds } : undefined,
      badges: deriveBadges(p),
    };
  });

  if (!winningTeam) winningTeam = 100;

  return {
    gameId: detail?.gameId,
    queueId: detail?.queueId ?? 0,
    mode: detail?.gameMode ?? '',
    patch:
      typeof detail?.gameVersion === 'string'
        ? detail.gameVersion.split('.').slice(0, 2).join('.')
        : '',
    playedAt: new Date(detail?.gameCreation ?? Date.now()).toISOString(),
    durationSec: Math.round(detail?.gameDuration ?? 0),
    winningTeam,
    bans: extractBans(detail),
    participants,
  };
}
