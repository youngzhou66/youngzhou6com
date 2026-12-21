import { tools } from './convert.js';

const key = document.body.dataset.tool;
const tool = tools[key];
// Only constant labels from convert.js belong in this template. User text stays in textarea.value.
document.body.innerHTML = `
  <header><nav><a class="brand" href="../"><img src="../mark.svg" alt="" width="30" height="30">Youngzhou6</a><a href="../">← 全部工具</a></nav></header>
  <main>
    <section class="heading">
      <h1>${tool.title}</h1>
      <div class="modes" role="group" aria-label="操作模式">
        ${tool.modes.map(label => `<button>${label}</button>`).join('')}
      </div>
    </section>
    <div class="options"><p id="hint"></p><label id="option" hidden><input type="checkbox" id="safe"> URL 安全格式</label></div>
    <div class="workbench">
      <section class="panel">
        <div class="bar"><label for="source" id="from"></label><button id="clear">清空</button><button id="paste">粘贴</button></div>
        <textarea id="source" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" aria-describedby="status"></textarea>
        <p id="status" role="status"></p>
        <div class="bar bottom"><span id="length"></span><button id="sample">填入示例</button></div>
      </section>
      <button id="swap" aria-label="用结果反向转换" title="用结果反向转换">⇄</button>
      <section class="panel">
        <div class="bar"><label for="result" id="to"></label><button id="copy">复制结果</button></div>
        <textarea id="result" placeholder="转换结果会显示在这里" readonly spellcheck="false" autocomplete="off"></textarea>
        <div class="bar bottom"><span id="size"></span><span role="status" id="feedback"></span></div>
      </section>
    </div>
    <p class="privacy">仅在浏览器内处理 · 不上传 · 不保存历史</p>
  </main>`;

const get = id => document.getElementById(id);
const source = get('source');
const result = get('result');
const modes = [...document.querySelectorAll('.modes button')];
const status = get('status');
let mode = 0;
let revision = 0;
const counter = new TextEncoder();
const size = str => `${counter.encode(str).length.toLocaleString()} 字节`;

function update() {
  revision++;
  get('feedback').textContent = '';
  status.textContent = '';
  result.value = '';
  const text = source.value;
  get('length').textContent = size(text);
  get('sample').hidden = Boolean(text);
  get('clear').disabled = !text;
  try {
    if (text) result.value = tool.convert(text, mode, get('safe').checked);
  } catch (error) {
    status.textContent = error.message;
  }
  source.setAttribute('aria-invalid', String(Boolean(status.textContent)));
  get('swap').disabled = get('copy').disabled = !result.value;
  get('size').textContent = size(result.value);
}

function switchMode(index) {
  mode = index;
  modes.forEach((button, i) => button.setAttribute('aria-pressed', String(mode === i)));
  get('from').textContent = tool.labels[mode];
  get('to').textContent = tool.labels[1 - mode] + ' 结果';
  get('hint').textContent = tool.hints[mode];
  get('option').hidden = !(key === 'base64' && mode);
  source.placeholder = `在这里输入或粘贴 ${tool.labels[mode]}`;
  update();
}

modes.forEach((button, i) => button.onclick = () => switchMode(i));
get('swap').onclick = () => {
  source.value = result.value;
  switchMode(1 - mode);
};
get('sample').onclick = () => {
  source.value = tool.examples[mode];
  update();
};
get('clear').onclick = () => {
  source.value = '';
  update();
  source.focus();
};
get('paste').onclick = async () => {
  const current = revision;
  try {
    const text = await navigator.clipboard.readText();
    if (current !== revision) return;
    if (!text) throw new Error();
    source.value = text;
    update();
  } catch {
    if (current !== revision) return;
    source.focus();
    status.textContent = '无法读取剪贴板，请长按输入框或按 Ctrl / ⌘ + V 粘贴。';
  }
};
get('copy').onclick = async () => {
  const current = revision;
  try {
    await navigator.clipboard.writeText(result.value);
    if (current === revision) get('feedback').textContent = '已复制';
  } catch {
    if (current !== revision) return;
    result.focus();
    result.select();
    get('feedback').textContent = '已选中，请手动复制';
  }
};
source.oninput = update;
get('safe').onchange = update;
switchMode(0);
