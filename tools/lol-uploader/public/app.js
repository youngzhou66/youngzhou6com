const $ = (selector) => document.querySelector(selector);

const state = {
  config: { apiBase: '', hasKey: false },
  games: [],
  current: null,
  uploaded: new Set(),
};

function setMessage(text, kind = '') {
  const el = $('#message');
  el.textContent = text;
  el.className = `message ${kind}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

async function api(path, options) {
  const res = await fetch(path, options);
  const data = await res.json().catch(() => ({}));

  if (!res.ok || data.ok === false) {
    throw new Error(data.error || `请求失败 HTTP ${res.status}`);
  }
  return data;
}

function positionLabel(position) {
  const map = {
    TOP: '上单',
    JUNGLE: '打野',
    MID: '中单',
    BOTTOM: 'AD',
    UTILITY: '辅助',
  };
  return map[position] || position || '—';
}

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

async function loadStatus() {
  try {
    const data = await api('/api/status');

    const clientBadge = $('#client-badge');
    if (data.client.online) {
      clientBadge.textContent = `客户端：在线（${data.client.phase}）`;
      clientBadge.className = 'badge ok';
    } else {
      clientBadge.textContent = '客户端：未连接';
      clientBadge.className = 'badge bad';
      setMessage(`读取客户端失败：${data.client.error}`, 'bad');
    }

    const backendBadge = $('#backend-badge');
    if (data.backend.apiBase && data.backend.hasKey) {
      backendBadge.textContent = '后端：已配置';
      backendBadge.className = 'badge ok';
    } else {
      backendBadge.textContent = '后端：未配置';
      backendBadge.className = 'badge';
    }

    state.config = data.backend;
    $('#api-base').value = data.backend.apiBase || '';
    $('#upload-key').placeholder = data.backend.hasKey
      ? '已保存（留空则不修改）'
      : '和后端 UPLOAD_KEY 一致';
    $('#config-hint').textContent = `配置文件：${data.configPath}`;

    // 已经配好后端地址和密钥时，把这块收起来，别让使用者以为要自己填
    const configCard = $('#config-card');
    if (configCard && !(data.backend.apiBase && data.backend.hasKey)) {
      configCard.open = true;
    }
  } catch (error) {
    setMessage(error.message, 'bad');
  }
}

async function saveConfig() {
  const apiBase = $('#api-base').value.trim();
  const uploadKey = $('#upload-key').value.trim();

  try {
    await api('/api/config', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ apiBase, ...(uploadKey ? { uploadKey } : {}) }),
    });
    $('#upload-key').value = '';
    setMessage('配置已保存', 'ok');
    await loadStatus();
  } catch (error) {
    setMessage(error.message, 'bad');
  }
}

async function refreshGames() {
  const count = $('#count').value;
  setMessage('正在读取客户端对局…');

  try {
    const data = await api(`/api/matches?count=${count}`);
    state.games = data.games;
    renderGames();
    setMessage(
      data.games.length === 0
        ? '最近没有对局记录（打完一局后客户端要几十秒才同步）'
        : `读到 ${data.games.length} 局，点击任意一局预览`,
      ''
    );
  } catch (error) {
    setMessage(error.message, 'bad');
  }
}

function renderGames() {
  const box = $('#games');

  if (state.games.length === 0) {
    box.innerHTML = '<p class="empty">还没有读取对局</p>';
    return;
  }

  box.innerHTML = state.games
    .map((game) => {
      const playedAt = new Date(game.gameCreation).toLocaleString('zh-CN');
      const flags = [
        game.isCustom ? '<span class="tag custom">自定义</span>' : '',
        state.uploaded.has(String(game.gameId))
          ? '<span class="tag done">已上传</span>'
          : '',
      ].join('');

      return `
        <button class="game" data-game-id="${game.gameId}">
          <span class="game-time">${escapeHtml(playedAt)}</span>
          <span class="game-meta">
            ${escapeHtml(game.gameMode || '')} · ${formatDuration(game.gameDuration)}${flags}
          </span>
        </button>
      `;
    })
    .join('');

  for (const button of box.querySelectorAll('.game')) {
    button.addEventListener('click', () => openGame(button.dataset.gameId));
  }
}

async function openGame(gameId) {
  setMessage('读取对局详情…');

  try {
    const data = await api(`/api/match/${gameId}`);
    state.current = data.match;
    renderPreview();
    setMessage('', '');
  } catch (error) {
    setMessage(error.message, 'bad');
  }
}

function renderPreview() {
  const match = state.current;
  if (!match) return;

  const card = $('#preview-card');
  card.hidden = false;

  const playedAt = new Date(match.playedAt).toLocaleString('zh-CN');
  $('#preview-title').textContent =
    `${playedAt} · ${formatDuration(match.durationSec)} · ${match.participants.length} 人`;

  const tbody = $('#preview-table tbody');
  tbody.innerHTML = match.participants
    .map((p, index) => {
      const team = p.teamId === 100 ? '蓝' : '红';
      return `
        <tr>
          <td class="team-${team}">${team}</td>
          <td>${positionLabel(p.position)}</td>
          <td>${escapeHtml(p.championName || String(p.championId || ''))}</td>
          <td class="muted">${escapeHtml(p.summonerName)}</td>
          <td>
            <input class="name-input" data-index="${index}"
                   value="${escapeHtml(p.playerName)}" />
          </td>
          <td>${p.kills}/${p.deaths}/${p.assists}</td>
          <td>${p.cs}</td>
          <td class="${p.win ? 'win' : 'lose'}">${p.win ? '胜' : '负'}</td>
        </tr>
      `;
    })
    .join('');

  for (const input of tbody.querySelectorAll('.name-input')) {
    input.addEventListener('input', (event) => {
      const index = Number(event.target.dataset.index);
      state.current.participants[index].playerName = event.target.value.trim();
    });
  }

  card.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function uploadCurrent() {
  const match = state.current;
  if (!match) return;

  const nameMap = {};
  let missing = 0;

  for (const p of match.participants) {
    if (!p.playerName) missing++;
    nameMap[p.summonerName] = p.playerName || p.summonerName;
  }

  try {
    // 先把映射存下来，下次读取就自动带上了
    await api('/api/config', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ nameMap }),
    });

    setMessage('正在上传…');
    const data = await api('/api/upload', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ match }),
    });

    state.uploaded.add(String(match.gameId));
    renderGames();

    setMessage(
      data.result?.duplicate
        ? `这局之前已经传过了（gameId ${match.gameId}），后端已去重`
        : `上传成功：${data.result?.participants ?? match.participants.length} 人${missing ? `（有 ${missing} 人没填站内名，已用召唤师名代替）` : ''}`,
      'ok'
    );
  } catch (error) {
    setMessage(error.message, 'bad');
  }
}

$('#save-config').addEventListener('click', saveConfig);
$('#refresh').addEventListener('click', refreshGames);
$('#upload').addEventListener('click', uploadCurrent);
$('#close-preview').addEventListener('click', () => {
  $('#preview-card').hidden = true;
  state.current = null;
});

$('#quit').addEventListener('click', async () => {
  if (!window.confirm('退出工具后需要重新双击启动才能再用，确定退出吗？')) return;

  try {
    await fetch('/api/shutdown', { method: 'POST' });
  } catch {
    // 服务已经退出也算成功
  }

  document.body.innerHTML =
    '<main class="shell"><div class="byebye">工具已退出，可以直接关掉这个页面了。</div></main>';
});

loadStatus();
