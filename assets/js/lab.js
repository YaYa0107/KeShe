/* ============================================================
   标签簿 · 实验室页 lab.js
   功能：快捷插入标签 / 示例模板 / 实时渲染 / 复制 / 清空 / 还原
   ============================================================ */

(function () {
  'use strict';

  const APP = window.TAGBOOK_APP;
  const { escapeHtml, toast, copyText } = APP;
  const { getTags } = APP;
  const $ = (sel) => document.querySelector(sel);

  const editor = $('#labEditor');
  const preview = $('#labPreview');
  const toolbar = $('#labToolbar');
  const templateSel = $('#labTemplate');

  const DEFAULT_CODE = `<h2>我的一节课</h2>
<p>今天学了 <strong>标签</strong>，
用 <em>ul</em> 做了一份清单：</p>
<ul>
  <li>h1 是主标题</li>
  <li>div 是容器</li>
  <li>ul 是无序列表</li>
</ul>`;

  editor.value = DEFAULT_CODE;

  /* ---------- 示例模板 ---------- */
  const TEMPLATES = {
    'basic-text': {
      label: '示例 · 文字排版',
      code: `<h1>悯农</h1>
<p>锄禾日当午，<br>汗滴禾下土。</p>
<p><strong>谁</strong>知盘中餐，粒粒皆辛苦。</p>
<blockquote>—— 唐 · 李绅</blockquote>`
    },
    'list': {
      label: '示例 · 清单列表',
      code: `<h2>今天的作业</h2>
<ol>
  <li>复习 h1 到 h6</li>
  <li>用 ul 做一份购物清单</li>
  <li>预习表格标签</li>
</ol>
<dl>
  <dt>ul</dt>
  <dd>无序列表，圆点开头</dd>
  <dt>ol</dt>
  <dd>有序列表，数字开头</dd>
</dl>`
    },
    'table': {
      label: '示例 · 成绩表格',
      code: `<h2>期中成绩</h2>
<table>
  <tr><th>科目</th><th>分数</th></tr>
  <tr><td>Web 前端</td><td>95</td></tr>
  <tr><td>高数</td><td>88</td></tr>
</table>`
    },
    'form': {
      label: '示例 · 报名表单',
      code: `<h2>社团报名</h2>
<form onsubmit="return false">
  <label for="nm">姓名</label>
  <input id="nm" placeholder="请输入姓名">
  <p>
    <label>年级</label>
    <select><option>大一</option><option>大二</option></select>
  </p>
  <textarea rows="3" placeholder="想加入的理由…"></textarea>
  <p><button type="button">提交报名</button></p>
</form>`
    }
  };

  // 填充模板下拉
  Object.keys(TEMPLATES).forEach((k) => {
    const opt = document.createElement('option');
    opt.value = k;
    opt.textContent = TEMPLATES[k].label;
    templateSel.appendChild(opt);
  });

  templateSel.addEventListener('change', () => {
    const t = TEMPLATES[templateSel.value];
    if (!t) return;
    editor.value = t.code;
    render();
    toast('示例已载入：' + t.label.replace('示例', '') + '，试试改一改');
  });

  /* ---------- 快捷插入：常用标签 + 管理员新加的自定义标签 ---------- */
  function insertAtCursor(snippet) {
    const s = editor.selectionStart;
    const e = editor.selectionEnd;
    const selected = editor.value.slice(s, e);
    const text = editor.value;
    let insert = snippet;

    // 有选中内容时：把选中内容包进标签
    if (selected && snippet.indexOf('内容') > -1) {
      insert = snippet.replace('内容', selected);
    }
    editor.value = text.slice(0, s) + insert + text.slice(e);
    const pos = s + insert.indexOf('内容') > -1 && !selected
      ? s + insert.indexOf('内容')
      : s + insert.length;
    editor.selectionStart = editor.selectionEnd = pos;
    editor.focus();
    render();
  }

  function buildChips() {
    const tags = getTags();
    // 常用插入：挑高频标签；自定义标签排最前并高亮
    const custom = tags.filter((t) => t._custom);
    const priority = ['strong', 'em', 'p', 'h2', 'a', 'img', 'ul', 'ol', 'table', 'input', 'button', 'div', 'br', 'mark', 'hr', 'pre', 'details', 'select', 'textarea', 'video', 'iframe', 'span'];
    const built = priority
      .map((n) => tags.find((t) => t.name === n))
      .filter(Boolean);
    const list = custom.concat(built).slice(0, 18);

    list.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'insert-chip' + (t._custom ? ' is-new' : '');
      b.textContent = (t._custom ? '新 · ' : '') + '<' + t.name + '>';
      b.title = t.title + '：' + t.desc;
      b.addEventListener('click', () => insertAtCursor(t.syntax));
      toolbar.appendChild(b);
    });

    $('#labStat').textContent = '可插入 ' + list.length + ' 个常用标签' +
      (custom.length ? '（含 ' + custom.length + ' 个管理员新加的）' : '');
  }

  /* ---------- 实时渲染 ---------- */
  let timer = null;
  function render() {
    preview.srcdoc = APP.previewDoc(APP.absolutizeAssets(editor.value));
  }
  editor.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(render, 120);
  });
  editor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = editor.selectionStart;
      editor.value = editor.value.slice(0, s) + '  ' + editor.value.slice(editor.selectionEnd);
      editor.selectionStart = editor.selectionEnd = s + 2;
      render();
    }
  });

  /* ---------- 操作按钮 ---------- */
  $('#labCopy').addEventListener('click', () => copyText(editor.value, '代码已复制到剪贴板'));
  $('#labClear').addEventListener('click', () => {
    editor.value = '';
    render();
    editor.focus();
    toast('已清空编辑器');
  });
  $('#labReset').addEventListener('click', () => {
    editor.value = DEFAULT_CODE;
    templateSel.value = '';
    render();
    toast('已还原为示例代码');
  });

  /* ---------- 启动 ---------- */
  APP.initBoot();
  buildChips();

  // 来自课程讲解页或标签弹层"送入实验室"的草稿
  const draft = APP.takeLabDraft();
  if (draft) {
    editor.value = draft;
    toast('示例代码已载入，可直接修改并实时预览');
  }
  render();
})();
