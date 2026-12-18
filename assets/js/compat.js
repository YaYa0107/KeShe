/* ============================================================
   兼容性探测与垫片层（渐进增强）
   全部逻辑遵循同一原则：仅在浏览器缺失该特性时才安装回退，
   现代浏览器运行本文件后行为与不加载完全一致。
   加载顺序：紧随样式表之后、站点脚本之前。
   ============================================================ */
(function () {
  'use strict';

  var doc = document;
  var html = doc.documentElement;
  function addClass(name) {
    if (((' ' + html.className + ' ').indexOf(' ' + name + ' ') === -1)) {
      html.className += (html.className ? ' ' : '') + name;
    }
  }

  /* ---------- 1. flex 容器 gap 实测探测 ----------
     旧版 Chrome(84 前) / Safari(14.1 前) / Firefox(63 前) 不认 flex gap。
     网格间距已由源样式中的 grid-gap 伴生属性覆盖，故此处只测 flex。
     判定为不支持时添加 no-flexgap，由 compat.css 给出 margin 等价布局。 */
  function flexGapWorks() {
    /* 明确声明不支持时直接判定（旧内核 gap 只作用于网格） */
    if (window.CSS && CSS.supports && (CSS.supports('display', 'flex') === false || CSS.supports('gap', '1px') === false)) {
      return false;
    }
    /* 实测：两个块级子元素在列向 flex 中的间距 */
    var probe = doc.createElement('div');
    var a = doc.createElement('div');
    var b = doc.createElement('div');
    probe.style.cssText = 'display:flex;flex-direction:column;gap:4px;position:absolute;left:-9999px;top:0;visibility:hidden;overflow:hidden;width:10px;height:10px';
    a.style.cssText = 'display:block;width:8px;height:8px;margin:0;padding:0;border:0';
    b.style.cssText = 'display:block;width:8px;height:8px;margin:0;padding:0;border:0';
    probe.appendChild(a);
    probe.appendChild(b);
    var host = doc.body || html;
    host.appendChild(probe);
    var measured = b.offsetTop - (a.offsetTop + a.offsetHeight);
    var laidOut = a.offsetHeight === 8;
    host.removeChild(probe);
    /* 拿不到布局尺寸的环境（无渲染引擎）保守视为支持，不注入回退 */
    if (!laidOut) return true;
    return measured >= 4;
  }
  if (!flexGapWorks()) addClass('no-flexgap');

  /* ---------- 1b. hero 背景动画合成能力探测 ----------
     老内核对「父级 transform 动画 + 子级无限 transform 动画」的组合
     合成处理不佳，会表现为背景图持续抽搐。以 will-change 可写且
     合成层生效为判据，不满足时停用该装饰动画（保留静态画面）。 */
  function heroFloatSafe() {
    var img = doc.querySelector('.hero-bg img');
    if (!img) return true;
    var probe = doc.createElement('div');
    var wc = false;
    try { probe.style.willChange = 'transform'; wc = probe.style.willChange === 'transform'; } catch (e) { wc = false; }
    var anim = false;
    try { probe.style.animation = 'bgFloat 1s linear infinite'; anim = !!probe.style.animation; } catch (e) { anim = false; }
    return wc && anim;
  }
  if (!heroFloatSafe()) addClass('no-hero-float');

  /* ---------- 2. CSS 自定义属性缺失时加载静态展开样式表 ----------
     仅旧内核（IE9-11）会命中；ie.css 由主样式静态展开生成。 */
  function cssVarsWork() {
    try {
      return !!(window.CSS && CSS.supports && (CSS.supports('--a', '0') || CSS.supports('(--a: 0)')));
    } catch (e) {
      return false;
    }
  }
  if (!cssVarsWork() && doc.getElementsByTagName('link').length >= 0) {
    var legacy = doc.createElement('link');
    legacy.rel = 'stylesheet';
    legacy.href = 'assets/css/ie.css';
    (doc.head || html).appendChild(legacy);
  }

  /* ---------- 3. 标准 DOM 能力垫片（缺失才安装）---------- */
  /* 3.1 Element.closest：旧版 Safari 与 IE 缺失，导航与弹层的事件委托依赖它 */
  if (window.Element && !Element.prototype.closest) {
    Element.prototype.closest = function (selector) {
      var node = this;
      while (node && node.nodeType === 1) {
        var fn = node.matches || node.webkitMatchesSelector || node.msMatchesSelector || node.oMatchesSelector;
        if (fn && fn.call(node, selector)) return node;
        node = node.parentNode;
      }
      return null;
    };
  }
  /* 3.2 Element.matches */
  if (window.Element && !Element.prototype.matches) {
    Element.prototype.matches = Element.prototype.webkitMatchesSelector || Element.prototype.msMatchesSelector || function (s) {
      var list = (this.parentNode || doc).querySelectorAll(s);
      for (var i = 0; i < list.length; i++) if (list[i] === this) return true;
      return false;
    };
  }
  /* 3.3 Element.remove */
  if (window.Element && !Element.prototype.remove) {
    Element.prototype.remove = function () {
      if (this.parentNode) this.parentNode.removeChild(this);
    };
  }
  /* 3.4 Object.assign */
  if (!Object.assign) {
    Object.assign = function (target) {
      if (target === undefined || target === null) throw new TypeError('Cannot convert undefined or null to object');
      var to = Object(target);
      for (var i = 1; i < arguments.length; i++) {
        var src = arguments[i];
        if (src === undefined || src === null) continue;
        for (var key in src) if (Object.prototype.hasOwnProperty.call(src, key)) to[key] = src[key];
      }
      return to;
    };
  }
  /* 3.5 Array.from 与 Array.prototype.find */
  if (!Array.from) {
    Array.from = function (arrayLike) {
      var out = [], i;
      if (arrayLike && typeof arrayLike.length === 'number') {
        for (i = 0; i < arrayLike.length; i++) out[i] = arrayLike[i];
        return out;
      }
      var it = arrayLike;
      i = 0;
      for (; ;) {
        var step = it.next();
        if (step.done) break;
        out[i++] = step.value;
      }
      return out;
    };
  }
  if (!Array.prototype.find) {
    Array.prototype.find = function (cb, thisArg) {
      for (var i = 0; i < this.length; i++) if (cb.call(thisArg, this[i], i, this)) return this[i];
      return undefined;
    };
  }
  if (!Array.prototype.findIndex) {
    Array.prototype.findIndex = function (cb, thisArg) {
      for (var i = 0; i < this.length; i++) if (cb.call(thisArg, this[i], i, this)) return i;
      return -1;
    };
  }
  /* 3.6 NodeList.forEach（旧内核 querySelectorAll 返回的是 NodeList） */
  if (window.NodeList && !NodeList.prototype.forEach) {
    NodeList.prototype.forEach = function (cb, thisArg) {
      for (var i = 0; i < this.length; i++) cb.call(thisArg, this[i], i, this);
    };
  }

  /* ---------- 4. 参数形态差异归一（不影响现代浏览器）---------- */
  /* 4.1 classList.toggle 第二参数 force：旧内核会忽略它，导致状态判断反转 */
  (function () {
    if (!window.DOMTokenList || !DOMTokenList.prototype.toggle) return;
    var probe = doc.createElement('div');
    var works = true;
    try {
      works = probe.classList.toggle('t', true) === true && probe.classList.contains('t') &&
        probe.classList.toggle('t', false) === false && !probe.classList.contains('t');
    } catch (e) { works = false; }
    if (works) return;
    var orig = DOMTokenList.prototype.toggle;
    DOMTokenList.prototype.toggle = function (token, force) {
      if (arguments.length > 1) {
        if (force) { this.add(token); return true; }
        this.remove(token); return false;
      }
      return orig.call(this, token);
    };
  })();

  /* 4.2 classList.add / remove 多参数：旧内核仅接受单个参数 */
  (function () {
    if (!window.DOMTokenList) return;
    var proto = DOMTokenList.prototype;
    ['add', 'remove'].forEach(function (method) {
      var orig = proto[method];
      if (!orig) return;
      var probe = doc.createElement('div');
      var works = true;
      try { probe.classList.add('a', 'b'); works = probe.classList.contains('a') && probe.classList.contains('b'); }
      catch (e) { works = false; }
      if (works) { try { probe.classList.remove('a', 'b'); } catch (e) {} return; }
      proto[method] = function () {
        for (var i = 0; i < arguments.length; i++) orig.call(this, arguments[i]);
      };
    });
  })();

  /* 4.3 addEventListener 选项对象：旧内核把对象当作 capture=true 处理，
     会把冒泡阶段监听错误地变成捕获阶段监听。检测到旧形态时降级为布尔值。 */
  (function () {
    if (!window.addEventListener) return;
    var passiveRead = false;
    try {
      var opts = Object.defineProperty({}, 'passive', { get: function () { passiveRead = true; return true; } });
      window.addEventListener('tbPassiveProbe', null, opts);
      window.removeEventListener('tbPassiveProbe', null, opts);
    } catch (e) { passiveRead = false; }
    if (passiveRead) return;
    ['EventTarget', 'Window', 'Node', 'XMLHttpRequest'].forEach(function (name) {
      var proto = window[name] && window[name].prototype;
      if (!proto || !proto.addEventListener) return;
      var origAdd = proto.addEventListener;
      var origRem = proto.removeEventListener;
      function normalize(options) {
        return (options && typeof options === 'object') ? !!options.capture : options;
      }
      proto.addEventListener = function (type, listener, options) {
        return origAdd.call(this, type, listener, normalize(options));
      };
      proto.removeEventListener = function (type, listener, options) {
        return origRem.call(this, type, listener, normalize(options));
      };
    });
  })();

  /* 4.4 scrollIntoView 对象参数：不支持 scroll-behavior 的内核会把对象当假值，
     退化为顶格滚动；此处归一为旧的布尔参数，保持就近对齐。 */
  (function () {
    var smooth = false;
    try { smooth = !!(window.CSS && CSS.supports && CSS.supports('scroll-behavior', 'smooth')); } catch (e) {}
    if (smooth || !window.Element || !Element.prototype.scrollIntoView) return;
    var orig = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (arg) {
      return orig.call(this, (arg && typeof arg === 'object') ? true : arg);
    };
  })();

  /* 4.5 requestAnimationFrame 前缀补齐 */
  (function () {
    if (window.requestAnimationFrame) return;
    var raf = window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.msRequestAnimationFrame;
    if (raf) {
      window.requestAnimationFrame = function (cb) { return raf.call(window, cb); };
      window.cancelAnimationFrame = window.webkitCancelAnimationFrame || window.mozCancelAnimationFrame || function (id) { clearTimeout(id); };
      return;
    }
    window.requestAnimationFrame = function (cb) { return window.setTimeout(function () { cb(Date.now()); }, 16); };
    window.cancelAnimationFrame = function (id) { clearTimeout(id); };
  })();
})();
