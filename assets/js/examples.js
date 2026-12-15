/* ============================================================
   标签簿 · 完整实例库
   examples.js —— 每个标签对应一个"真实场景里会这么写"的完整例子
   通过 name 与 data.js 的标签对应；管理员自定义标签可在
   example 字段里直接携带实例，优先生效
   ============================================================ */

window.TAGBOOK_EXAMPLES = {

  /* ================= 文本排版 ================= */
  h1: `<article>
  <h1>我的个人主页</h1>
  <p>欢迎来到我的小站，这里记录我的学习笔记。</p>
</article>`,
  h2: `<article>
  <h1>本周学习计划</h1>
  <h2>周一：HTML 骨架</h2>
  <p>练习写一个完整的页面结构。</p>
  <h2>周二：CSS 选择器</h2>
  <p>完成 10 道选择器练习题。</p>
</article>`,
  p: `<p>第一段：介绍这个页面是做什么的。</p>
<p>第二段：补充说明，段落之间会自动留出空隙，不用手动加空行。</p>`,
  span: `<p style="line-height:1.9">会员价格：
  <span style="color:#E87A4E;font-weight:700">¥ 39 / 月</span>
  <span style="color:#999;font-size:12px">（学生半价）</span>
</p>`,
  strong: `<p style="line-height:1.8">温馨提示：提交后
  <strong>无法撤回</strong>，请确认姓名和学号
  <strong>完全一致</strong>再点提交。</p>`,
  b: `<p style="line-height:1.8">本周上新：
  <b>无线键盘</b>、<b>桌面支架</b>、<b>鼠标垫</b>
  三件商品参加满减活动。</p>`,
  em: `<p style="line-height:1.8">这里的跳转链接
  <em>只是演示用途</em>，实际项目中请换成你自己的地址。</p>`,
  i: `<p style="line-height:1.8">这个词来自英文
  <i>Responsive Web Design</i>（响应式网页设计），
  中文里一般不加翻译。</p>`,
  u: `<p style="line-height:1.8">本书作者：
  <u>示例作者</u>，出版时间：2026 年。
  注意：链接自带下划线，正文里不要滥用 u。</p>`,
  s: `<div style="line-height:2">
  <s>¥ 129</s>
  <b style="color:#E87A4E">双 11 价 ¥ 69</b>
  <small style="color:#999">活动截止 11 月 30 日</small>
</div>`,
  del: `<p style="line-height:1.8">修订记录：
  交付日期由 <del>12 月 1 日</del>
  改为 <ins>12 月 5 日</ins>，原因见附件。</p>`,
  ins: `<p style="line-height:1.8">v2.0 更新说明：
  <del>旧版需手动刷新</del>
  <ins>新版自动保存草稿</ins>。</p>`,
  mark: `<p style="line-height:1.9">搜索"标签"的结果：
  学习<mark style="background:#ffe58f">标签</mark>最快的方法是动手写，
  每天积累三个<mark style="background:#ffe58f">标签</mark>就够用。</p>`,
  small: `<footer style="border-top:1px solid #eee;padding-top:10px">
  标签簿 · Web 标签速查工具<br>
  <small style="color:#999">© 2026 标签簿 · 仅供课程设计学习使用</small>
</footer>`,
  sub: `<p style="line-height:2">水的化学式：H<sub>2</sub>O<br>
  二氧化碳：CO<sub>2</sub><br>
  硫酸：H<sub>2</sub>SO<sub>4</sub></p>`,
  sup: `<p style="line-height:2">正方形面积公式：S = a<sup>2</sup><br>
  参考文献标注：响应式设计<sup style="color:#E87A4E">[1]</sup><br>
  2 的 10 次方：2<sup>10</sup> = 1024</p>`,
  br: `<address style="font-style:normal;line-height:1.9">
  收件人：示例用户<br>
  地址：某省某市某区示例路 1 号<br>
  邮编：000000
</address>`,
  hr: `<div>
  <h2 style="font-size:16px">第一章：起步</h2>
  <p style="color:#666">搭建开发环境，认识浏览器开发者工具。</p>
  <hr>
  <h2 style="font-size:16px">第二章：结构</h2>
  <p style="color:#666">学习用语义化标签搭出页面骨架。</p>
</div>`,
  pre: `<pre style="background:#1e1e28;color:#e8e8f0;padding:12px;border-radius:10px;font-size:12.5px;line-height:1.7"><code>function greet(name) {
  // 缩进和换行都会原样保留
  return "Hello, " + name;
}
console.log(greet("标签簿"));</code></pre>`,
  q: `<p style="line-height:1.9">老师上课说
  <q>样式服务于结构，不应为追求视觉效果而堆砌</q>，
  这句话我记在了笔记本第一页。</p>`,
  blockquote: `<figure style="margin:0">
  <blockquote style="border-left:3px solid #E87A4E;padding:8px 14px;background:#FAFAFB;border-radius:0 10px 10px 0;color:#555">
    先想清楚页面里有什么，再决定用什么标签；
    标签选对了，样式就成功了一半。
  </blockquote>
  <figcaption style="font-size:12px;color:#999;margin-top:6px">—— 摘自《Web 前端入门十讲》</figcaption>
</figure>`,
  abbr: `<p style="line-height:1.9">
  <abbr title="HyperText Markup Language" style="text-decoration:underline dotted;cursor:help">HTML</abbr>
  负责结构，
  <abbr title="Cascading Style Sheets" style="text-decoration:underline dotted;cursor:help">CSS</abbr>
  负责外观，把鼠标放在缩写上可以看到全称。</p>`,
  address: `<footer style="border-top:1px solid #eee;padding-top:10px;font-size:13px">
  <address style="font-style:italic;color:#666;line-height:1.9">
    联系人：网站管理员<br>
    邮箱：contact@example.com<br>
    地址：示例地址（实际项目中填写）
  </address>
</footer>`,
  code: `<p style="line-height:2">让三个盒子横着排，把容器设为
  <code style="background:#F3F3F6;padding:2px 6px;border-radius:4px">display: flex</code>；
  让文字居中用
  <code style="background:#F3F3F6;padding:2px 6px;border-radius:4px">text-align: center</code>。</p>`,
  a: `<nav style="display:flex;gap:18px;font-size:14px">
  <a href="#top" style="color:#E87A4E;text-decoration:none">回到顶部</a>
  <a href="https://developer.mozilla.org" target="_blank" rel="noopener" style="color:#E87A4E;text-decoration:none">MDN 文档 ↗</a>
  <a href="mailto:hi@example.com" style="color:#888;text-decoration:none">发送邮件</a>
</nav>`,

  /* ================= 结构布局 ================= */
  div: `<div style="border:1px solid #eee;border-radius:12px;padding:14px;max-width:340px">
  <div style="display:flex;gap:10px;align-items:center">
    <div style="width:36px;height:36px;border-radius:50%;background:#FDEEE7"></div>
    <b>用户昵称</b>
  </div>
  <p style="margin:10px 0 0;color:#666;font-size:13px">div 把头像、名字、简介包成一张卡片。</p>
</div>`,
  section: `<section style="border:1px solid #eee;border-radius:12px;padding:14px">
  <h2 style="margin:0 0 6px;font-size:16px">热门标签</h2>
  <p style="margin:0;color:#666;font-size:13px">一个 section 就是一个带标题的独立板块，页面里可以有多个。</p>
</section>`,
  header: `<header style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid #eee">
  <b>🏷️ 标签簿</b>
  <nav style="display:flex;gap:14px;font-size:13px">
    <a href="#" style="color:#E87A4E;text-decoration:none">首页</a>
    <a href="#" style="color:#888;text-decoration:none">实验室</a>
  </nav>
</header>`,
  nav: `<nav style="display:flex;gap:6px">
  <a href="#" style="padding:7px 14px;background:#121216;color:#fff;border-radius:8px;text-decoration:none;font-size:13px">全部</a>
  <a href="#" style="padding:7px 14px;background:#F5F5F7;color:#666;border-radius:8px;text-decoration:none;font-size:13px">文本</a>
  <a href="#" style="padding:7px 14px;background:#F5F5F7;color:#666;border-radius:8px;text-decoration:none;font-size:13px">表单</a>
</nav>`,
  main: `<main style="border:1px solid #eee;border-radius:12px;padding:14px">
  <h2 style="margin:0 0 6px;font-size:15px">页面主体</h2>
  <p style="margin:0;color:#666;font-size:13px">header、nav、footer 之外的主要内容都放 main，一个页面只写一个。</p>
</main>`,
  article: `<article style="border:1px solid #eee;border-radius:12px;padding:14px;max-width:340px">
  <h3 style="margin:0 0 6px;font-size:15px">怎样快速上手 HTML 标签？</h3>
  <p style="margin:0 0 10px;color:#666;font-size:13px">无需死记硬背，按用途检索，使用次数增多自然记住。</p>
  <span style="font-size:12px;color:#999">2026-11-27 · 学习方法</span>
</article>`,
  aside: `<div style="display:flex;gap:12px">
  <div style="flex:1;border:1px solid #eee;border-radius:12px;padding:12px;min-height:90px">
    <b style="font-size:14px">正文内容</b>
    <p style="margin:6px 0 0;color:#666;font-size:13px">主体区域占大部分宽度。</p>
  </div>
  <aside style="width:110px;background:#FDEEE7;border-radius:12px;padding:12px">
    <b style="font-size:13px;color:#B4501F">相关推荐</b>
    <p style="margin:6px 0 0;font-size:12px;color:#B4501F">div 怎么居中？</p>
  </aside>
</div>`,
  footer: `<footer style="border-top:1px solid #eee;padding:14px 0;display:flex;justify-content:space-between;font-size:12px;color:#888">
  <span>© 2026 标签簿</span>
  <span>课程实践作品</span>
</footer>`,

  /* ================= 列表 ================= */
  ul: `<ul style="margin:0;padding-left:20px;line-height:2">
  <li>搜索：想实现什么效果，输入关键词</li>
  <li>收藏：常用的标签点星标</li>
  <li>实验室：改代码马上看效果</li>
</ul>`,
  ol: `<ol style="margin:0;padding-left:20px;line-height:2">
  <li>新建文件夹，放入 index.html</li>
  <li>用 VS Code 打开，写好骨架</li>
  <li>双击文件在浏览器里预览</li>
  <li>按 F12 检查有没有报错</li>
</ol>`,
  li: `<ul style="margin:0;padding-left:20px;line-height:2">
  <li>普通的一条</li>
  <li>带强调的一条：<strong>li 必须写在 ul 或 ol 里面</strong></li>
  <li>嵌套列表：
    <ul style="margin:4px 0 0">
      <li style="color:#888">子项目一</li>
      <li style="color:#888">子项目二</li>
    </ul>
  </li>
</ul>`,
  dl: `<dl style="margin:0;line-height:1.9">
  <dt style="font-weight:700">HTML</dt>
  <dd style="margin:0 0 10px;color:#666">超文本标记语言，负责页面的结构。</dd>
  <dt style="font-weight:700">CSS</dt>
  <dd style="margin:0 0 10px;color:#666">层叠样式表，负责页面的外观。</dd>
  <dt style="font-weight:700">JS</dt>
  <dd style="margin:0;color:#666">JavaScript，负责页面的行为。</dd>
</dl>`,
  dt: `<dl style="margin:0">
  <dt style="font-weight:700;font-size:14px">块级元素</dt>
  <dd style="margin:2px 0 10px;color:#666;font-size:13px">独占一行，比如 div、p、h1。</dd>
  <dt style="font-weight:700;font-size:14px">行内元素</dt>
  <dd style="margin:2px 0 0;color:#666;font-size:13px">不换行，比如 span、a、strong。</dd>
</dl>`,
  dd: `<dl style="margin:0">
  <dt style="font-weight:700">margin</dt>
  <dd style="margin:2px 0 0;color:#666">外边距——元素和邻居之间的距离，像人与人之间的社交距离。</dd>
</dl>`,

  /* ================= 表单 ================= */
  form: `<form onsubmit="return false" style="max-width:320px;display:grid;gap:10px">
  <label style="font-size:12px;color:#888">学号
    <input type="text" placeholder="例如 25040101" style="margin-top:4px">
  </label>
  <label style="font-size:12px;color:#888">密码
    <input type="password" placeholder="至少 6 位" style="margin-top:4px">
  </label>
  <button style="padding:9px;background:#E87A4E;color:#fff;border:0;border-radius:8px">登 录</button>
</form>`,
  input: `<div style="display:grid;gap:8px;max-width:300px">
  <input type="text" placeholder="文本：昵称">
  <input type="password" placeholder="密码：至少 6 位">
  <input type="date">
  <label style="font-size:13px;display:flex;gap:6px;align-items:center">
    <input type="checkbox" style="width:auto"> 记住我
  </label>
  <label style="font-size:13px;display:flex;gap:6px;align-items:center">
    <input type="radio" name="grade" style="width:auto"> 大一
  </label>
</div>`,
  textarea: `<label style="font-size:12px;color:#888;display:grid;gap:4px;max-width:320px">
  留言板
  <textarea rows="4" placeholder="写下你想说的话…（最多 200 字）"></textarea>
</label>`,
  select: `<label style="font-size:12px;color:#888;display:grid;gap:4px;max-width:240px">
  选择你的方向
  <select>
    <option>前端开发</option>
    <option>后端开发</option>
    <option>人工智能</option>
    <option>还没想好</option>
  </select>
</label>`,
  option: `<select style="padding:8px 10px;border:1px solid #ddd;border-radius:8px;max-width:220px">
  <optgroup label="文本类">
    <option>strong 加粗</option>
    <option>em 斜体</option>
  </optgroup>
  <optgroup label="表格类">
    <option>table 表格</option>
    <option>td 单元格</option>
  </optgroup>
</select>`,
  button: `<div style="display:flex;gap:10px">
  <button type="submit" style="padding:9px 18px;background:#E87A4E;color:#fff;border:0;border-radius:8px">提交表单</button>
  <button type="reset" style="padding:9px 18px;background:#F5F5F7;border:0;border-radius:8px">重 置</button>
  <button type="button" style="padding:9px 18px;border:1px solid #ddd;background:#fff;border-radius:8px">普通按钮</button>
</div>`,
  label: `<div style="display:grid;gap:8px;font-size:13px">
  <label style="display:flex;gap:8px;align-items:center;cursor:pointer">
    <input type="checkbox" style="width:auto"> 点文字也能勾选（label 的功劳）
  </label>
  <label style="display:flex;gap:8px;align-items:center;cursor:pointer">
    <input type="checkbox" style="width:auto"> 同意《用户协议》
  </label>
</div>`,
  fieldset: `<fieldset style="border:1px solid #ddd;border-radius:10px;padding:12px;max-width:300px">
  <legend style="font-size:13px;padding:0 8px;color:#E87A4E">选择上课时间</legend>
  <div style="display:grid;gap:6px;font-size:13px">
    <label style="display:flex;gap:6px;align-items:center"><input type="radio" name="t" style="width:auto"> 周三下午</label>
    <label style="display:flex;gap:6px;align-items:center"><input type="radio" name="t" style="width:auto"> 周五上午</label>
  </div>
</fieldset>`,
  legend: `<fieldset style="border:1px solid #ddd;border-radius:10px;padding:12px">
  <legend style="font-size:13px;padding:0 8px">legend 就是骑在边框线上的这个标题</legend>
  <p style="margin:0;color:#666;font-size:13px">它必须作为 fieldset 的第一个子元素。</p>
</fieldset>`,
  datalist: `<label style="font-size:12px;color:#888;display:grid;gap:4px;max-width:260px">
  输入城市名可自动补全
  <input list="cityList" placeholder="杭州 / 上海 / 北京…">
  <datalist id="cityList">
    <option value="杭州"></option>
    <option value="上海"></option>
    <option value="北京"></option>
    <option value="深圳"></option>
  </datalist>
</label>`,

  /* ================= 多媒体 ================= */
  img: `<figure style="margin:0;max-width:260px">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='140'%3E%3Crect width='260' height='140' rx='10' fill='%23FDEEE7'/%3E%3Ccircle cx='70' cy='55' r='26' fill='%23E87A4E'/%3E%3Ctext x='150' y='80' text-anchor='middle' fill='%23B4501F' font-size='16'%3E我的配图%3C/text%3E%3C/svg%3E" alt="课程设计配图" width="260" style="border-radius:10px">
  <figcaption style="font-size:12px;color:#999;margin-top:6px">src 指向图片地址，alt 是加载失败时的替代文字</figcaption>
</figure>`,
  figure: `<figure style="margin:0;max-width:280px">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='120'%3E%3Crect width='280' height='120' rx='10' fill='%23F5F5F7'/%3E%3Cpath d='M20 95 L70 45 L110 80 L160 35 L210 70 L260 50' stroke='%23E87A4E' stroke-width='4' fill='none'/%3E%3C/svg%3E" alt="本周学习时长折线图" style="border-radius:10px">
  <figcaption style="font-size:12px;color:#888;margin-top:6px">图 1 · 本周每天的学习时长变化</figcaption>
</figure>`,
  figcaption: `<figure style="margin:0;max-width:280px">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='100'%3E%3Crect width='280' height='100' rx='10' fill='%23F5F5F7'/%3E%3Ctext x='140' y='55' text-anchor='middle' fill='%23999' font-size='14'%3E照片区域%3C/text%3E%3C/svg%3E" alt="示例照片" style="border-radius:10px">
  <figcaption style="font-size:12px;color:#888;margin-top:6px">figcaption 一般写在 figure 内部的最后</figcaption>
</figure>`,
  video: `<video src="assets/media/demo-video.mp4" controls width="280" poster=""
  style="border-radius:10px;background:#111"></video>
<p style="font-size:12px;color:#999;margin:6px 0 0">联网时可播放示例视频；controls 属性提供播放条</p>`,
  audio: `<div style="max-width:280px">
  <p style="font-size:13px;margin:0 0 6px">🎧 背景音乐：示例音频</p>
  <audio src="assets/media/demo-audio.ogg" controls style="width:100%"></audio>
</div>`,
  source: `<video controls width="280" style="border-radius:10px;background:#111">
  <source src="assets/media/demo-video.mp4" type="video/mp4">
  <source src="assets/media/demo-audio.ogg" type="video/ogg">
  你的浏览器不支持视频播放
</video>
<p style="font-size:12px;color:#999;margin:6px 0 0">浏览器从上往下挑一个自己能播放的格式</p>`,
  iframe: `<iframe srcdoc="&lt;body style='font-family:sans-serif;padding:12px;background:#FAFAFB'&gt;&lt;b&gt;我是被嵌进来的页面&lt;/b&gt;&lt;p style='color:#666;font-size:13px'&gt;实际项目里常用来嵌地图、嵌视频网站。&lt;/p&gt;&lt;/body&gt;"
  style="width:100%;max-width:320px;height:100px;border:1px solid #ddd;border-radius:10px"
  title="内嵌页面示例"></iframe>`,
  canvas: `<div style="max-width:280px">
  <canvas id="demoCv" width="280" height="110" style="border:1px solid #ddd;border-radius:10px"></canvas>
  <script>
    var cv = document.getElementById('demoCv').getContext('2d');
    cv.fillStyle = '#FDEEE7'; cv.fillRect(0, 0, 280, 110);
    cv.fillStyle = '#E87A4E';
    cv.beginPath(); cv.arc(80, 55, 28, 0, Math.PI * 2); cv.fill();
    cv.font = '14px sans-serif';
    cv.fillText('canvas 画出来的圆', 125, 60);
  </script>
</div>`,
  svg: `<div style="display:flex;gap:14px;align-items:center">
  <svg viewBox="0 0 24 24" width="34" height="34"><circle cx="12" cy="12" r="9" fill="none" stroke="#E87A4E" stroke-width="2"/><path d="M8 12l3 3 5-6" fill="none" stroke="#E87A4E" stroke-width="2"/></svg>
  <svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 3l9 7-9 11-9-11z" fill="#FDEEE7" stroke="#E87A4E" stroke-width="1.6"/></svg>
  <span style="font-size:13px;color:#666">矢量图标，放大多少倍都不糊</span>
</div>`,

  /* ================= 表格 ================= */
  table: `<table style="border-collapse:collapse;width:100%;font-size:13px">
  <tr><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">课程</th><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">学分</th><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">成绩</th></tr>
  <tr><td style="border:1px solid #eee;padding:7px">Web 前端</td><td style="border:1px solid #eee;padding:7px">3</td><td style="border:1px solid #eee;padding:7px">92</td></tr>
  <tr><td style="border:1px solid #eee;padding:7px">数据结构</td><td style="border:1px solid #eee;padding:7px">4</td><td style="border:1px solid #eee;padding:7px">88</td></tr>
</table>`,
  tr: `<table style="border-collapse:collapse;width:100%;font-size:13px">
  <tr style="background:#FDEEE7"><td style="border:1px solid #eee;padding:7px">这一行加了背景色</td><td style="border:1px solid #eee;padding:7px">hover 高亮常用这种写法</td></tr>
  <tr><td style="border:1px solid #eee;padding:7px">普通行</td><td style="border:1px solid #eee;padding:7px">斑马纹表格就是这么做的</td></tr>
</table>`,
  th: `<table style="border-collapse:collapse;width:100%;font-size:13px">
  <tr><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">姓名</th><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">班级</th></tr>
  <tr><td style="border:1px solid #eee;padding:7px">th 自动加粗</td><td style="border:1px solid #eee;padding:7px">td 普通粗细</td></tr>
</table>`,
  td: `<table style="border-collapse:collapse;width:100%;font-size:13px">
  <tr><td style="border:1px solid #eee;padding:7px">单元格里可以放文字</td><td style="border:1px solid #eee;padding:7px"><b style="color:#E87A4E">也可以放标签</b></td></tr>
</table>`,
  thead: `<table style="border-collapse:collapse;width:100%;font-size:13px">
  <thead>
    <tr><th style="border:1px solid #eee;padding:7px;background:#FDEEE7;color:#B4501F">月份</th><th style="border:1px solid #eee;padding:7px;background:#FDEEE7;color:#B4501F">支出</th></tr>
  </thead>
  <tbody>
    <tr><td style="border:1px solid #eee;padding:7px">10 月</td><td style="border:1px solid #eee;padding:7px">¥ 1200</td></tr>
    <tr><td style="border:1px solid #eee;padding:7px">11 月</td><td style="border:1px solid #eee;padding:7px">¥ 980</td></tr>
  </tbody>
</table>`,
  tbody: `<table style="border-collapse:collapse;width:100%;font-size:13px">
  <thead><tr><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">商品</th><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">数量</th></tr></thead>
  <tbody>
    <tr><td style="border:1px solid #eee;padding:7px">笔记本</td><td style="border:1px solid #eee;padding:7px">2</td></tr>
    <tr><td style="border:1px solid #eee;padding:7px">中性笔</td><td style="border:1px solid #eee;padding:7px">5</td></tr>
  </tbody>
</table>`,
  tfoot: `<table style="border-collapse:collapse;width:100%;font-size:13px">
  <tbody>
    <tr><td style="border:1px solid #eee;padding:7px">项目 A</td><td style="border:1px solid #eee;padding:7px">¥ 300</td></tr>
    <tr><td style="border:1px solid #eee;padding:7px">项目 B</td><td style="border:1px solid #eee;padding:7px">¥ 450</td></tr>
  </tbody>
  <tfoot>
    <tr style="font-weight:700;background:#FAFAFB"><td style="border:1px solid #eee;padding:7px">合计</td><td style="border:1px solid #eee;padding:7px">¥ 750</td></tr>
  </tfoot>
</table>`,
  caption: `<table style="border-collapse:collapse;width:100%;font-size:13px">
  <caption style="font-weight:700;font-size:14px;margin-bottom:8px">表 1 · 期末成绩汇总</caption>
  <tr><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">科目</th><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">分数</th></tr>
  <tr><td style="border:1px solid #eee;padding:7px">Web 前端</td><td style="border:1px solid #eee;padding:7px">92</td></tr>
</table>`,
  'colspan-attr': `<table style="border-collapse:collapse;width:100%;font-size:13px">
  <tr><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">周一</th><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">周二</th><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">周三</th></tr>
  <tr><td style="border:1px solid #eee;padding:7px">高数</td><td style="border:1px solid #eee;padding:7px">英语</td><td style="border:1px solid #eee;padding:7px">Web</td></tr>
  <tr><td colspan="3" style="border:1px solid #eee;padding:7px;background:#FDEEE7;text-align:center">下午 · 全体班会（一格横跨 3 列）</td></tr>
</table>`,
  'rowspan-attr': `<table style="border-collapse:collapse;width:100%;font-size:13px">
  <tr><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">时段</th><th style="border:1px solid #eee;padding:7px;background:#FAFAFB">内容</th></tr>
  <tr><td rowspan="2" style="border:1px solid #eee;padding:7px;background:#FDEEE7;text-align:center">上午<br>（竖跨 2 行）</td><td style="border:1px solid #eee;padding:7px">8:00 高数</td></tr>
  <tr><td style="border:1px solid #eee;padding:7px">10:00 英语</td></tr>
  <tr><td style="border:1px solid #eee;padding:7px">下午</td><td style="border:1px solid #eee;padding:7px">14:00 Web</td></tr>
</table>`,

  /* ================= 文档元信息 ================= */
  html: `<!DOCTYPE html>
<html lang="zh-CN">
  <head><meta charset="UTF-8"><title>最小可用页面</title></head>
  <body>
    <h1>一个完整页面的标准骨架</h1>
    <p>所有内容都在 html 标签里面。</p>
  </body>
</html>`,
  head: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>页面标题</title>
  <link rel="stylesheet" href="style.css">
</head>`,
  body: `<body>
  <header>页头</header>
  <main>
    <h1>用户能看见的内容</h1>
    <p>全都写在 body 里。</p>
  </main>
  <footer>页脚</footer>
</body>`,
  title: `<head>
  <title>标签簿 · Web 标签速查工具</title>
</head>
<p style="font-size:13px;color:#666">title 不会出现在页面里，而是显示在浏览器标签页上。</p>`,
  meta: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="面向 Web 初学者的标签速查工具">
</head>
<p style="font-size:13px;color:#666">charset 防中文乱码；viewport 让页面在手机上正常缩放。</p>`,
  link: `<head>
  <link rel="stylesheet" href="assets/css/main.css">
  <link rel="icon" href="favicon.ico">
</head>
<p style="font-size:13px;color:#666">本项目就是这样把 main.css 引进每个页面的。</p>`,
  style: `<style>
  .demo-card {
    padding: 12px;
    border-radius: 10px;
    background: #FDEEE7;
    color: #B4501F;
    font-size: 13px;
  }
</style>
<div class="demo-card">这个卡片的样式写在页面的 style 标签里</div>`,
  script: `<button id="hi" style="padding:8px 16px;background:#E87A4E;color:#fff;border:0;border-radius:8px">点击按钮</button>
<p id="out" style="color:#666;font-size:13px"></p>
<script>
  document.getElementById('hi').onclick = function () {
    document.getElementById('out').textContent = 'script 标签里的 JS 响应了点击！';
  };
</script>`,
  noscript: `<noscript>
  <p style="background:#FFF7E6;color:#B4501F;padding:10px;border-radius:8px">
    本工具需要开启 JavaScript 才能使用
  </p>
</noscript>
<p style="font-size:13px;color:#666">浏览器开启 JS 时，noscript 里的内容完全不显示。</p>`,

  /* ================= 交互组件 ================= */
  details: `<details style="border:1px solid #eee;border-radius:10px;padding:10px;max-width:320px">
  <summary style="cursor:pointer;font-weight:600">为什么我的中文显示乱码？</summary>
  <p style="margin:8px 0 0;font-size:13px;color:#666">
    检查 head 里有没有 <code>&lt;meta charset="UTF-8"&gt;</code>，
    这是初学者最常见的问题。
  </p>
</details>
<details style="border:1px solid #eee;border-radius:10px;padding:10px;margin-top:8px;max-width:320px">
  <summary style="cursor:pointer;font-weight:600">要不要把所有标签都背下来？</summary>
  <p style="margin:8px 0 0;font-size:13px;color:#666">不用。高频的就那十几个，其余按用途查就行。</p>
</details>`,
  summary: `<details open style="border:1px solid #eee;border-radius:10px;padding:10px;max-width:320px">
  <summary style="cursor:pointer;font-weight:600;color:#E87A4E">▸ 这一行永远显示，点击切换展开</summary>
  <p style="margin:8px 0 0;font-size:13px;color:#666">summary 必须是 details 的第一个子元素，默认前面带小三角。</p>
</details>`,
  dialog: `<button id="openD" style="padding:8px 16px;background:#121216;color:#fff;border:0;border-radius:8px">打开弹窗</button>
<dialog id="demoD" style="border:0;border-radius:12px;padding:20px;box-shadow:0 10px 40px rgba(0,0,0,.25)">
  <b>原生 dialog 弹窗</b>
  <p style="color:#666;font-size:13px;margin:8px 0 14px">showModal() 自带遮罩，不用手写。</p>
  <button onclick="document.getElementById('demoD').close()" style="padding:7px 14px;background:#E87A4E;color:#fff;border:0;border-radius:8px">知道了</button>
</dialog>
<script>
  document.getElementById('openD').onclick = function () {
    document.getElementById('demoD').showModal();
  };
</script>`,
  progress: `<div style="max-width:300px">
  <p style="font-size:13px;margin:0 0 6px">学期进度：已学 12 / 16 周</p>
  <progress value="12" max="16" style="width:100%;height:10px;accent-color:#E87A4E"></progress>
  <p style="font-size:13px;margin:12px 0 6px">文件上传中…</p>
  <progress value="66" max="100" style="width:100%;height:10px;accent-color:#E87A4E"></progress>
</div>`,
  meter: `<div style="max-width:300px;display:grid;gap:10px;font-size:13px">
  <label>磁盘占用 62%
    <meter value="0.62" style="width:100%;accent-color:#E87A4E"></meter>
  </label>
  <label>英语听力 88 分
    <meter value="0.88" optimum="1" style="width:100%;accent-color:#E87A4E"></meter>
  </label>
  <label>内存告急 95%
    <meter value="0.95" low="0.6" high="0.9" style="width:100%;accent-color:#E87A4E"></meter>
  </label>
</div>`
,
  h3: `<article>
  <h2>前端学习笔记</h2>
  <h3>第一章：HTML 骨架</h3>
  <p>今天认识了 h1 到 h6，层级越深字号越小。</p>
  <h3>第二章：CSS 选择器</h3>
  <p>class 选择器最常用，记得前面带点。</p>
</article>`,
  h4: `<article>
  <h3>复习计划</h3>
  <h4>周一：标签</h4>
  <p>过一遍常考的 20 个标签。</p>
  <h4>周二：属性</h4>
  <p>重点分清 src、href、alt 三个。</p>
</article>`,
  kbd: `<p style="line-height:2">编辑器常用快捷键：</p>
<p><kbd>Ctrl</kbd> + <kbd>S</kbd> 保存&nbsp;&nbsp;&nbsp;<kbd>Ctrl</kbd> + <kbd>Z</kbd> 撤销</p>
<p>调试时按 <kbd>F12</kbd> 打开开发者工具。</p>`,
  optgroup: `<label>选择感兴趣的课程方向：</label><br>
<select style="margin-top:6px;padding:8px 12px;border:1px solid #ddd;border-radius:8px">
  <optgroup label="前端">
    <option>HTML 基础</option>
    <option>CSS 布局</option>
  </optgroup>
  <optgroup label="后端">
    <option>Node.js</option>
    <option>数据库</option>
  </optgroup>
</select>`,
  circle: `<svg viewBox="0 0 120 60" width="240" height="120">
  <circle cx="30" cy="30" r="20" fill="#FDEEE7" stroke="#E87A4E" stroke-width="2"/>
  <circle cx="70" cy="30" r="14" fill="#E87A4E"/>
  <circle cx="100" cy="30" r="9" fill="none" stroke="#F2A65A" stroke-width="4"/>
</svg>
<p style="font-size:12px;color:#888">cx/cy 定圆心，r 定半径；第三个只有描边没有填充</p>`,
  path: `<svg viewBox="0 0 120 60" width="240" height="120">
  <path d="M10 50 L40 10 L70 50" fill="none" stroke="#E87A4E" stroke-width="3" stroke-linecap="round"/>
  <path d="M80 30 q10 -20 20 0 q10 20 20 0" fill="none" stroke="#F2A65A" stroke-width="3"/>
</svg>
<p style="font-size:12px;color:#888">d 里 M=移到起点，L=画直线，q=画曲线</p>`,
  rect: `<svg viewBox="0 0 125 50" width="250" height="100">
  <rect x="5" y="10" width="35" height="30" fill="#FDEEE7" stroke="#E87A4E"/>
  <rect x="50" y="10" width="35" height="30" rx="8" fill="#FDEEE7" stroke="#E87A4E"/>
  <rect x="98" y="15" width="20" height="20" rx="10" fill="#E87A4E"/>
</svg>
<p style="font-size:12px;color:#888">rx 越大角越圆，等于宽高一半就成了圆</p>`

,
  h5: `<article>
  <h3>实验报告：单摆周期测量</h3>
  <h4>一、实验目的</h4>
  <p>学习用单摆测量当地重力加速度。</p>
  <h5>1.1 具体要求</h5>
  <p>误差控制在 2% 以内，记录 5 组数据。</p>
  <h5>1.2 预习检查</h5>
  <p>理解周期公式中各物理量的含义。</p>
</article>`, 
  h6: `<article>
  <h5>常见单位换算</h5>
  <p>1 m = 100 cm；1 s = 1000 ms。</p>
  <h6>附注</h6>
  <p style="font-size:12px;color:#888">h6 字号与正文接近，靠层级而非大小区分内容归属。</p>
</article>`, 
  map: `<p style="font-size:13px;color:#666">下图分左右两块热区，左半点击跳 #left，右半跳 #right：</p>
<img src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27200%27 height=%2760%27%3E%3Crect width=%27100%27 height=%2760%27 fill=%27%23FDEEE7%27/%3E%3Crect x=%27100%27 width=%27100%27 height=%2760%27 fill=%27%23E87A4E%27/%3E%3Ctext x=%2750%27 y=%2734%27 font-size=%2713%27 text-anchor=%27middle%27 fill=%27%23c05b32%27%3ELEFT%3C/text%3E%3Ctext x=%27150%27 y=%2734%27 font-size=%2713%27 text-anchor=%27middle%27 fill=%27white%27%3ERIGHT%3C/text%3E%3C/svg%3E" usemap="#zones" alt="两块可点击热区" width="200" height="60">
<map name="zones">
  <area shape="rect" coords="0,0,100,60" href="#left" alt="左半区">
  <area shape="rect" coords="100,0,200,60" href="#right" alt="右半区">
</map>`, 
  area: `<p style="font-size:13px;color:#666">圆形热区演示：在圆的任意位置点击，将跳转 #circle。</p>
<img src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27100%27 height=%27100%27%3E%3Ccircle cx=%2750%27 cy=%2750%27 r=%2740%27 fill=%27%23FDEEE7%27 stroke=%27%23E87A4E%27 stroke-width=%272%27/%3E%3Ctext x=%2750%27 y=%2754%27 font-size=%2712%27 text-anchor=%27middle%27 fill=%27%23c05b32%27%3E热区%3C/text%3E%3C/svg%3E" usemap="#circ" alt="圆形热区" width="100" height="100">
<map name="circ">
  <area shape="circle" coords="50,50,40" href="#circle" alt="圆形热区">
</map>
<p style="font-size:12px;color:#888">shape 可选 rect（矩形）、circle（圆）、poly（多边形）。</p>`, 

};
