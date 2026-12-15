/* ============================================================
   标签簿 · 收藏夹页 favs.js
   功能：渲染收藏列表 / 取消收藏 / 复制 / 详情弹层 / 空状态
   ============================================================ */

(function () {
  'use strict';

  const APP = window.TAGBOOK_APP;
  const { escapeHtml, copyText, catName } = APP;
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const grid = $('#favGrid');
  const empty = $('#favEmpty');
  const total = $('#favTotal');
  const ownerPill = $('#favOwnerPill');
  const tip = $('#favTip');
  const emptyDesc = $('#favEmptyDesc');

  /* 登录态相关文案：账户名、未登录提示 */
  function syncLoginState() {
    const A = window.TAGBOOK_ACCOUNT;
    const user = A && A.currentUser ? A.currentUser() : null;
    if (ownerPill) {
      ownerPill.textContent = user
        ? '当前显示账户「' + user + '」的收藏'
        : '收藏记录按账户保存，登录后可收藏';
    }
    if (tip) tip.hidden = !!user;
    if (emptyDesc && !user) emptyDesc.textContent = '登录账户后即可收藏标签；未登录状态仍可使用检索、预览与实验室。';
    const btn = $('#favLoginBtn');
    if (btn && A && !btn.dataset.bound) {
      btn.dataset.bound = '1';
      btn.addEventListener('click', function () { A.openAuth('login', '登录后可收藏该标签'); });
    }
  }

  function render() {
    const favs = APP.readFavs();
    const tags = favs.map((n) => APP.findTag(n)).filter(Boolean);

    total.textContent = '共收藏 ' + tags.length + ' 个标签';
    syncLoginState();
    empty.hidden = tags.length > 0;
    grid.innerHTML = '';

    tags.forEach((t) => {
      const card = document.createElement('article');
      card.className = 'tag-card';
      card.innerHTML = `
        <div class="tag-top">
          <div>
            <div class="tag-name"><span class="angle">&lt;</span>${escapeHtml(t.name)}<span class="angle">&gt;</span></div>
            <div class="tag-title">${escapeHtml(t.title)}</div>
          </div>
          <button class="fav-remove" data-tag="${t.name}" type="button" aria-label="移除收藏 ${t.name}" title="移除收藏">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
          </button>
        </div>
        <p class="tag-desc">${escapeHtml(t.desc)}</p>
        <div class="code-box">
          <pre><code>${escapeHtml(t.syntax)}</code></pre>
          <button class="copy-btn" data-copy="${escapeHtml(t.syntax)}" type="button">复制</button>
        </div>
        <div class="tag-top" style="margin-top:auto">
          <span class="fav-card-badge">${escapeHtml(catName(t.cat))}${t._custom ? ' · 自定义' : ''}</span>
          <button class="t-btn" data-open="${t.name}" type="button">看示例</button>
        </div>`;
      grid.appendChild(card);
    });

    bindCards();
    APP.syncFavCount();
  }

  function bindCards() {
    $$('.fav-remove', grid).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        APP.toggleFav(btn.dataset.tag);
        render();
      });
    });
    $$('.copy-btn', grid).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        copyText(btn.dataset.copy, '语法已复制到剪贴板');
      });
    });
    $$('[data-open]', grid).forEach((btn) => {
      btn.addEventListener('click', () => APP.openModal(btn.dataset.open));
    });
    $$('.tag-card', grid).forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.fav-remove') || e.target.closest('.copy-btn') || e.target.closest('[data-open]')) return;
        const name = card.querySelector('.tag-name').textContent.replace(/[<>]/g, '').trim();
        APP.openModal(name);
      });
    });
  }

  // 弹层里取消收藏后同步列表
  APP.onFavChange(() => render());

  APP.initBoot();
  render();
})();
