const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8' };

/** 按 ALLOWED_ORIGINS 计算跨域响应头；未命中则不回显 Origin */
export function corsHeaders(request: Request, env: { ALLOWED_ORIGINS?: string }): Record<string, string> {
  const origin = request.headers.get('origin') ?? '';
  const allowed = (env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const headers: Record<string, string> = {
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type, x-upload-key, authorization',
    'access-control-max-age': '86400',
    vary: 'origin',
  };

  if (origin && (allowed.includes(origin) || allowed.includes('*'))) {
    headers['access-control-allow-origin'] = origin;
  }

  return headers;
}

export function json(
  body: unknown,
  status: number,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...JSON_HEADERS, ...extraHeaders },
  });
}

export function preflight(headers: Record<string, string>): Response {
  return new Response(null, { status: 204, headers });
}

/** 简单的共享密钥校验：上传接口必须带 X-Upload-Key */
export function checkUploadKey(request: Request, env: { UPLOAD_KEY?: string }): boolean {
  const expected = env.UPLOAD_KEY;
  if (!expected) return false;

  const given = request.headers.get('x-upload-key') ?? '';
  if (given.length !== expected.length) return false;

  // 定长比较，避免按字符提前返回
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ given.charCodeAt(i);
  }

  return diff === 0;
}
