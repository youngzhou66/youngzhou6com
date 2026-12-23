import {
  handleMatchGet,
  handleMatchesGet,
  handleMatchesPost,
} from './handlers/matches';
import { handlePlayerStats } from './handlers/stats';
import {
  handleGroupSessionPost,
  handleGroupSessionsGet,
  handleGroupStatsGet,
  handleChampionStatsGet,
} from './handlers/groups';
import { handleAdminLogin, handleAdminSettle } from './handlers/admin';
import { handleGameStatsGet } from './handlers/game-stats';
import { corsHeaders, json, preflight } from './lib/http';
import type { Env } from './types';

const MATCH_DETAIL_RE = /^\/api\/matches\/([^/]+)$/;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const cors = corsHeaders(request, env);

    if (request.method === 'OPTIONS') return preflight(cors);

    if (path === '/api/health') {
      return json({ ok: true, service: 'lol-stats-api' }, 200, cors);
    }

    if (path === '/api/matches') {
      if (request.method === 'POST') return handleMatchesPost(request, env, cors);
      if (request.method === 'GET') return handleMatchesGet(url, env, cors);
      return json({ ok: false, error: 'method_not_allowed' }, 405, cors);
    }

    const detail = path.match(MATCH_DETAIL_RE);
    if (detail && request.method === 'GET') {
      return handleMatchGet(decodeURIComponent(detail[1]), env, cors);
    }

    if (path === '/api/stats/players' && request.method === 'GET') {
      return handlePlayerStats(env, cors);
    }

    if (path === '/api/group-sessions') {
      if (request.method === 'POST') return handleGroupSessionPost(request, env, cors);
      if (request.method === 'GET') return handleGroupSessionsGet(url, env, cors);
      return json({ ok: false, error: 'method_not_allowed' }, 405, cors);
    }

    if (path === '/api/group-stats' && request.method === 'GET') {
      return handleGroupStatsGet(url, env, cors);
    }

    if (path === '/api/champion-stats' && request.method === 'GET') {
      return handleChampionStatsGet(url, env, cors);
    }


    if (path === '/api/admin/login' && request.method === 'POST') {
      return handleAdminLogin(request, env, cors);
    }

    if (path === '/api/admin/settle' && request.method === 'POST') {
      return handleAdminSettle(request, env, cors);
    }

    if (path === '/api/game-stats' && request.method === 'GET') {
      return handleGameStatsGet(url, env, cors);
    }

    return json({ ok: false, error: 'not_found' }, 404, cors);
  },
};
