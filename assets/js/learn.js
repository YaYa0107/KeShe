/* ============================================================
   标签簿 · 课程讲解页 learn.js
   功能：把每课 <script type="text/plain"> 里的示例代码
        填进代码框并做实时预览；"去实验室"按钮送草稿
   ============================================================ */

(function () {
  'use strict';

  const APP = window.TAGBOOK_APP;
  const { escapeHtml, toast } = APP;
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* script 内容是原文，把 &lt; 等实体还原成真实字符 */
  function decodeEntities(str) {
    const ta = document.createElement('textarea');
    ta.innerHTML = str;
    return ta.value;
  }

  $$('.lesson').forEach((lesson) => {
    const codeEl = lesson.querySelector('.lesson-code');
    const preCode = lesson.querySelector('.lesson-code-box pre code');
    const iframe = lesson.querySelector('.lesson-preview');
    if (!codeEl || !preCode || !iframe) return;

    const code = decodeEntities(codeEl.textContent.trim());
    preCode.textContent = code;
    iframe.srcdoc = APP.previewDoc(APP.absolutizeAssets(code));

    // 去实验室：把示例代码送进实验室草稿并跳转
    const btn = lesson.querySelector('[data-to-lab]');
    if (btn) {
      btn.addEventListener('click', () => {
        APP.setLabDraft(code);
        window.location.href = 'lab.html';
      });
    }
  });

  APP.initBoot();
})();
