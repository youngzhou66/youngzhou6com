import { describe, expect, it } from 'vitest';
import { tools } from '../../public/tools/convert.js';

describe('浏览器工具箱', () => {
  const { base64, url, json } = tools;
  it('支持中文、换行和超出参数数量上限的大文本', () => {
    const text = 'hello 世界！🚀\n'.repeat(15000);
    expect(base64.convert(base64.convert(text, 1, false), 0, false)).toBe(text);
  });
  it('识别带空白、缺失填充和 URL-safe 的 Base64', () => {
    expect(base64.convert(' 8J-Y\ngA ', 0, false)).toBe('😀');
    expect(base64.convert('😀', 1, true)).toBe('8J-YgA');
    expect(base64.convert('😀', 1, false)).toBe('8J+YgA==');
  });
  it('提示无效输入与非 UTF-8 二进制数据', () => {
    expect(() => base64.convert('x!', 0, false)).toThrow('格式');
    expect(() => base64.convert('/w==', 0, false)).toThrow('UTF-8');
  });
  it('按组件处理 URL，保留加号', () => {
    expect(url.convert('a+b%20c', 0)).toBe('a+b c');
    expect(url.convert('x/y &', 1)).toBe('x%2Fy%20%26');
    expect(() => url.convert('%', 0)).toThrow();
  });
  it('JSON 保留大整数、特殊字符、重复键和空容器', () => {
    const text = '{"a":99999999999999999999,"a":["a \\"[]{} : ,",{},[]]}';
    const pretty = json.convert(text, false);
    expect(pretty).toContain('\n  "a": 99999999999999999999');
    expect(json.convert(pretty, true)).toBe(text);
    expect(() => json.convert('[}', true)).toThrow('JSON');
  });
});
