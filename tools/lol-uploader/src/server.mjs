/**
 * 本地小网页：双击运行后打开 http://127.0.0.1:8787
 * - 读取本机客户端最近对局
 * - 预览、映射站内玩家名
 * - 上传到 Cloudflare Worker（api/ 目录）
 *
 * 只读本地接口，不做任何游戏内自动化。
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { getClientStatus, getGameDetail, listRecentGames } from './lcu.mjs';
import { normalizeMatch } from './normalize.mjs';
import { configPath, readConfig, writeConfig } from './config.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const PORT = Number(process.env.PORT ?? 8787);
const HOST = '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(payload),
    'cache-control': 'no-store',
  });
  res.end(payload);
}

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const body = fs.readFileSync(filePath);
  res.writeHead(200, {
    'content-type': MIME[ext] ?? 'application/octet-stream',
    'content-length': body.length,
    'cache-control': 'no-cache',
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 2 * 1024 * 1024) {
        reject(new Error('请求体过大'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const text = Buffer.concat(chunks).toString('utf8');
      if (!text) return resolve({});
      try {
        resolve(JSON.parse(text));
      } catch {
        reject(new Error('请求体不是合法 JSON'));
      }
    });
    req.on('error', reject);
  });
}

async function handleUpload(payload) {
  const config = readConfig();

  if (!config.apiBase) throw new Error('还没有配置后端地址（apiBase）');
  if (!config.uploadKey) throw new Error('还没有配置上传密钥（uploadKey）');

  const url = `${config.apiBase.replace(/\/+$/, '')}/api/matches`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-upload-key': config.uploadKey,
    },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = { raw: text.slice(0, 300) };
  }

  if (!res.ok) {
    throw new Error(`上传失败 HTTP ${res.status}: ${JSON.stringify(data).slice(0, 200)}`);
  }

  return data;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${HOST}:${PORT}`);
  const pathname = decodeURIComponent(url.pathname);

  try {
    if (pathname.startsWith('/api/')) {
      if (pathname === '/api/status' && req.method === 'GET') {
        const client = await getClientStatus();
        const config = readConfig();
        return sendJson(res, 200, {
          ok: true,
          client,
          backend: {
            apiBase: config.apiBase,
            hasKey: Boolean(config.uploadKey),
          },
          configPath: configPath(),
        });
      }

      if (pathname === '/api/config' && req.method === 'POST') {
        const body = await readBody(req);
        const next = writeConfig({
          ...(typeof body.apiBase === 'string' ? { apiBase: body.apiBase.trim() } : {}),
          ...(typeof body.uploadKey === 'string' ? { uploadKey: body.uploadKey.trim() } : {}),
          ...(body.nameMap && typeof body.nameMap === 'object' ? { nameMap: body.nameMap } : {}),
        });
        return sendJson(res, 200, {
          ok: true,
          apiBase: next.apiBase,
          hasKey: Boolean(next.uploadKey),
        });
      }

      if (pathname === '/api/matches' && req.method === 'GET') {
        const count = Math.min(Math.max(Number(url.searchParams.get('count') ?? 20), 1), 50);
        const games = await listRecentGames(count);
        return sendJson(res, 200, { ok: true, games });
      }

      const matchInfo = pathname.match(/^\/api\/match\/(\d+)$/);
      if (matchInfo && req.method === 'GET') {
        const config = readConfig();
        const detail = await getGameDetail(matchInfo[1]);
        const normalized = normalizeMatch(detail, config.nameMap);
        return sendJson(res, 200, { ok: true, match: normalized });
      }

      if (pathname === '/api/shutdown' && req.method === 'POST') {
        sendJson(res, 200, { ok: true });
        setTimeout(() => process.exit(0), 300);
        return;
      }
      if (pathname === '/api/upload' && req.method === 'POST') {
        const body = await readBody(req);
        if (!body?.match) throw new Error('缺少 match 数据');
        const result = await handleUpload(body.match);
        return sendJson(res, 200, { ok: true, result });
      }

      return sendJson(res, 404, { ok: false, error: 'not_found' });
    }

    const rel = pathname === '/' ? 'index.html' : pathname.slice(1);
    const filePath = path.join(PUBLIC_DIR, rel);

    if (!filePath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403).end('forbidden');
      return;
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      return sendFile(res, filePath);
    }

    return sendFile(res, path.join(PUBLIC_DIR, 'index.html'));
  } catch (error) {
    return sendJson(res, 500, { ok: false, error: error.message });
  }
});

server.listen(PORT, HOST, () => {
  const url = `http://${HOST}:${PORT}`;
  console.log(`\n  Match uploader is running\n  ${url}\n`);
  console.log(`  config file: ${configPath()}`);
  console.log('  Keep the LOL client logged in, then click Read recent matches in the page.');
  console.log('  Press the Quit button in the page when you are done.\n');

  if (readConfig().autoOpen) {
    exec(`start "" "${url}"`);
  }
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try: set PORT=8788 then run start.cmd again`);
  } else {
    console.error(error.message);
  }
  process.exit(1);
});
