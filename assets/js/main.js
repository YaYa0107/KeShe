/* ============================================================
   标签簿 · 首页交互 main.js
   原生 JavaScript，无框架；通用能力来自 app.js
   功能：渲染分类 / 标签卡 / 实时搜索 / 实时预览
   数据 = data.js 内置标签 + 管理员端添加的自定义标签
   ============================================================ */

(function () {
  'use strict';

  const APP = window.TAGBOOK_APP;
  const { escapeHtml, toast, copyText, catName } = APP;
  const { getTags, getCats } = APP;

  const CAT_ICONS = {
    text:   '<path d="M4 6h16M4 12h10M4 18h7"></path>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M3 9h18M9 21V9"></path>',
    list:   '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"></path>',
    form:   '<rect x="3" y="4" width="18" height="7" rx="2"></rect><rect x="3" y="14" width="8" height="6" rx="2"></rect><path d="M14 17h7"></path>',
    media:  '<rect x="3" y="4" width="18" height="16" rx="3"></rect><circle cx="8.5" cy="9.5" r="1.6"></circle><path d="M4 17l5-5 4 4 3-3 4 4"></path>',
    table:  '<rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M3 10h18M9 4v16"></path>',
    doc:    '<path d="M6 2h9l5 5v15H6z"></path><path d="M14 2v6h6M9 13h6M9 17h6"></path>',
    interact: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"></path><circle cx="12" cy="12" r="3.5"></circle>'
  };
  const FALLBACK_ICON = '<circle cx="12" cy="12" r="8"></circle><path d="M12 8v8M8 12h8"></path>';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- 渲染分类 ---------- */
  function renderCats() {
    const grid = $('#catGrid');
    const cats = getCats();
    const tags = getTags();
    grid.innerHTML = cats.map((c) => {
      const n = tags.filter((t) => t.cat === c.id).length;
      return `
        <button class="cat" data-cat="${c.id}" type="button">
          <span class="cat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${CAT_ICONS[c.id] || FALLBACK_ICON}</svg>
          </span>
          <span class="cat-name">${escapeHtml(c.name)}${c._custom ? ' <span style="color:#e87a4e;color:var(--accent);font-size:9px">*</span>' : ''}</span>
          <span class="cat-count">${n} 个标签 · ${escapeHtml(c.short || '')}</span>
        </button>`;
    }).join('');

    $$('.cat', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.cat);
        $('#tags').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ---------- 渲染筛选条 ---------- */
  function renderFilters() {
    const bar = $('#filterBar');
    const cats = getCats();
    const tags = getTags();
    const all = [{ id: 'all', name: '全部' }].concat(cats);
    bar.innerHTML = all.map((c) => {
      const n = c.id === 'all' ? tags.length : tags.filter((t) => t.cat === c.id).length;
      return `<button class="filter${c.id === 'all' ? ' is-on' : ''}" data-cat="${c.id}" type="button">
                ${escapeHtml(c.name)}<span class="n">${n}</span>
              </button>`;
    }).join('');

    $$('.filter', bar).forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.cat));
    });
  }

  let currentCat = 'all';
  let currentPage = 1;
  let pageSize = 9;

  /* 按当前视口的网格列数计算每页条数：列数 × 3 行 */
  function calcPageSize() {
    const grid = $('#tagGrid');
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length;
    return Math.max(1, cols) * 3;
  }

  function applyFilter(cat) {
    currentCat = cat;
    currentPage = 1;
    $$('.filter').forEach((b) => b.classList.toggle('is-on', b.dataset.cat === cat));
    renderTags();
  }

  /* ---------- 渲染标签卡（当前页） ---------- */
  function renderTags() {
    const grid = $('#tagGrid');
    const tags = getTags();
    $('#tagTotal').textContent = '共 ' + tags.length + ' 个标签';
    const ctaCount = $('#ctaCount');
    if (ctaCount) ctaCount.textContent = tags.length;
    const ctaCats = $('#ctaCats');
    if (ctaCats) ctaCats.textContent = getCats().length;

    const list = currentCat === 'all' ? tags : tags.filter((t) => t.cat === currentCat);
    pageSize = calcPageSize();
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (currentPage > totalPages) currentPage = totalPages;
    const start = (currentPage - 1) * pageSize;
    const pageTags = list.slice(start, start + pageSize);

    grid.innerHTML = pageTags.map((t) => `
      <article class="tag-card" data-tag="${t.name}" data-cat="${t.cat}" tabindex="0">
        <div class="tag-top">
          <div>
            <div class="tag-name"><span class="angle">&lt;</span>${escapeHtml(t.name)}<span class="angle">&gt;</span></div>
            <div class="tag-title">${escapeHtml(t.title)}${t._custom ? ' · 自定义' : ''}</div>
          </div>
          <button class="fav-btn" data-tag="${t.name}" type="button" aria-pressed="false" aria-label="收藏 ${t.name}">${APP.STAR_SVG}</button>
        </div>
        <p class="tag-desc">${escapeHtml(t.desc)}</p>
        <div class="code-box">
          <pre><code>${escapeHtml(t.syntax)}</code></pre>
          <button class="copy-btn" data-copy="${escapeHtml(t.syntax)}" type="button">复制</button>
        </div>
      </article>`).join('');

    refreshFavButtons();

    $$('.tag-card', grid).forEach((card) => {
      card.addEventListener('click', (e) => {
        const favBtn = e.target.closest('.fav-btn');
        const copyBtn = e.target.closest('.copy-btn');
        if (favBtn) {
          e.stopPropagation();
          APP.toggleFav(favBtn.dataset.tag);
          refreshFavButtons();
          return;
        }
        if (copyBtn) {
          e.stopPropagation();
          copyText(copyBtn.dataset.copy, '语法已复制到剪贴板');
          return;
        }
        APP.openModal(card.dataset.tag);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          APP.openModal(card.dataset.tag);
        }
      });
    });

    renderPager(list.length, totalPages, start, pageTags.length);
  }

  /* ---------- 分页器 ---------- */
  const PREV_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"></path></svg>';
  const NEXT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"></path></svg>';

  function renderPager(total, totalPages, start, shown) {
    const pager = $('#pager');
    if (!pager) return;
    if (total <= pageSize) { pager.innerHTML = ''; return; }

    const from = start + 1;
    const to = start + shown;
    const pages = [];
    const push = (p) => pages.push(`<button class="pager-btn${p === currentPage ? ' is-on' : ''}" data-page="${p}" type="button"${p === currentPage ? ' aria-current="page"' : ''}>${p}</button>`);
    const gap = () => pages.push('<span class="pager-ellipsis">…</span>');

    if (totalPages <= 7) {
      for (let p = 1; p <= totalPages; p++) push(p);
    } else {
      push(1);
      if (currentPage > 3) gap();
      const lo = Math.max(2, currentPage - 1);
      const hi = Math.min(totalPages - 1, currentPage + 1);
      for (let p = lo; p <= hi; p++) push(p);
      if (currentPage < totalPages - 2) gap();
      push(totalPages);
    }

    pager.innerHTML = `
      <span class="pager-info">显示 ${from}–${to}，共 ${total} 个标签</span>
      <button class="pager-btn" data-page="${currentPage - 1}" type="button" aria-label="上一页"${currentPage === 1 ? ' disabled' : ''}>${PREV_SVG}上一页</button>
      ${pages.join('')}
      <button class="pager-btn" data-page="${currentPage + 1}" type="button" aria-label="下一页"${currentPage === totalPages ? ' disabled' : ''}>下一页${NEXT_SVG}</button>`;

    $$('.pager-btn:not(:disabled)', pager).forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = Number(btn.dataset.page);
        if (p < 1 || p > totalPages || p === currentPage) return;
        currentPage = p;
        renderTags();
        $('#tags').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* 视口变化导致列数改变时，按新的每页条数重排 */
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const next = calcPageSize();
      if (next !== pageSize) renderTags();
    }, 160);
  });

  function refreshFavButtons() {
    $$('.fav-btn').forEach((btn) => {
      const on = APP.isFav(btn.dataset.tag);
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  APP.onFavChange(() => refreshFavButtons());
  /* 登录 / 退出后，星标状态与弹层按钮同步刷新 */
  APP.onAccountChange(() => {
    refreshFavButtons();
    if (APP.refreshModalFav) APP.refreshModalFav();
  });

  /* ---------- 搜索 ---------- */
  const input = $('#searchInput');
  const results = $('#results');
  const resultsBody = $('#resultsBody');
  const resultsTitle = $('#resultsTitle');

  function searchTags(q) {
    const kw = q.trim().toLowerCase();
    if (!kw) return [];
    const words = kw.split(' ').filter(Boolean);
    const uniq = [];
    words.forEach((w) => { if (uniq.indexOf(w) === -1) uniq.push(w); });
    if (!uniq.length) return [];
    const tags = getTags();
    const andHits = [];
    const orHits = [];
    tags.forEach((t) => {
      const valsFlat = (t.vals || []).reduce((acc, row) => acc.concat(row), []);
      const hay = [t.name, t.title, t.desc, t.cat, catName(t.cat), t.syntax || '']
        .concat(t.keys || []).concat(valsFlat).join(' ').toLowerCase();
      let cnt = 0;
      uniq.forEach((w) => { if (hay.indexOf(w) > -1) cnt++; });
      if (cnt === 0) return;
      const n = t.name.toLowerCase();
      let score = 3;
      if (n === kw) score = 0;
      else if (n.indexOf(kw) === 0) score = 1;
      else if (n.indexOf(kw) > -1) score = 2;
      if (cnt === uniq.length) andHits.push({ t: t, score: score });
      orHits.push({ t: t, score: score, cnt: cnt });
    });
    const list = andHits.length ? andHits : orHits;
    list.sort((x, y) => ((y.cnt || uniq.length) - (x.cnt || uniq.length)) || (x.score - y.score));
    return list.map((h) => h.t);
  }

  function highlight(text, kw) {
    const safe = escapeHtml(text);
    const words = kw.trim().split(/\s+/).filter(Boolean)
      .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!words.length) return safe;
    const re = new RegExp('(' + words.join('|') + ')', 'ig');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function renderResults(q) {
    const kw = q.trim();
    const tags = getTags();
    const list = kw ? searchTags(kw) : tags;

    resultsTitle.textContent = kw ? '「' + kw + '」的搜索结果' : '全部 ' + tags.length + ' 个标签';

    if (!list.length) {
      resultsBody.innerHTML = `
        <div class="results-empty">
          <strong>没有匹配「${escapeHtml(kw)}」的标签</strong>
          可更换关键词重新检索，如「加粗」「列表」「图片」。
        </div>`;
    } else {
      resultsBody.innerHTML = list.map((t) => `
        <button class="res" type="button" data-tag="${t.name}">
          <span class="res-name">${highlight('<' + t.name + '>', kw)}</span>
          <span class="res-desc">${escapeHtml(t.title)} · ${escapeHtml(t.desc)}</span>
          <span class="res-cat">${escapeHtml(catName(t.cat))}</span>
        </button>`).join('');

      $$('.res', resultsBody).forEach((btn) => {
        btn.addEventListener('click', () => {
          closeResults();
          APP.openModal(btn.dataset.tag);
        });
      });
    }

    results.classList.add('is-open');
  }

  function closeResults() { results.classList.remove('is-open'); }

  let searchTimer = null;
  input.addEventListener('input', () => {
    clearTimeout(searchTimer);
    const v = input.value;
    if (!v.trim()) { closeResults(); return; }
    searchTimer = setTimeout(() => renderResults(v), 90);
  });

  input.addEventListener('focus', () => {
    if (input.value.trim()) renderResults(input.value);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const first = $('.res', resultsBody);
      if (results.classList.contains('is-open') && first) {
        closeResults();
        APP.openModal(first.dataset.tag);
      } else {
        renderResults(input.value || '');
      }
    }
    if (e.key === 'Escape') closeResults();
  });

  $('#searchGo').addEventListener('click', () => {
    if (!input.value.trim()) {
      input.focus();
      renderResults('');
      return;
    }
    const first = $('.res', resultsBody);
    if (results.classList.contains('is-open') && first) {
      closeResults();
      APP.openModal(first.dataset.tag);
    } else {
      renderResults(input.value);
    }
  });

  $$('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.q;
      renderResults(chip.dataset.q);
      input.focus();
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-area')) closeResults();
  });

  function focusSearch() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => input.focus(), 380);
  }
  $('#navSearchBtn').addEventListener('click', focusSearch);
  $('#ctaSearch').addEventListener('click', focusSearch);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeResults();
  });

  /* ---------- 首页内嵌实时预览 ---------- */
  const editor = $('#labEditor');
  const labPreview = $('#labPreview');
  const LAB_DEFAULT = editor.value;

  let labTimer = null;
  function renderLab() {
    labPreview.srcdoc = APP.previewDoc(editor.value);
  }
  editor.addEventListener('input', () => {
    clearTimeout(labTimer);
    labTimer = setTimeout(renderLab, 120);
  });
  editor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = editor.selectionStart;
      editor.value = editor.value.slice(0, s) + '  ' + editor.value.slice(editor.selectionEnd);
      editor.selectionStart = editor.selectionEnd = s + 2;
      renderLab();
    }
  });
  $('#labReset').addEventListener('click', () => {
    editor.value = LAB_DEFAULT;
    renderLab();
    toast('已还原示例代码');
  });
  renderLab();


  /* ---------- 初始化 ---------- */
  APP.initBoot();
  renderCats();
  renderFilters();
  applyFilter('all');
})();
