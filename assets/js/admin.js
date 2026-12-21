/* ============================================================
   标签簿 · 管理员端 admin.js
   功能：口令登录 / 标签增删改 / 新建分类 / 搜索过滤 /
        实时预览 / 导入导出 / 清空数据
   自定义数据存 localStorage，用户端通过 app.js 自动合并
   ============================================================ */

(function () {
  'use strict';

  const APP = window.TAGBOOK_APP;
  const { escapeHtml, toast } = APP;
  const { getTags, getCats, getCustomTags, getCustomCats, catName } = APP;
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const PASSWORD = 'admin123';

  const gate = $('#adminGate');
  const ui = $('#adminUI');
  const bar = $('#adminBar');

  /* ============================================================
     登录
     ============================================================ */
  $('#gateForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const pwd = $('#gatePwd').value.trim();
    if (pwd === PASSWORD) {
      APP.setAdmin(true);
      enter();
    } else {
      $('#gateErr').classList.add('is-on');
      $('#gatePwd').select();
    }
  });

  $('#logoutBtn').addEventListener('click', () => {
    APP.setAdmin(false);
    location.reload();
  });

  function enter() {
    gate.hidden = true;
    ui.hidden = false;
    bar.hidden = false;
    init();
  }

  /* ============================================================
     表单
     ============================================================ */
  const form = $('#tagForm');
  const fCat = $('#fCat');
  const fNewCat = $('#fNewCat');
  const fPreview = $('#fPreview');
  let editingName = null;   // 正在编辑的自定义标签名
  let editingIsCustom = false;

  function fillCatSelect() {
    const cats = APP.getCats();
    fCat.innerHTML = cats.map((c) =>
      `<option value="${c.id}">${escapeHtml(c.name)}${c._custom ? '（自定义）' : ''}</option>`
    ).join('') + `<option value="__new__">+ 新建分类…</option>`;
    fNewCat.hidden = true;
  }

  fCat.addEventListener('change', () => {
    fNewCat.hidden = fCat.value !== '__new__';
    if (!fNewCat.hidden) fNewCat.focus();
  });

  /* 实时预览 */
  function refreshPreview() {
    const demo = $('#fDemo').value.trim() || $('#fSyntax').value.trim();
    fPreview.srcdoc = demo ? APP.previewDoc(demo) : '<p style="color:#999;padding:12px;font-size:12px">填入示例代码后这里会显示效果</p>';
  }
  ['fDemo', 'fSyntax'].forEach((id) => {
    document.getElementById(id).addEventListener('input', refreshPreview);
  });

  /* 保存 */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    saveTag();
  });

  function saveTag() {
    const name = $('#fName').value.trim().toLowerCase();
    const title = $('#fTitle').value.trim();
    const desc = $('#fDesc').value.trim();
    const syntax = $('#fSyntax').value.trim();

    if (!name) return toast('请填写标签名');
    if (!/^[a-z][a-z0-9]*$/i.test(name)) return toast('标签名只能用字母和数字，且以字母开头');
    if (!title) return toast('请填写名称 / 一句话标题');
    if (!desc) return toast('请填写作用说明');
    if (!syntax) return toast('请填写基础语法');

    // 分类：新建或选择
    let cat = fCat.value;
    if (cat === '__new__') {
      const newName = fNewCat.value.trim();
      if (!newName) return toast('请输入新分类的名称');
      const exists = APP.getCats().some((c) => c.name === newName);
      if (exists) return toast('已存在同名分类，请直接选择该分类');
      const cats = APP.getCustomCats();
      const newCat = { id: 'cat' + Date.now(), name: newName, short: '管理员添加的分类', _custom: true };
      cats.push(newCat);
      APP.saveCustomCats(cats);
      cat = newCat.id;
      fillCatSelect();
    }

    // 同名检查：编辑自身除外
    const dup = getTags().find((t) => t.name === name);
    if (dup && !editingIsCustom) {
      if (editingName === name) { /* 编辑自身，允许 */ }
      else return toast('<' + name + '> 已存在，请更换名称');
    }

    const keys = $('#fKeys').value.split(/[,，、]/).map((s) => s.trim()).filter(Boolean);
    const demo = $('#fDemo').value.trim() || syntax;
    const example = $('#fExample').value.trim();

    const list = APP.getCustomTags();
    const idx = list.findIndex((t) => t.name === name);
    const record = { name, cat, title, desc, keys, syntax, demo, example, _custom: true };

    if (idx > -1) {
      list[idx] = record;
      toast('已更新 <' + name + '>，用户端已同步');
    } else {
      if (dup && !editingName) return toast('<' + name + '> 是内置标签，不能重名');
      list.push(record);
      toast('已添加 <' + name + '>，用户端已同步');
    }
    APP.saveCustomTags(list);

    resetForm();
    renderTable();
    renderStats();
    renderCustomCats();
  }

  function resetForm() {
    form.reset();
    editingName = null;
    editingIsCustom = false;
    $('#formTitle').textContent = '添加新标签';
    $('#saveBtn').textContent = '保存标签';
    $('#resetBtn').hidden = true;
    fNewCat.hidden = true;
    refreshPreview();
  }
  $('#resetBtn').addEventListener('click', resetForm);

  /* ============================================================
     表格
     ============================================================ */
  const tbody = $('#tagTableBody');
  const search = $('#tableSearch');

  function renderTable() {
    const kw = search.value.trim().toLowerCase();
    const tags = getTags();
    const list = kw ? tags.filter((t) => {
      const hay = [t.name, t.title, t.desc, catName(t.cat)].concat(t.keys || []).join(' ').toLowerCase();
      return hay.indexOf(kw) > -1;
    }) : tags;

    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:28px;color:#8b8b95;color:var(--ink-3)">没有匹配的标签</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map((t) => `
      <tr>
        <td class="t-name">&lt;${escapeHtml(t.name)}&gt;</td>
        <td><span class="pill cat">${escapeHtml(catName(t.cat))}</span></td>
        <td>${escapeHtml(t.title)}</td>
        <td class="t-src">${t._custom ? '<span class="pill custom">管理员添加</span>' : '<span class="pill built">内置</span>'}</td>
        <td>
          <div class="t-actions">
            <button class="t-btn" data-view="${t.name}" type="button">查看</button>
            ${t._custom
              ? `<button class="t-btn" data-edit="${t.name}" type="button">编辑</button>
                 <button class="t-btn warn" data-del="${t.name}" type="button">删除</button>`
              : `<button class="t-btn" type="button" disabled title="内置标签不可修改" style="opacity:.4">编辑</button>`}
          </div>
        </td>
      </tr>`).join('');

    bindTable();
  }

  function bindTable() {
    $$('[data-view]', tbody).forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = APP.findTag(btn.dataset.view);
        if (!t) return;
        $('#fName').value = t.name;
        $('#fTitle').value = t.title;
        $('#fDesc').value = t.desc;
        $('#fKeys').value = (t.keys || []).join(', ');
        $('#fSyntax').value = t.syntax;
        $('#fDemo').value = t.demo || t.syntax;
        $('#fExample').value = t.example || '';
        fillCatSelect();
        fCat.value = t.cat;
        fNewCat.hidden = true;
        refreshPreview();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        toast('已载入 <' + t.name + '> 供查看（内置标签保存后仍是内置）');
      });
    });

    $$('[data-edit]', tbody).forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = APP.getCustomTags().find((x) => x.name === btn.dataset.edit);
        if (!t) return;
        editingName = t.name;
        editingIsCustom = true;
        $('#fName').value = t.name;
        $('#fTitle').value = t.title;
        $('#fDesc').value = t.desc;
        $('#fKeys').value = (t.keys || []).join(', ');
        $('#fSyntax').value = t.syntax;
        $('#fDemo').value = t.demo || t.syntax;
        $('#fExample').value = t.example || '';
        fillCatSelect();
        fCat.value = t.cat;
        fNewCat.hidden = true;
        $('#formTitle').textContent = '编辑 <' + t.name + '>';
        $('#saveBtn').textContent = '保存修改';
        $('#resetBtn').hidden = false;
        refreshPreview();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    $$('[data-del]', tbody).forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.del;
        if (!confirm('确定删除自定义标签 <' + name + '> 吗？此操作不可撤销。')) return;
        const list = APP.getCustomTags().filter((t) => t.name !== name);
        APP.saveCustomTags(list);
        if (editingName === name) resetForm();
        renderTable();
        renderStats();
        renderCustomCats();
        toast('已删除 <' + name + '>，用户端已同步');
      });
    });
  }

  search.addEventListener('input', renderTable);

  /* ============================================================
     自定义分类管理
     ============================================================ */
  function renderCustomCats() {
    const box = $('#customCatList');
    const cats = APP.getCustomCats();
    $('#noCustomCat').hidden = cats.length > 0;
    box.innerHTML = cats.map((c) => {
      const used = getTags().some((t) => t.cat === c.id);
      return `<span class="custom-cat-item">
        ${escapeHtml(c.name)}${used ? '' : '（空）'}
        <button type="button" data-delcat="${c.id}" title="删除该分类" aria-label="删除分类 ${escapeHtml(c.name)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
        </button>
      </span>`;
    }).join('');

    $$('[data-delcat]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = APP.getCustomCats().find((x) => x.id === btn.dataset.delcat);
        if (!c) return;
        const used = getTags().some((t) => t.cat === c.id);
        if (used) return toast('「' + c.name + '」下仍有标签，请先删除或移动这些标签');
        if (!confirm('确定删除分类「' + c.name + '」吗？')) return;
        APP.saveCustomCats(APP.getCustomCats().filter((x) => x.id !== c.id));
        fillCatSelect();
        renderCustomCats();
        renderTable();
        renderStats();
        toast('已删除分类「' + c.name + '」');
      });
    });
  }

  /* ============================================================
     统计
     ============================================================ */
  function renderStats() {
    const tags = getTags();
    const custom = getCustomTags();
    $('#statTags').innerHTML = tags.length + '<small>个</small>';
    $('#statBuilt').innerHTML = (tags.length - custom.length) + '<small>个</small>';
    $('#statCustom').innerHTML = custom.length + '<small>个</small>';
    $('#statCats').innerHTML = APP.getCats().length + '<small>个</small>';
  }

  /* ============================================================
     导入 / 导出 / 清空
     ============================================================ */
  $('#exportBtn').addEventListener('click', () => {
    const data = {
      app: '标签簿',
      exportedAt: new Date().toISOString(),
      customTags: APP.getCustomTags(),
      customCats: APP.getCustomCats()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'tagbook-custom-data.json';
    a.click();
    URL.revokeObjectURL(a.href);
    toast('已导出 JSON 备份文件');
  });

  $('#importBtn').addEventListener('click', () => $('#importFile').click());

  $('#importFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        const tags = Array.isArray(data.customTags) ? data.customTags : [];
        const cats = Array.isArray(data.customCats) ? data.customCats : [];
        const valid = tags.every((t) => t && t.name && t.cat && t.title && t.syntax);
        if (!valid) { toast('导入失败：文件缺少必要字段'); return; }
        APP.saveCustomTags(tags);
        APP.saveCustomCats(cats);
        fillCatSelect();
        renderTable();
        renderStats();
        renderCustomCats();
        toast('已导入 ' + tags.length + ' 个标签、' + cats.length + ' 个分类');
      } catch (err) {
        toast('导入失败：文件不是有效的 JSON');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  $('#clearBtn').addEventListener('click', () => {
    if (!confirm('将删除全部自定义标签和自定义分类，内置 ' + window.TAGBOOK_DATA.tags.length + ' 个标签不受影响。\n确定继续吗？')) return;
    APP.saveCustomTags([]);
    APP.saveCustomCats([]);
    resetForm();
    fillCatSelect();
    renderTable();
    renderStats();
    renderCustomCats();
    toast('已清空自定义数据');
  });

  /* ============================================================
     启动
     ============================================================ */
  function init() {
    fillCatSelect();
    renderTable();
    renderStats();
    renderCustomCats();
    refreshPreview();
  }

  APP.initBoot();

  if (APP.isAdmin()) enter();
})();
