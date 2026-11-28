/**
 * 管理员鉴权：一个密码 + HMAC 签名的短期 token，不落库。
 *
 * token = base64url(payload) + '.' + base64url(HMAC-SHA256(secret, payload))
 * payload = { exp: <毫秒时间戳> }
 *
 * 为什么不做账号体系：只有一个管理员，账号体系是过度设计；
 * 签名 token 也就多算一次 HMAC，不给 D1 增加任何读写。
 */

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);

  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(value: string): Uint8Array {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(padded);

  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function hmac(secret: string, message: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(message));

  return base64UrlEncode(new Uint8Array(signature));
}

/** 签发 token */
export async function signAdminToken(secret: string): Promise<{ token: string; exp: number }> {
  const exp = Date.now() + TOKEN_TTL_MS;
  const payload = JSON.stringify({ exp });
  const encoded = base64UrlEncode(new TextEncoder().encode(payload));
  const signature = await hmac(secret, encoded);

  return { token: `${encoded}.${signature}`, exp };
}

/** 校验 token：签名正确且未过期 */
export async function verifyAdminToken(secret: string, token: string): Promise<boolean> {
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [encoded, signature] = parts;
  const expected = await hmac(secret, encoded);

  // 定长比较，避免时序侧信道（这里是短字符串，仍然按规范做）
  if (expected.length !== signature.length) return false;

  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  if (diff !== 0) return false;

  try {
    const payload = JSON.parse(new TextDecoder().decode(base64UrlDecode(encoded)));

    return typeof payload.exp === 'number' && payload.exp > Date.now();
  } catch {
    return false;
  }
}

/** 从 Authorization: Bearer xxx 取出并校验 */
export async function checkAdmin(
  request: Request,
  env: { ADMIN_PASSWORD?: string }
): Promise<boolean> {
  const secret = env.ADMIN_PASSWORD;
  if (!secret) return false;

  const header = request.headers.get('authorization') ?? '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) return false;

  return verifyAdminToken(secret, match[1].trim());
}
