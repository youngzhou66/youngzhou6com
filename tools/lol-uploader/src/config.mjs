/**
 * 本地配置读写（tools/lol-uploader/config.json）
 * 不进 git：里面可能有上传密钥
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONFIG_PATH = path.resolve(__dirname, '..', 'config.json');

const DEFAULTS = {
  apiBase: '',
  uploadKey: '',
  nameMap: {},
  autoOpen: true,
};

export function readConfig() {
  try {
    let raw = fs.readFileSync(CONFIG_PATH, 'utf8');

    // 记事本 / PowerShell 保存的 JSON 可能带 BOM，JSON.parse 会直接报错
    if (raw.charCodeAt(0) === 0xfeff) raw = raw.slice(1);
    raw = raw.trim();

    if (!raw) return { ...DEFAULTS };

    const parsed = JSON.parse(raw);

    return {
      ...DEFAULTS,
      ...parsed,
      nameMap: parsed.nameMap ?? {},
      uploadKey: typeof parsed.uploadKey === 'string' ? parsed.uploadKey.trim() : '',
      apiBase: typeof parsed.apiBase === 'string' ? parsed.apiBase.trim() : '',
    };
  } catch {
    return { ...DEFAULTS };
  }
}

export function writeConfig(patch) {
  const current = readConfig();
  const next = {
    ...current,
    ...patch,
    nameMap: { ...current.nameMap, ...(patch.nameMap ?? {}) },
  };

  fs.writeFileSync(CONFIG_PATH, `${JSON.stringify(next, null, 2)}\n`, 'utf8');
  return next;
}

export function configPath() {
  return CONFIG_PATH;
}
