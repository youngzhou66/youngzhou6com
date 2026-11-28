import { checkAdmin, signAdminToken } from '../lib/admin';
import type { Env } from '../types';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** POST /api/admin/login —— 单密码登录，返回 7 天有效的签名 token */
export async function handleAdminLogin(
  request: Request,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  const secret = env.ADMIN_PASSWORD;

  if (!secret) {
    return Response.json(
      { ok: false, error: 'admin_password_not_configured' },
      { status: 500, headers: cors }
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400, headers: cors });
  }

  const password = isRecord(body) && typeof body.password === 'string' ? body.password : '';

  if (!password) {
    return Response.json({ ok: false, error: 'password_required' }, { status: 400, headers: cors });
  }

  // 定长比较
  if (password.length !== secret.length) {
    return Response.json({ ok: false, error: 'wrong_password' }, { status: 401, headers: cors });
  }

  let diff = 0;
  for (let i = 0; i < secret.length; i++) {
    diff |= password.charCodeAt(i) ^ secret.charCodeAt(i);
  }

  if (diff !== 0) {
    return Response.json({ ok: false, error: 'wrong_password' }, { status: 401, headers: cors });
  }

  const { token, exp } = await signAdminToken(secret);

  return Response.json({ ok: true, token, exp }, { headers: cors });
}

/**
 * POST /api/admin/settle —— 结算一场抽签
 *
 * body: { sessionId, result: 'blue' | 'red' | null, note?: string }
 * result = null 表示取消结算（改回未打）
 */
export async function handleAdminSettle(
  request: Request,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  if (!(await checkAdmin(request, env))) {
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401, headers: cors });
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400, headers: cors });
  }

  if (!isRecord(body)) {
    return Response.json({ ok: false, error: 'invalid_payload' }, { status: 400, headers: cors });
  }

  const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : '';
  if (!sessionId) {
    return Response.json({ ok: false, error: 'sessionId_required' }, { status: 400, headers: cors });
  }

  const rawResult = body.result;

  if (rawResult !== null && rawResult !== 'blue' && rawResult !== 'red') {
    return Response.json(
      { ok: false, error: "result 必须是 'blue' / 'red' / null" },
      { status: 400, headers: cors }
    );
  }

  const note = typeof body.note === 'string' ? body.note.trim().slice(0, 100) : null;

  const exists = await env.DB.prepare('SELECT id FROM group_sessions WHERE id = ?')
    .bind(sessionId)
    .first<{ id: string }>();

  if (!exists) {
    return Response.json({ ok: false, error: 'not_found' }, { status: 404, headers: cors });
  }

  if (rawResult === null) {
    await env.DB.prepare(
      'UPDATE group_sessions SET result = NULL, settled_at = NULL, note = NULL WHERE id = ?'
    )
      .bind(sessionId)
      .run();
  } else {
    await env.DB.prepare(
      'UPDATE group_sessions SET result = ?, settled_at = ?, note = ? WHERE id = ?'
    )
      .bind(rawResult, new Date().toISOString(), note, sessionId)
      .run();
  }

  return Response.json({ ok: true, sessionId, result: rawResult }, { headers: cors });
}
