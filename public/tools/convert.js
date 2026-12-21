const utf8 = new TextEncoder();

function encode(text, urlSafe) {
  const bytes = utf8.encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 8192) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  }
  const result = btoa(binary);
  return urlSafe ? result.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') : result;
}

function decode(text) {
  const data = text.replace(/\s/g, '').replace(/-/g, '+').replace(/_/g, '/');
  let binary;
  try {
    // atob also accepts unpadded input, but rejects malformed padding.
    binary = atob(data);
  } catch {
    throw new Error('Base64 格式有误，请检查字符、长度和末尾的等号。');
  }
  try {
    const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
    return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    throw new Error('解码结果不是有效的 UTF-8 文本，可能是二进制文件。');
  }
}

function json(text, compact) {
  try {
    JSON.parse(text);
  } catch (error) {
    const pos = /position (\d+)/.exec(error.message);
    throw new Error(pos ? `JSON 语法有误，请检查第 ${Number(pos[1]) + 1} 个字符附近。` : 'JSON 语法有误，请检查引号、逗号和括号。');
  }
  // Change whitespace only. Re-serializing parsed values can round IDs or drop duplicate keys.
  const tokens = text.match(/"(?:[^"\\]|\\.)*"|[^\s{}\[\],:"]+|[{}\[\],:]/g);
  let depth = 0;
  const nextLine = () => compact ? '' : '\n' + '  '.repeat(depth);
  return tokens.map((token, i) => {
    if (token === '{' || token === '[') {
      if (++depth > 256 && !compact) throw new Error('嵌套超过 256 层，请使用压缩模式。');
      const empty = tokens[i + 1] === '}' || tokens[i + 1] === ']';
      return token + (empty ? '' : nextLine());
    }
    if (token === '}' || token === ']') {
      depth--;
      const empty = tokens[i - 1] === '{' || tokens[i - 1] === '[';
      return (empty ? '' : nextLine()) + token;
    }
    if (token === ',') return ',' + nextLine();
    if (token === ':' && !compact) return ': ';
    return token;
  }).join('');
}

export const tools = {
  base64: {
    title: 'Base64 编解码',
    modes: ['解码', '编码'],
    labels: ['Base64', 'UTF-8 文本'],
    hints: ['支持标准和 URL 安全格式，自动忽略空格与换行。', '支持中文、换行和 Emoji。'],
    examples: ['5L2g5aW977yM5LiW55WM77yB', '你好，世界！'],
    convert: (text, mode, safe) => mode ? encode(text, safe) : decode(text),
  },
  url: {
    title: 'URL 编解码',
    modes: ['解码', '编码'],
    labels: ['URL 参数', '原始文本'],
    hints: ['按单个参数解码，保留加号。', '按单个参数编码，空格转换为 %20。'],
    examples: ['%E4%B8%AD%E6%96%87%20%26%20JS', '中文 & JS'],
    convert(text, mode) {
      try { return mode ? encodeURIComponent(text) : decodeURIComponent(text); }
      catch { throw new Error('URL 参数格式有误，请检查百分号后的编码。'); }
    },
  },
  json: {
    title: 'JSON 格式化',
    modes: ['格式化', '压缩'],
    labels: ['JSON', 'JSON'],
    hints: ['使用两个空格缩进，保留原始数字和键顺序。', '移除字符串之外的空白，保留原始数字和键顺序。'],
    examples: ['{"name":"小周","items":[1,2,3]}', '{\n  "name": "小周",\n  "items": [1, 2, 3]\n}'],
    convert: json,
  },
};
