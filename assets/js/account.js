/* ============================================================
   标签簿 · 账户模块 account.js
   功能：本机注册 / 登录 / 退出、7 天会话保持、导航栏账户入口、
         收藏功能登录门槛（未登录可正常检索与预览，收藏需登录）
   说明：课程演示用账户体系，数据全部保存在浏览器 localStorage，
         不发起任何网络请求；口令仅保存散列值，不保存明文。
   依赖：app.js（window.TAGBOOK_APP）
   ============================================================ */

(function () {
  'use strict';

  var APP = window.TAGBOOK_APP;
  if (!APP) return;

  var KEY_USERS = 'tagbook.users';
  var KEY_SESSION = 'tagbook.session';
  var SESSION_TTL = 7 * 24 * 60 * 60 * 1000;
  var FORBIDDEN = ' <>' + String.fromCharCode(34) + String.fromCharCode(92) + '/|:*?';

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  /* ---------- 口令散列（演示级混淆，非真实加密） ---------- */
  function hashOnce(str) {
    var h1 = 0x811c9dc5, h2 = 0x2545f491;
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
      h2 = Math.imul(h2 + c * (i + 7), 2246822519) >>> 0;
      h2 = (h2 ^ (h1 >>> 11)) >>> 0;
    }
    return h1.toString(16) + '.' + h2.toString(16);
  }
  function hashPwd(pwd, salt) {
    var v = salt + hashOnce(pwd);
    for (var i = 0; i < 400; i++) v = hashOnce(v + i);
    return v;
  }
  function makeSalt() {
    return hashOnce(Date.now() + hashOnce(String(Math.random())));
  }

  /* ---------- 用户表 ---------- */
  function users() {
    var arr = readJSON(KEY_USERS, []);
    return Array.isArray(arr) ? arr : [];
  }
  function saveUsers(list) { writeJSON(KEY_USERS, list); }
  function findUser(name) {
    var list = users();
    for (var i = 0; i < list.length; i++) if (list[i].u === name) return list[i];
    return null;
  }
  function userCount() { return users().length; }

  /* ---------- 会话 ---------- */
  var current = null;

  function restoreSession() {
    var s = readJSON(KEY_SESSION, null);
    if (!s || !s.u) return;
    if (!s.t || Date.now() - s.t > SESSION_TTL) { writeJSON(KEY_SESSION, null); return; }
    if (!findUser(s.u)) { writeJSON(KEY_SESSION, null); return; }
    current = s.u;
  }
  function currentUser() { return current; }

  /* ---------- 登录后并入游客期暂存的收藏（委托 app.js） ---------- */
  function claimGuestFavs(username) {
    if (!APP.claimGuestFavs) return 0;
    return APP.claimGuestFavs(username);
  }

  function setUser(name) {
    current = name || null;
    writeJSON(KEY_SESSION, current ? { u: current, t: Date.now() } : null);
    renderChip();
  }

  function finishLogin(name) {
    var moved = claimGuestFavs(name);
    setUser(name);
    /* 登录后就地刷新收藏视图，无需刷新整页 */
    if (APP.afterAccountReady) APP.afterAccountReady();
    else APP.setAccountUser(name);
    APP.syncFavCount();
    closeAuth();
    APP.toast('已登录：' + name + (moved ? '，暂存的 ' + moved + ' 条收藏已并入账户' : ''));
  }

  /* ---------- 校验与操作 ---------- */
  function validName(name) {
    if (!name || name !== name.trim()) return false;
    if (name.toLowerCase() === 'guest') return false;
    if (name.length < 2 || name.length > 20) return false;
    for (var i = 0; i < name.length; i++) {
      if (FORBIDDEN.indexOf(name.charAt(i)) > -1) return false;
    }
    return true;
  }

  function login(name, pwd) {
    var u = findUser(name);
    if (!u) return '账号不存在，可先注册';
    if (hashPwd(pwd, u.s) !== u.p) return '口令不正确';
    finishLogin(name);
    return '';
  }

  function register(name, pwd, pwd2) {
    if (!validName(name)) return '用户名需为 2-20 个字符，不能包含空格或符号，且不能使用 guest';
    if (!pwd || pwd.length < 6) return '登录口令至少 6 位';
    if (pwd !== pwd2) return '两次输入的口令不一致';
    if (findUser(name)) return '该用户名已存在，请直接登录';
    var salt = makeSalt();
    var list = users();
    list.push({ u: name, s: salt, p: hashPwd(pwd, salt), c: Date.now() });
    saveUsers(list);
    finishLogin(name);
    return '';
  }

  function logout() {
    setUser(null);
    if (APP.setAccountUser) APP.setAccountUser(null);
    renderChip();
    APP.syncFavCount();
    APP.toast('已退出登录，收藏不再显示');
  }

  /* 收藏门槛：未登录时记录待收藏项并打开登录面板 */
  function requireLogin(name, reason) {
    if (current) return true;
    if (name) { try { localStorage.setItem('tagbook.pendingFav', name); } catch (e) {} }
    openAuth('login', reason || '登录后可收藏该标签');
    return false;
  }

  /* ---------- 账户入口（注入到导航栏） ---------- */
  var CHIP_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"></circle><path d="M5 20c1.3-3.7 3.9-5.5 7-5.5s5.7 1.8 7 5.5"></path></svg>';

  function chipEl() { return document.getElementById('userChip'); }

  function renderChip() {
    var chip = chipEl();
    if (!chip) return;
    if (current) {
      chip.className = 'user-chip is-on';
      chip.innerHTML = CHIP_ICON + '<span class="u-name">' + APP.escapeHtml(current) + '</span>' +
        '<span class="u-caret"></span>';
      chip.setAttribute('aria-label', '当前账户 ' + current + '，点击展开账户菜单');
    } else {
      chip.className = 'user-chip';
      chip.innerHTML = CHIP_ICON + '<span>登录</span>';
      chip.setAttribute('aria-label', '登录或注册账户');
    }
  }

  function ensureChip() {
    var nav = document.querySelector('.nav-right');
    if (!nav || chipEl()) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'userChip';
    nav.insertBefore(btn, nav.firstChild);
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (currentUser()) toggleMenu();
      else openAuth('login');
    });
    renderChip();
  }

  function toggleMenu() {
    var old = document.getElementById('userMenu');
    if (old) { old.remove(); return; }
    var chip = chipEl();
    if (!chip) return;
    var menu = document.createElement('div');
    menu.className = 'user-menu';
    menu.id = 'userMenu';
    menu.innerHTML =
      '<div class="um-head">当前账户<strong>' + APP.escapeHtml(current) + '</strong></div>' +
      '<div class="um-row">本机账户数 ' + userCount() + ' · 收藏 ' + APP.favCount() + ' 条</div>' +
      '<button type="button" class="um-logout">退出登录</button>';
    chip.parentNode.appendChild(menu);
    var r = chip.getBoundingClientRect();
    menu.style.top = (r.bottom + 8) + 'px';
    menu.style.right = Math.max(12, document.documentElement.clientWidth - r.right) + 'px';
    menu.querySelector('.um-logout').addEventListener('click', function () {
      menu.remove();
      logout();
    });
    setTimeout(function () {
      document.addEventListener('click', function close(ev) {
        if (!menu.contains(ev.target)) { menu.remove(); document.removeEventListener('click', close); }
      });
    }, 0);
  }

  /* ---------- 登录 / 注册面板 ---------- */
  var authEl = null;

  function authMarkup() {
    return '' +
      '<div class="modal auth-modal" id="authModal">' +
        '<div class="modal-card auth-card" role="dialog" aria-modal="true" aria-label="账户登录">' +
          '<div class="modal-head">' +
            '<div><div class="m-name">账户</div>' +
            '<p class="auth-note" id="authNote">登录后可收藏标签</p></div>' +
            '<button type="button" class="icon-btn auth-close" id="authClose" aria-label="关闭">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>' +
            '</button>' +
          '</div>' +
          '<div class="auth-tabs">' +
            '<button type="button" class="is-on" id="tabLogin">登录</button>' +
            '<button type="button" id="tabRegister">注册</button>' +
          '</div>' +
          '<form id="loginForm" novalidate>' +
            '<div class="field"><label for="liName">用户名</label>' +
              '<input type="text" id="liName" autocomplete="username" placeholder="请输入用户名"></div>' +
            '<div class="field"><label for="liPwd">登录口令</label>' +
              '<input type="password" id="liPwd" autocomplete="current-password" placeholder="请输入登录口令"></div>' +
            '<p class="gate-err" id="liErr"></p>' +
            '<button class="btn-primary auth-submit" type="submit">登录</button>' +
          '</form>' +
          '<form id="registerForm" novalidate hidden>' +
            '<div class="field"><label for="rgName">用户名</label>' +
              '<input type="text" id="rgName" autocomplete="username" placeholder="2-20 个字符，不含空格与符号"></div>' +
            '<div class="field"><label for="rgPwd">设置口令</label>' +
              '<input type="password" id="rgPwd" autocomplete="new-password" placeholder="至少 6 位"></div>' +
            '<div class="field"><label for="rgPwd2">确认口令</label>' +
              '<input type="password" id="rgPwd2" autocomplete="new-password" placeholder="再次输入口令"></div>' +
            '<p class="gate-err" id="rgErr"></p>' +
            '<button class="btn-primary auth-submit" type="submit">注册并登录</button>' +
          '</form>' +
          '<p class="auth-foot">演示账户体系：账户与收藏仅保存在本机浏览器，不上传任何服务器。</p>' +
        '</div>' +
      '</div>';
  }

  function ensureAuth() {
    if (authEl) return authEl;
    var host = document.body;
    if (!host) return null;
    host.insertAdjacentHTML('beforeend', authMarkup());
    authEl = document.getElementById('authModal');
    var close = function () { closeModal(authEl); };
    document.getElementById('authClose').addEventListener('click', close);
    authEl.addEventListener('click', function (e) { if (e.target === authEl) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && authEl.classList.contains('is-open')) close();
    });
    var tabLogin = document.getElementById('tabLogin');
    var tabReg = document.getElementById('tabRegister');
    function switchTab(mode) {
      var isLogin = mode === 'login';
      tabLogin.className = isLogin ? 'is-on' : '';
      tabReg.className = isLogin ? '' : 'is-on';
      document.getElementById('loginForm').hidden = !isLogin;
      document.getElementById('registerForm').hidden = isLogin;
      document.getElementById('liErr').classList.remove('is-on');
      document.getElementById('rgErr').classList.remove('is-on');
    }
    tabLogin.addEventListener('click', function () { switchTab('login'); });
    tabReg.addEventListener('click', function () { switchTab('register'); });
    switchTab('login');

    document.getElementById('loginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var err = login(document.getElementById('liName').value.trim(), document.getElementById('liPwd').value);
      var box = document.getElementById('liErr');
      box.textContent = err;
      box.classList.toggle('is-on', !!err);
      if (err) document.getElementById('liName').focus();
    });
    document.getElementById('registerForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var err = register(
        document.getElementById('rgName').value.trim(),
        document.getElementById('rgPwd').value,
        document.getElementById('rgPwd2').value
      );
      var box = document.getElementById('rgErr');
      box.textContent = err;
      box.classList.toggle('is-on', !!err);
      if (err) document.getElementById('rgName').focus();
    });
    return authEl;
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function openAuth(mode, note) {
    var modal = ensureAuth();
    if (!modal) return;
    if (note) document.getElementById('authNote').textContent = note;
    var tabLogin = document.getElementById('tabLogin');
    tabLogin.click();
    if (mode === 'register') document.getElementById('tabRegister').click();
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      var target = mode === 'register' ? 'rgName' : 'liName';
      var el = document.getElementById(target);
      if (el) el.focus();
    }, 160);
  }

  function closeAuth() {
    closeModal(authEl);
  }

  /* ---------- 启动 ---------- */
  restoreSession();

  function boot() {
    ensureChip();
    ensureAuth();
    APP.afterAccountReady();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.TAGBOOK_ACCOUNT = {
    currentUser: currentUser,
    userCount: userCount,
    findUser: findUser,
    login: login,
    register: register,
    logout: logout,
    requireLogin: requireLogin,
    openAuth: openAuth,
    closeAuth: closeAuth,
    renderChip: renderChip
  };
})();
