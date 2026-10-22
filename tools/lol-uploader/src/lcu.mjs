/**
 * 通过 LCU（League Client 本地接口）读取对局数据。
 *
 * 原理：客户端启动时会在 127.0.0.1 上开一个 HTTPS 端口，端口号和 token
 * 在 LeagueClientUx.exe 的启动参数里。用法与所有第三方战绩工具一致。
 *
 * 注意：只读接口，不调任何"接受对局/选英雄"之类会改变游戏状态的接口。
 */
import { execFileSync } from 'node:child_process';
import https from 'node:https';

const CLIENT_PROCESS = 'LeagueClientUx.exe';

function readClientArgs() {
  const psCommand =
    `Get-CimInstance Win32_Process -Filter "Name='${CLIENT_PROCESS}'" ` +
    '| Select-Object -First 1 -ExpandProperty CommandLine';

  let commandLine = '';
  try {
    commandLine = execFileSync('powershell', ['-NoProfile', '-Command', psCommand], {
      encoding: 'utf8',
      windowsHide: true,
    }).trim();
  } catch {
    // PowerShell 不可用时退回 wmic（老系统还有）
    try {
      commandLine = execFileSync(
        'wmic',
        ['process', 'where', `name='${CLIENT_PROCESS}'`, 'get', 'CommandLine', '/value'],
        { encoding: 'utf8', windowsHide: true }
      ).trim();
    } catch {
      commandLine = '';
    }
  }

  if (!commandLine) {
    throw new Error('没有找到 LeagueClientUx.exe，请先打开并登录英雄联盟客户端');
  }

  const port = /--app-port=(\d+)/.exec(commandLine)?.[1];
  const token = /--remoting-auth-token=([\w-]+)/.exec(commandLine)?.[1];

  if (!port || !token) {
    throw new Error('客户端参数里没找到端口或 token，可能是客户端版本变化');
  }

  return { port: Number(port), token };
}

function requestRaw(port, token, path) {
  return new Promise((resolve, reject) => {
    const auth = Buffer.from(`riot:${token}`).toString('base64');

    const req = https.request(
      {
        host: '127.0.0.1',
        port,
        path,
        method: 'GET',
        headers: { authorization: `Basic ${auth}`, accept: 'application/json' },
        rejectUnauthorized: false, // 客户端是自签证书
        timeout: 15000,
      },
      (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8');
          if (res.statusCode && res.statusCode >= 400) {
            reject(new Error(`LCU ${path} -> HTTP ${res.statusCode}: ${text.slice(0, 200)}`));
            return;
          }
          try {
            resolve(JSON.parse(text));
          } catch {
            reject(new Error(`LCU ${path} 返回的不是 JSON`));
          }
        });
      }
    );

    req.on('timeout', () => req.destroy(new Error('请求客户端超时')));
    req.on('error', reject);
    req.end();
  });
}

/** 客户端是否在线（顺便验证端口和 token 可用） */
export async function getClientStatus() {
  try {
    const { port, token } = readClientArgs();
    const phase = await requestRaw(port, token, '/lol-gameflow/v1/phase');
    return { online: true, phase, port };
  } catch (error) {
    return { online: false, error: error.message };
  }
}

/** 最近的对局列表（默认 20 局） */
export async function listRecentGames(count = 20) {
  const { port, token } = readClientArgs();
  const data = await requestRaw(
    port,
    token,
    `/lol-match-history/v1/products/lol/current-summoner/matches?begIndex=0&endIndex=${count}`
  );

  const games = data?.games?.games ?? [];
  return games.map((game) => ({
    gameId: game.gameId,
    queueId: game.queueId,
    isCustom: game.queueId === 0,
    gameMode: game.gameMode,
    gameCreation: game.gameCreation,
    gameDuration: game.gameDuration,
  }));
}

/** 单局详情（原始 JSON） */
export async function getGameDetail(gameId) {
  const { port, token } = readClientArgs();
  return requestRaw(port, token, `/lol-match-history/v1/games/${gameId}`);
}
