/* ============================================================
   标签簿 · 共享模块 app.js
   全站唯一数据入口：内置数据(data.js) + 管理员自定义数据(localStorage)
   同时提供：toast / 复制 / 主题 / 收藏 / 详情弹层 / 预览文档 等通用能力
   ============================================================ */

(function () {
  'use strict';

  const BASE = window.TAGBOOK_DATA || { categories: [], tags: [] };
  const EXAMPLES = window.TAGBOOK_EXAMPLES || {};

  const K = {
    customTags: 'tagbook.customTags',
    customCats: 'tagbook.customCats',
    favs: 'tagbook.favs',
    pendingFav: 'tagbook.pendingFav',
    theme: 'tagbook.theme',
    labDraft: 'tagbook.labDraft',
    adminSession: 'tagbook.adminSession'
  };

  /* ---------- 小工具 ---------- */
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  const escapeHtml = (str) =>
    String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;')
               .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function toast(text) {
    const el = document.getElementById('toast');
    if (!el) { return; }
    const t = document.getElementById('toastText');
    if (t) t.textContent = text;
    el.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-open'), 1900);
  }

  /* ---------- 复制 ---------- */
  function copyText(text, msg) {
    const done = () => toast(msg || '已复制');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallback());
    } else { fallback(); }
    function fallback() {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); }
      catch (err) { toast('复制失败，请手动选中'); }
      document.body.removeChild(ta);
    }
  }

  /* ============================================================
     数据层：内置 + 管理员自定义，合并后统一读取
     自定义标签带 _custom: true 标记
     ============================================================ */
  function getCustomTags() {
    const v = readJSON(K.customTags, []);
    return Array.isArray(v) ? v : [];
  }
  function getCustomCats() {
    const v = readJSON(K.customCats, []);
    return Array.isArray(v) ? v : [];
  }
  function getTags() {
    // 合并完整实例：自定义标签自带 example 字段优先，否则从 examples.js 按标签名取
    return BASE.tags.concat(getCustomTags()).map((t) =>
      Object.assign({}, t, { example: t.example || EXAMPLES[t.name] || '' })
    );
  }
  function getCats() { return BASE.categories.concat(getCustomCats()); }
  function catName(id) {
    const c = getCats().find((c) => c.id === id);
    return c ? c.name : '';
  }
  function findTag(name) {
    return getTags().find((t) => t.name === name) || null;
  }
  function saveCustomTags(list) { writeJSON(K.customTags, list); }
  function saveCustomCats(list) { writeJSON(K.customCats, list); }

  /* ---------- 收藏（按账户分桶：未登录使用游客桶，登录后各自独立） ---------- */
  let accountUser = null;
  function favKeyFor(user) {
    return user ? K.favs + '.' + user : K.favs + '.guest';
  }
  function readFavsFor(user) {
    const arr = readJSON(favKeyFor(user), []);
    return Array.isArray(arr) ? arr : [];
  }
  function writeFavsFor(user, list) {
    writeJSON(favKeyFor(user), Array.isArray(list) ? list : []);
  }
  function readFavs() { return accountUser ? readFavsFor(accountUser) : []; }
  function isLoggedIn() { return !!accountUser; }
  /* 旧版全站共用一份收藏：首次进入时并入账户桶，并迁移游客数据 */
  function migrateLegacyFavs() {
    const legacy = readJSON(K.favs, null);
    if (!Array.isArray(legacy) || !legacy.length) return;
    const buckets = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.indexOf(K.favs + '.') === 0) buckets.push(k);
      }
    } catch (e) {}
    if (!buckets.length) { writeJSON(K.favs + ".guest", legacy); }
    try { localStorage.removeItem(K.favs); } catch (e) {}
  }
  function isFav(name) { return readFavs().indexOf(name) > -1; }
  function toggleFav(name) {
    if (!accountUser) {
      const A = window.TAGBOOK_ACCOUNT;
      if (A && A.requireLogin) A.requireLogin(name, '登录后可收藏该标签');
      return false;
    }
    const list = readFavs();
    const i = list.indexOf(name);
    let on;
    if (i > -1) { list.splice(i, 1); on = false; toast('已取消收藏 <' + name + '>'); }
    else { list.push(name); on = true; toast('已收藏 <' + name + '>'); }
    writeFavsFor(accountUser, list);
    syncFavCount();
    if (favChangeListener) favChangeListener(name);
    return on;
  }
  /* 登录前想收藏的标签：由 account.js 写入 localStorage，登录完成后消费 */
  function takePending() {
    try {
      const v = localStorage.getItem(K.pendingFav);
      if (v) localStorage.removeItem(K.pendingFav);
      return v;
    } catch (e) { return null; }
  }
  let accountChangeListener = null;
  function onAccountChange(fn) { accountChangeListener = fn; }
  function setAccountUser(name) {
    accountUser = name || null;
    syncFavCount();
    if (favChangeListener) favChangeListener(null);
    if (accountChangeListener) accountChangeListener(accountUser);
  }
  function favCount() { return readFavs().length; }
  /* 登录时并入游客期收藏 */
  function claimGuestFavs(user) {
    const guest = readFavsFor(null);
    if (!guest.length) return 0;
    const own = readFavsFor(user || accountUser);
    let moved = 0;
    guest.forEach((n) => { if (own.indexOf(n) === -1) { own.push(n); moved++; } });
    writeFavsFor(user || accountUser, own);
    writeFavsFor(null, []);
    return moved;
  }
  function syncFavCount() {
    const el = document.getElementById('favCount');
    if (!el) return;
    el.textContent = favCount();
    el.dataset.empty = favCount() === 0 ? 'true' : 'false';
  }

  /* ---------- 主题 ---------- */
  const SUN = '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>';
  const MOON = '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"></path>';

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const icon = document.getElementById('themeIcon');
    if (icon) icon.innerHTML = theme === 'dark' ? MOON : SUN;
    try { localStorage.setItem(K.theme, theme); } catch (e) {}
  }
  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(K.theme); } catch (e) {}
    setTheme(saved || 'light');
    const btn = document.getElementById('themeBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        toast(next === 'dark' ? '已切换到深色模式' : '已切换到浅色模式');
      });
    }
  }

  /* 示例里的相对资源路径转成基于当前页面的绝对地址：
     预览区用 iframe srcdoc 渲染，绝对地址可避免相对基准差异，
     也让直接双击打开网页（file://）时同样能取到本站文件。 */
  function absolutizeAssets(html) {
    if (!html) return html;
    return html.replace(/(\s(?:src|poster)\s*=\s*)(["'])(?!https?:|data:|#|\/\/)([^"']+)\2/gi, function (all, pre, q, rel) {
      try { return pre + q + new URL(rel, document.baseURI).href + q; } catch (e) { return all; }
    });
  }

  /* ---------- 可取值说明（属性词条的 vals 字段） ---------- */
  function renderVals(t) {
    let wrap = document.getElementById("mValsWrap");
    const list = Array.isArray(t.vals) ? t.vals : [];
    if (!wrap) {
      if (!list.length) return;
      wrap = document.createElement("div");
      wrap.id = "mValsWrap";
      const h = document.createElement("h4");
      h.textContent = "可取值";
      const hint = document.createElement("span");
      hint.className = "muted";
      hint.style.cssText = "font-size:11px;font-weight:400;letter-spacing:0;text-transform:none";
      hint.textContent = "常见写法与使用限制";
      h.appendChild(hint);
      const ul = document.createElement("ul");
      ul.className = "m-vals";
      ul.id = "mVals";
      wrap.appendChild(h);
      wrap.appendChild(ul);
      const anchor = document.getElementById("mExampleWrap");
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(wrap, anchor);
      else { const body = document.querySelector(".modal-body"); if (body) body.appendChild(wrap); }
    }
    if (!list.length) { wrap.style.display = "none"; return; }
    wrap.style.display = "";
    const ul = document.getElementById("mVals");
    ul.textContent = "";
    list.forEach((row) => {
      const li = document.createElement("li");
      const code = document.createElement("code");
      code.textContent = String(row[0]);
      const note = document.createElement("span");
      note.textContent = String(row[1]);
      li.appendChild(code);
      li.appendChild(note);
      ul.appendChild(li);
    });
  }

  /* ---------- 预览文档（统一渲染外壳） ---------- */
  function previewDoc(html) {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
      body{margin:0;padding:16px;font-family:-apple-system,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif;
           font-size:14px;line-height:1.75;color:#2b2b31;background:#fff}
      h1,h2,h3{margin:0 0 8px;color:#121216;line-height:1.3}
      p{margin:0 0 10px}
      ul,ol{margin:0 0 10px;padding-left:20px}
      a{color:#e87a4e}
      blockquote{margin:0;border-left:3px solid #e87a4e;padding-left:12px;color:#666}
      code{background:#f4f4f7;padding:1px 5px;border-radius:4px;font-size:12.5px}
      table{border-collapse:collapse;width:100%;font-size:13px}
      th,td{border:1px solid #eee;padding:6px 8px;text-align:left}
      th{background:#fafafb}
      button{padding:7px 14px;border:0;border-radius:8px;background:#121216;color:#fff;font-size:13px}
      input,textarea,select{padding:7px 10px;border:1px solid #ddd;border-radius:8px;font-size:13px;width:100%;box-sizing:border-box}
      img{max-width:100%;border-radius:8px}
      audio{width:100%}
      hr{border:0;border-top:1px solid #eee;margin:12px 0}
    </style></head><body>${html}</body></html>`;
  }

  /* ---------- 详情弹层（页面里放好 #modal 结构即可用） ---------- */
  const STAR_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z"></path></svg>';
  let modalTag = null;
  let favChangeListener = null;

  function onFavChange(fn) { favChangeListener = fn; }

  function syncModalFav() {
    const btn = document.getElementById('mFav');
    if (!btn) return;
    const on = modalTag && isFav(modalTag);
    btn.classList.toggle('is-on', !!on);
    btn.innerHTML = STAR_SVG + (on ? '已收藏' : '收藏');
    btn.style.color = on ? 'var(--accent)' : '';
  }

  function openModal(name) {
    const modal = document.getElementById('modal');
    const t = findTag(name);
    if (!modal || !t) return;
    modalTag = name;

    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    const nameEl = document.getElementById('mName');
    if (nameEl) nameEl.innerHTML = '&lt;' + escapeHtml(t.name) + '&gt;';
    set('mCat', catName(t.cat));
    set('mTitle', (t._custom ? '自定义标签 · ' : '') + t.title);
    set('mDesc', t.desc);
    const syn = document.getElementById('mSyntax');
    if (syn) syn.textContent = t.syntax;
    const pv = document.getElementById('mPreview');
    if (pv) pv.srcdoc = previewDoc(absolutizeAssets(t.demo || t.syntax));

    /* 完整实例区（没有实例时整块隐藏） */
    const exWrap = document.getElementById('mExampleWrap');
    const ex = document.getElementById('mExample');
    const exPv = document.getElementById('mExamplePreview');
    if (exWrap && ex && exPv) {
      const has = !!(t.example && t.example.trim());
      exWrap.style.display = has ? '' : 'none';
      if (has) {
        ex.textContent = t.example;
        exPv.srcdoc = previewDoc(absolutizeAssets(t.example));
      } else {
        ex.textContent = '';
        exPv.srcdoc = '';
      }
    }

    /* 弹层里的复制按钮：优先复制完整实例 */
    modal._copyTarget = (t.example && t.example.trim()) ? t.example : t.syntax;

    renderVals(t);
    syncModalFav();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const modal = document.getElementById('modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modal._copyTarget = null;
    const pv = document.getElementById('mPreview');
    if (pv) pv.srcdoc = '';
    const exPv = document.getElementById('mExamplePreview');
    if (exPv) exPv.srcdoc = '';
  }

  function initModal() {
    const modal = document.getElementById('modal');
    if (!modal) return;
    const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
    bind('modalClose', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    bind('mFav', () => {
      if (!modalTag) return;
      const loggedIn = !!accountUser;
      toggleFav(modalTag);
      if (loggedIn) syncModalFav();
    });
    bind('mCopy', () => {
      const modal = document.getElementById('modal');
      if (modal && modal._copyTarget) copyText(modal._copyTarget, '实例代码已复制到剪贴板');
    });

    /* 送入实验室：把当前实例代码写入草稿并跳转，与课程讲解页共用同一通道 */
    bind('mToLab', () => {
      const modal = document.getElementById('modal');
      const code = modal && modal._copyTarget;
      if (!code) return;
      setLabDraft(code);
      window.location.href = 'lab.html';
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }

  /* 供账户变化时刷新弹层星标 */
  function refreshModalFav() { if (modalTag) syncModalFav(); }

  /* ---------- 导航滚动状态 ---------- */
  function initNav() {
    const nav = document.getElementById('nav');
    if (!nav) return;
    const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    initMobileNav();
  }

  /* ---------- 移动端导航菜单（≤1000px 显示汉堡按钮）---------- */
  function initMobileNav() {
    const burger = document.getElementById('navBurger');
    const menu = document.getElementById('navMobile');
    if (!burger || !menu) return;
    const setOpen = (open) => {
      menu.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    burger.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!menu.classList.contains('is-open'));
    });
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && !burger.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    const mobileTheme = document.getElementById('navMobileTheme');
    if (mobileTheme) mobileTheme.addEventListener('click', () => {
      const btn = document.getElementById('themeBtn');
      if (btn) btn.click();
    });
  }

  /* ---------- 入场动画 ---------- */
  function initReveal() {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    els.forEach((el, i) => {
      el.style.transitionDelay = Math.min(i * 40, 200) + 'ms';
      io.observe(el);
    });
  }

  /* ---------- 管理员会话 ---------- */
  function isAdmin() { return readJSON(K.adminSession, false) === true; }
  function setAdmin(on) { writeJSON(K.adminSession, !!on); }

  /* ---------- 实验室草稿 ---------- */
  function setLabDraft(code) { try { localStorage.setItem(K.labDraft, code); } catch (e) {} }
  function takeLabDraft() {
    try {
      const v = localStorage.getItem(K.labDraft);
      if (v) localStorage.removeItem(K.labDraft);
      return v;
    } catch (e) { return null; }
  }

  /* ---------- 导出 ---------- */
  function initBoot() {
    migrateLegacyFavs();
    initTheme();
    initNav();
    initModal();
    initReveal();
    syncFavCount();
    const A = window.TAGBOOK_ACCOUNT;
    if (A && A.currentUser) setAccountUser(A.currentUser());
  }
  /* 账户模块（account.js）在自身启动完成后回调 */
  function afterAccountReady() {
    migrateLegacyFavs();
    const A = window.TAGBOOK_ACCOUNT;
    setAccountUser(A && A.currentUser ? A.currentUser() : null);
    /* 未登录时保留暂存项，等登录成功再消费 */
    const pend = accountUser ? takePending() : null;
    if (pend && accountUser) {
      if (!isFav(pend)) {
        const list = readFavs();
        list.push(pend);
        writeFavsFor(accountUser, list);
        syncFavCount();
        if (favChangeListener) favChangeListener(pend);
        toast('已收藏 <' + pend + '>');
      }
    }
  }

  window.TAGBOOK_APP = {
    KEYS: K,
    escapeHtml, toast, copyText, previewDoc, absolutizeAssets, renderVals, STAR_SVG,
    getTags, getCats, getCustomTags, getCustomCats, catName, findTag,
    saveCustomTags, saveCustomCats,
    readFavs, isFav, toggleFav, favCount, syncFavCount, onFavChange, isLoggedIn,
    readFavsFor, writeFavsFor, setAccountUser, onAccountChange,
    claimGuestFavs, migrateLegacyFavs, afterAccountReady,
    initTheme, setTheme, initBoot, initReveal, initNav,
    openModal, closeModal,
    isAdmin, setAdmin, refreshModalFav,
    setLabDraft, takeLabDraft
  };
})();
