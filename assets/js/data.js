/* ============================================================
   标签簿 · 数据层
   data.js —— 内置标签库（82 个常用标签 / 8 个分类）
   每条记录：name 标签名 / cat 分类 / desc 一句话作用 /
            keys 功能关键词（支持"想实现什么效果 → 反查标签"）/
            syntax 基础语法 / demo 可预览示例
   ============================================================ */

const CATEGORIES = [
  { id: 'text',     name: '文本排版',   icon: 'type',    short: '标题、段落、强调' },
  { id: 'layout',   name: '结构布局',   icon: 'layout',  short: '页面分区与容器' },
  { id: 'list',     name: '列表',       icon: 'list',    short: '有序、无序、描述' },
  { id: 'form',     name: '表单',       icon: 'form',    short: '输入与提交' },
  { id: 'media',    name: '多媒体',     icon: 'image',   short: '图片、音视频、嵌入' },
  { id: 'table',    name: '表格',       icon: 'table',   short: '行列数据展示' },
  { id: 'doc',      name: '文档元信息', icon: 'doc',     short: '页面骨架与设置' },
  { id: 'interact', name: '交互组件',   icon: 'spark',   short: '折叠、弹窗、进度' }
];

const TAGS = [
  /* ================= 文本排版 ================= */
  {
    name: 'h1', cat: 'text', title: '一级标题',
    desc: '页面主标题，一个页面通常只用一个，用来概括整页内容。',
    keys: ['标题', '大标题', '主标题', '加粗变大'],
    syntax: '<h1>页面主标题</h1>',
    demo: '<h1>页面主标题</h1>'
  },
  {
    name: 'h2', cat: 'text', title: '二级标题',
    desc: '区块标题，用来切分页面里的各个部分，h3～h6 依次往下排。',
    keys: ['标题', '小标题', '分区标题', '多级标题'],
    syntax: '<h2>区块标题</h2>\n<h3>更小一级的标题</h3>',
    demo: '<h2>区块标题</h2><h3>更小一级的标题</h3>'
  },
  {
    name: 'p', cat: 'text', title: '段落',
    desc: '承载一段正文文字，段落之间会自动留出间距。',
    keys: ['文字', '正文', '一段话', '文本', '写内容'],
    syntax: '<p>这里是一段正文内容。</p>',
    demo: '<p>这里是一段正文内容，用来放说明文字。</p>'
  },
  {
    name: 'span', cat: 'text', title: '行内文本',
    desc: '包裹一小段文字单独设置样式，不会另起一行。',
    keys: ['局部变色', '单独设置样式', '行内', '不换行', '标红'],
    syntax: '<span style="color:#E87A4E">重点</span>后面的文字',
    demo: '<p>把<span style="color:#E87A4E;font-weight:600">重点</span>标出来，其余文字不受影响。</p>'
  },
  {
    name: 'strong', cat: 'text', title: '重要强调',
    desc: '把文字标记为重要内容，浏览器默认显示为粗体。',
    keys: ['加粗', '变粗', '强调', '重点'],
    syntax: '<strong>重要内容</strong>',
    demo: '<p>这段里<strong>这几个字是重点</strong>，会加粗显示。</p>'
  },
  {
    name: 'b', cat: 'text', title: '粗体',
    desc: '纯粹让文字变粗，不表示内容有多重要。想表达"重要"请用 strong。',
    keys: ['加粗', '变粗', 'bold'],
    syntax: '<b>加粗的文字</b>',
    demo: '<p>普通文字和<b>加粗文字</b>的对比。</p>'
  },
  {
    name: 'em', cat: 'text', title: '语气强调',
    desc: '标记需要强调语气的词，浏览器默认显示为斜体。',
    keys: ['斜体', '倾斜', '强调语气', 'emphasize'],
    syntax: '<em>需要强调的词</em>',
    demo: '<p>这个说法<em>只是强调语气</em>，默认显示为斜体。</p>'
  },
  {
    name: 'i', cat: 'text', title: '斜体',
    desc: '纯粹让文字变斜，常用于术语、外来词、图标字体。',
    keys: ['斜体', '倾斜', 'italic'],
    syntax: '<i>斜体文字</i>',
    demo: '<p>这个词是<i>外来术语</i>，所以用斜体。</p>'
  },
  {
    name: 'u', cat: 'text', title: '下划线',
    desc: '给文字加下划线。注意：链接自带下划线，别混着用。',
    keys: ['下划线', '底线'],
    syntax: '<u>带下划线的文字</u>',
    demo: '<p>专有名词<u>标签簿</u>加了下划线。</p>'
  },
  {
    name: 's', cat: 'text', title: '删除线',
    desc: '表示内容已不再正确或已被划掉，显示为中间一条横线。',
    keys: ['删除线', '划掉', '作废', '打折原价'],
    syntax: '<s>原价 ¥99</s> 现价 ¥39',
    demo: '<p><s>原价 ¥99</s> 现在只要 ¥39。</p>'
  },
  {
    name: 'del', cat: 'text', title: '已删除内容',
    desc: '标记被删除的内容，常和 ins 成对出现，表示"改过了"。',
    keys: ['删除', '修订', '改错', '划掉'],
    syntax: '<del>旧内容</del><ins>新内容</ins>',
    demo: '<p>会议时间改为 <del style="color:#999">周五</del> <ins style="color:#2c8a4b">周四</ins>。</p>'
  },
  {
    name: 'ins', cat: 'text', title: '新插入内容',
    desc: '标记新插入的内容，常和 del 成对出现，默认带下划线。',
    keys: ['插入', '新增', '修订', '新内容'],
    syntax: '<del>旧内容</del><ins>新内容</ins>',
    demo: '<p>联系方式 <ins style="color:#2c8a4b">新增邮箱一行</ins>。</p>'
  },
  {
    name: 'mark', cat: 'text', title: '高亮标记',
    desc: '给文字加荧光笔效果，突出显示和当前情境相关的内容。',
    keys: ['高亮', '标记', '荧光笔', '划重点', '黄色背景'],
    syntax: '<mark>被标记的文字</mark>',
    demo: '<p>这句里<mark style="background:#ffe58f">重点内容</mark>被高亮了。</p>'
  },
  {
    name: 'small', cat: 'text', title: '小号文字',
    desc: '显示为更小的字，用于附注、版权声明、免责条款。',
    keys: ['小字', '注释', '附注', '版权', '免责'],
    syntax: '<small>© 附注说明文字</small>',
    demo: '<p>正文内容 <small style="color:#888">（这是一条附注）</small></p>'
  },
  {
    name: 'sub', cat: 'text', title: '下标',
    desc: '显示在基线下方的小字，比如化学式 H₂O。',
    keys: ['下标', '化学式', '水分子'],
    syntax: 'H<sub>2</sub>O',
    demo: '<p>水的化学式是 H<sub>2</sub>O。</p>'
  },
  {
    name: 'sup', cat: 'text', title: '上标',
    desc: '显示在基线上方的小字，比如平方、脚注编号。',
    keys: ['上标', '平方', '脚注', '指数'],
    syntax: '面积 = 3m<sup>2</sup>',
    demo: '<p>这块地面积 3m<sup>2</sup>，参考文献<sup>[1]</sup>。</p>'
  },
  {
    name: 'br', cat: 'text', title: '换行',
    desc: '强制换到下一行，不产生新的段落间距。',
    keys: ['换行', '回车', '另起一行'],
    syntax: '第一行<br>第二行',
    demo: '<p>第一行<br>第二行（换行但不断段）</p>'
  },
  {
    name: 'hr', cat: 'text', title: '分隔线',
    desc: '画一条水平分隔线，表示上下两块内容话题转换。',
    keys: ['分隔线', '横线', '分割', '水平线'],
    syntax: '<hr>',
    demo: '<p>上半部分内容</p><hr style="border:0;border-top:1px solid #ddd"><p>下半部分内容</p>'
  },
  {
    name: 'pre', cat: 'text', title: '预格式文本',
    desc: '保留你写代码时的空格和换行，原样显示，常配 code 用。',
    keys: ['保留格式', '缩进', '显示代码', '原样显示'],
    syntax: '<pre><code>\n  缩进会保留\n</code></pre>',
    demo: '<pre style="background:#F5F5F7;padding:10px;border-radius:8px;font-size:12px;margin:0"><code>function hi() {\n  console.log("缩进被保留了");\n}</code></pre>'
  },
  {
    name: 'q', cat: 'text', title: '短引用',
    desc: '引用一小句话，浏览器会自动加引号，适合写在段落中间。',
    keys: ['引用', '引号', '别人说的'],
    syntax: '<q>一句话引用</q>',
    demo: '<p>老师说<q>先写结构再调样式</q>，我记住了。</p>'
  },
  {
    name: 'blockquote', cat: 'text', title: '引用块',
    desc: '引用别人的话或一段说明，浏览器默认带左缩进。',
    keys: ['引用', '摘录', '引言', '引用大段'],
    syntax: '<blockquote>被引用的内容</blockquote>',
    demo: '<blockquote style="border-left:3px solid #E87A4E;padding-left:12px;color:#666">先写结构，再调样式，最后才碰动效。</blockquote>'
  },
  {
    name: 'abbr', cat: 'text', title: '缩写说明',
    desc: '给缩写配上完整含义，鼠标悬停时会显示 title 的内容。',
    keys: ['缩写', '悬停提示', '鼠标放上去显示'],
    syntax: '<abbr title="HyperText Markup Language">HTML</abbr>',
    demo: '<p><abbr title="HyperText Markup Language" style="text-decoration:underline dotted">HTML</abbr> 是写网页的语言。</p>'
  },
  {
    name: 'address', cat: 'text', title: '联系信息',
    desc: '标记联系地址、邮箱等联系方式，默认显示为斜体。',
    keys: ['地址', '联系方式', '邮箱', '联系人'],
    syntax: '<address>邮箱：hi@example.com</address>',
    demo: '<address style="font-style:italic;color:#666">联系邮箱：hi@example.com</address>'
  },
  {
    name: 'code', cat: 'text', title: '行内代码',
    desc: '在正文里标出一段代码，默认用等宽字体。',
    keys: ['代码', '等宽', '行内代码'],
    syntax: '<code>display: flex;</code>',
    demo: '<p>把容器设为 <code style="background:#F3F3F6;padding:2px 6px;border-radius:4px">display: flex</code> 就能横向排列。</p>'
  },
  {
    name: 'a', cat: 'text', title: '超链接',
    desc: '点击后跳转到另一个页面，或跳到本页某个位置。',
    keys: ['链接', '跳转', '点击跳转', '锚点', '超链接', 'href'],
    syntax: '<a href="https://example.com" target="_blank">点我打开</a>',
    demo: '<p><a href="https://example.com" target="_blank" style="color:#E87A4E">点我打开新页面</a></p>'
  },

  /* ================= 结构布局 ================= */
  {
    name: 'div', cat: 'layout', title: '通用容器',
    desc: '最常用的块级容器，把一组元素包起来统一布局或设置样式。',
    keys: ['容器', '盒子', '分组', '包裹', '布局'],
    syntax: '<div class="box">内容</div>',
    demo: '<div style="padding:12px;border:1px dashed #E87A4E;border-radius:8px">我是一个容器</div>'
  },
  {
    name: 'section', cat: 'layout', title: '内容区块',
    desc: '表示页面中一个相对独立的内容区块，通常带一个小标题。',
    keys: ['区块', '分区', '章节', '页面分区'],
    syntax: '<section>\n  <h2>区块标题</h2>\n</section>',
    demo: '<section><h2 style="font-size:16px;margin:0 0 6px">一个区块</h2><p style="margin:0;color:#666">区块内部放该部分的内容。</p></section>'
  },
  {
    name: 'header', cat: 'layout', title: '页头',
    desc: '页面或区块的头部，常用来放 logo 和导航。',
    keys: ['页头', '头部', '导航栏', '顶部'],
    syntax: '<header>logo 与导航</header>',
    demo: '<header style="display:flex;justify-content:space-between;padding:10px 12px;border-bottom:1px solid #eee"><b>标签簿</b><span style="color:#888">首页 · 实验室</span></header>'
  },
  {
    name: 'nav', cat: 'layout', title: '导航',
    desc: '集中放置一组跳转链接，语义上表示"这里是导航"。',
    keys: ['导航', '菜单', '链接组'],
    syntax: '<nav><a href="#">首页</a></nav>',
    demo: '<nav style="display:flex;gap:16px"><a href="#" style="color:#E87A4E">首页</a><a href="#" style="color:#888">实验室</a><a href="#" style="color:#888">收藏</a></nav>'
  },
  {
    name: 'main', cat: 'layout', title: '主体内容',
    desc: '页面唯一的主体区域，一个页面只写一个 main。',
    keys: ['主体', '主要内容', '正文区域'],
    syntax: '<main>页面主体内容</main>',
    demo: '<main style="padding:10px;background:#FAFAFB;border-radius:8px">页面主体内容</main>'
  },
  {
    name: 'article', cat: 'layout', title: '独立文章',
    desc: '一篇可以单独拿出去的完整内容，比如一条卡片、一篇文章。',
    keys: ['文章', '卡片', '独立内容'],
    syntax: '<article>\n  <h3>标题</h3>\n</article>',
    demo: '<article style="padding:12px;border:1px solid #eee;border-radius:10px"><h3 style="margin:0 0 6px;font-size:15px">一条独立内容</h3><p style="margin:0;color:#666">可以被单独抽出来使用。</p></article>'
  },
  {
    name: 'aside', cat: 'layout', title: '侧边栏',
    desc: '主体旁边的补充内容，比如相关推荐、目录、广告位。',
    keys: ['侧边栏', '旁边', '补充内容', '右边栏'],
    syntax: '<aside>相关推荐</aside>',
    demo: '<div style="display:flex;gap:10px"><div style="flex:1;padding:10px;background:#FAFAFB;border-radius:8px">主体</div><aside style="width:90px;padding:10px;background:#FDEEE7;border-radius:8px;color:#B4501F">补充</aside></div>'
  },
  {
    name: 'footer', cat: 'layout', title: '页脚',
    desc: '页面底部，放版权、联系方式、友情链接。',
    keys: ['页脚', '底部', '版权信息'],
    syntax: '<footer>© 2026 标签簿</footer>',
    demo: '<footer style="padding:12px;border-top:1px solid #eee;color:#888;font-size:12px">© 2026 标签簿</footer>'
  },

  /* ================= 列表 ================= */
  {
    name: 'ul', cat: 'list', title: '无序列表',
    desc: '一组没有先后顺序的条目，默认显示为圆点。',
    keys: ['列表', '圆点', '无序', '多条并列'],
    syntax: '<ul>\n  <li>第一项</li>\n</ul>',
    demo: '<ul style="margin:0;padding-left:20px"><li>第一项</li><li>第二项</li><li>第三项</li></ul>'
  },
  {
    name: 'ol', cat: 'list', title: '有序列表',
    desc: '一组有先后顺序的条目，默认显示为数字。',
    keys: ['列表', '有序', '数字', '步骤'],
    syntax: '<ol>\n  <li>第一步</li>\n</ol>',
    demo: '<ol style="margin:0;padding-left:20px"><li>第一步</li><li>第二步</li><li>第三步</li></ol>'
  },
  {
    name: 'li', cat: 'list', title: '列表项',
    desc: '列表里的每一条内容，必须写在 ul 或 ol 里面。',
    keys: ['列表项', '条目', '一条'],
    syntax: '<ul>\n  <li>一条内容</li>\n</ul>',
    demo: '<ul style="margin:0;padding-left:20px"><li>列表项必须被列表包住</li></ul>'
  },
  {
    name: 'dl', cat: 'list', title: '描述列表',
    desc: '成对出现"名称 + 说明"的内容，比如名词解释、参数表。',
    keys: ['名词解释', '名称和说明', '键值', '描述', '参数表'],
    syntax: '<dl>\n  <dt>标签名</dt>\n  <dd>说明文字</dd>\n</dl>',
    demo: '<dl style="margin:0"><dt style="font-weight:600">div</dt><dd style="margin:0 0 8px;color:#666">通用容器</dd><dt style="font-weight:600">p</dt><dd style="margin:0;color:#666">段落</dd></dl>'
  },
  {
    name: 'dt', cat: 'list', title: '描述项名称',
    desc: '描述列表里"名称"的那一半，也就是被解释的词。',
    keys: ['名词', '术语', '名称'],
    syntax: '<dt>被解释的词</dt>',
    demo: '<dl style="margin:0"><dt style="font-weight:600">HTML</dt><dd style="margin:0;color:#666">超文本标记语言</dd></dl>'
  },
  {
    name: 'dd', cat: 'list', title: '描述项说明',
    desc: '描述列表里"说明"的那一半，默认带缩进。',
    keys: ['解释', '说明文字', '释义'],
    syntax: '<dd>解释的文字</dd>',
    demo: '<dl style="margin:0"><dt style="font-weight:600">CSS</dt><dd style="margin:0;color:#666">层叠样式表，负责外观</dd></dl>'
  },

  /* ================= 表单 ================= */
  {
    name: 'form', cat: 'form', title: '表单',
    desc: '把输入控件包起来，统一提交数据。',
    keys: ['表单', '提交', '收集数据'],
    syntax: '<form action="/search">…</form>',
    demo: '<form onsubmit="return false" style="display:flex;gap:8px"><input placeholder="搜索标签" style="flex:1;padding:8px 10px;border:1px solid #ddd;border-radius:8px"><button style="padding:8px 14px;background:#111;color:#fff;border:0;border-radius:8px">搜</button></form>'
  },
  {
    name: 'input', cat: 'form', title: '输入框',
    desc: '让用户输入文字、日期、密码等，用 type 指定类型。',
    keys: ['输入框', '打字', '文本框', '搜索框', '密码', '日期选择', '勾选框', '单选', '复选框'],
    syntax: '<input type="text" placeholder="请输入">',
    demo: '<input type="text" placeholder="请输入关键词" style="padding:8px 10px;border:1px solid #ddd;border-radius:8px;width:100%">'
  },
  {
    name: 'textarea', cat: 'form', title: '多行输入',
    desc: '可以输入多行文字的输入框，比如留言、代码。',
    keys: ['多行', '文本域', '留言', '长文本', '意见框'],
    syntax: '<textarea rows="4"></textarea>',
    demo: '<textarea rows="3" placeholder="写点什么…" style="width:100%;padding:8px 10px;border:1px solid #ddd;border-radius:8px"></textarea>'
  },
  {
    name: 'select', cat: 'form', title: '下拉选择',
    desc: '从一组固定选项里选一个，需要配合 option 使用。',
    keys: ['下拉', '选择', '选项框', '下拉框', '下拉菜单'],
    syntax: '<select>\n  <option>选项一</option>\n</select>',
    demo: '<select style="padding:8px 10px;border:1px solid #ddd;border-radius:8px"><option>选项一</option><option>选项二</option></select>'
  },
  {
    name: 'option', cat: 'form', title: '下拉选项',
    desc: '下拉框里的一个选项，必须写在 select 里面。',
    keys: ['选项', '下拉项', '候选项'],
    syntax: '<option>选项文字</option>',
    demo: '<select style="padding:8px 10px;border:1px solid #ddd;border-radius:8px"><option>文本排版</option><option>结构布局</option><option>表单</option></select>'
  },
  {
    name: 'button', cat: 'form', title: '按钮',
    desc: '可点击的按钮，用来提交表单或触发操作。',
    keys: ['按钮', '点击', '提交按钮', '点击我'],
    syntax: '<button type="button">点我</button>',
    demo: '<button type="button" style="padding:8px 16px;background:#E87A4E;color:#fff;border:0;border-radius:8px">点我</button>'
  },
  {
    name: 'label', cat: 'form', title: '表单标签',
    desc: '给输入框配一个文字说明，点击文字也能聚焦输入框。',
    keys: ['表单说明', '标签文字', '点文字聚焦', '输入框文字'],
    syntax: '<label for="kw">关键词</label>\n<input id="kw">',
    demo: '<label for="kw" style="display:block;font-size:12px;color:#888;margin-bottom:4px">关键词</label><input id="kw" style="padding:8px 10px;border:1px solid #ddd;border-radius:8px">'
  },
  {
    name: 'fieldset', cat: 'form', title: '控件分组',
    desc: '把一组相关控件框在一起，自动带一个边框。',
    keys: ['分组', '框住', '表单分组', '边框'],
    syntax: '<fieldset>\n  <legend>基本信息</legend>\n</fieldset>',
    demo: '<fieldset style="border:1px solid #ddd;border-radius:8px;padding:10px"><legend style="font-size:12px;padding:0 6px">基本信息</legend><input placeholder="姓名" style="padding:6px 10px;border:1px solid #ddd;border-radius:6px"></fieldset>'
  },
  {
    name: 'legend', cat: 'form', title: '分组标题',
    desc: 'fieldset 分组的标题文字，显示在边框线上。',
    keys: ['分组标题', '框标题'],
    syntax: '<legend>分组标题</legend>',
    demo: '<fieldset style="border:1px solid #ddd;border-radius:8px;padding:10px"><legend style="font-size:12px;padding:0 6px;color:#E87A4E">我在边框上</legend>分组内容</fieldset>'
  },
  {
    name: 'datalist', cat: 'form', title: '输入建议',
    desc: '给输入框提供一列候选词，用户可以选也可以自己打。',
    keys: ['自动补全', '候选词', '提示选项', '联想输入'],
    syntax: '<input list="city">\n<datalist id="city">\n  <option>杭州</option>\n</datalist>',
    demo: '<input list="cities" placeholder="输入或选择城市" style="padding:8px 10px;border:1px solid #ddd;border-radius:8px"><datalist id="cities"><option value="杭州"></option><option value="上海"></option><option value="北京"></option></datalist>'
  },

  /* ================= 多媒体 ================= */
  {
    name: 'img', cat: 'media', title: '图片',
    desc: '在页面里插入图片，alt 写图片说明（加载失败时显示）。',
    keys: ['图片', '插图', '照片', '配图', '插入图片'],
    syntax: '<img src="图片地址" alt="图片说明">',
    demo: '<div style="height:70px;border-radius:8px;background:linear-gradient(135deg,#FDEEE7,#F5F5F7);display:flex;align-items:center;justify-content:center;color:#B4501F;font-size:12px">img 占位示意图</div>'
  },
  {
    name: 'figure', cat: 'media', title: '图文组合',
    desc: '把图片和它的说明文字包成一个整体。',
    keys: ['图片说明', '图文', '配图说明'],
    syntax: '<figure>\n  <img src="…">\n  <figcaption>说明</figcaption>\n</figure>',
    demo: '<figure style="margin:0"><div style="height:56px;border-radius:8px;background:#F5F5F7"></div><figcaption style="font-size:12px;color:#888;margin-top:6px">图 1 图片说明</figcaption></figure>'
  },
  {
    name: 'figcaption', cat: 'media', title: '图片说明文字',
    desc: 'figure 里的说明文字，显示在图片下方或上方。',
    keys: ['图注', '图片下方文字', '说明文字'],
    syntax: '<figcaption>图片说明</figcaption>',
    demo: '<figure style="margin:0"><div style="height:44px;border-radius:8px;background:#F5F5F7"></div><figcaption style="font-size:12px;color:#888;margin-top:6px">我是图注</figcaption></figure>'
  },
  {
    name: 'video', cat: 'media', title: '视频',
    desc: '嵌入一段视频，加 controls 才有播放条。',
    keys: ['视频', '播放', '影片'],
    syntax: '<video src="视频地址" controls></video>',
    demo: '<div style="height:70px;border-radius:8px;background:#111;color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px">▶ video 播放器区域</div>'
  },
  {
    name: 'audio', cat: 'media', title: '音频',
    desc: '嵌入音频播放器，同样需要 controls 才能操作。',
    keys: ['音频', '音乐', '声音', '播放音乐'],
    syntax: '<audio src="音频地址" controls></audio>',
    demo: '<audio controls style="width:100%"></audio>'
  },
  {
    name: 'source', cat: 'media', title: '多格式来源',
    desc: '给视频/音频提供多个格式，浏览器挑一个能播的用。',
    keys: ['多种格式', '兼容格式', '备选来源'],
    syntax: '<video controls>\n  <source src="a.webm">\n  <source src="a.mp4">\n</video>',
    demo: '<div style="height:56px;border-radius:8px;background:#111;color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px">video + source 多格式</div>'
  },
  {
    name: 'iframe', cat: 'media', title: '内嵌页面',
    desc: '在当前页面里嵌另一个网页，比如嵌地图、嵌视频网站。',
    keys: ['嵌入网页', '嵌套页面', '地图', '嵌视频', '内联框架'],
    syntax: '<iframe src="https://example.com"></iframe>',
    demo: '<iframe srcdoc="<p style=\'font-family:sans-serif;padding:10px\'>我是被嵌进来的小页面</p>" style="width:100%;height:70px;border:1px solid #ddd;border-radius:8px"></iframe>'
  },
  {
    name: 'canvas', cat: 'media', title: '画布',
    desc: '一块可以用 JavaScript 画图的白布，做图表、小游戏都用它。',
    keys: ['画图', '绘图', '游戏', '图表', 'canvas'],
    syntax: '<canvas id="cv" width="400" height="200"></canvas>',
    demo: '<canvas width="300" height="70" style="border:1px solid #ddd;border-radius:8px"></canvas><p style="font-size:12px;color:#888">画布内容需要 JS 来画</p>'
  },
  {
    name: 'svg', cat: 'media', title: '矢量图',
    desc: '直接在 HTML 里写矢量图形，放大不糊，常用来做图标。',
    keys: ['矢量图', '图标', '放大不糊', 'svg'],
    syntax: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>',
    demo: '<svg viewBox="0 0 24 24" width="60" height="60"><circle cx="12" cy="12" r="9" fill="none" stroke="#E87A4E" stroke-width="2"/><path d="M8 12l3 3 5-6" fill="none" stroke="#E87A4E" stroke-width="2"/></svg>'
  },

  /* ================= 表格 ================= */
  {
    name: 'table', cat: 'table', title: '表格',
    desc: '按行和列展示数据，配合 tr、td、th 使用。',
    keys: ['表格', '行列', '数据表'],
    syntax: '<table>\n  <tr><th>表头</th></tr>\n  <tr><td>数据</td></tr>\n</table>',
    demo: '<table style="border-collapse:collapse;width:100%;font-size:12px"><tr><th style="border:1px solid #eee;padding:6px;background:#FAFAFB">标签</th><th style="border:1px solid #eee;padding:6px;background:#FAFAFB">作用</th></tr><tr><td style="border:1px solid #eee;padding:6px">div</td><td style="border:1px solid #eee;padding:6px">容器</td></tr></table>'
  },
  {
    name: 'tr', cat: 'table', title: '表格行',
    desc: '表格里的一行，里面放 th 或 td。',
    keys: ['表格行', '一行'],
    syntax: '<tr><td>一行数据</td></tr>',
    demo: '<table style="border-collapse:collapse;font-size:12px"><tr><td style="border:1px solid #eee;padding:6px">这是 tr 里的一行</td></tr></table>'
  },
  {
    name: 'th', cat: 'table', title: '表头单元格',
    desc: '表头格，默认加粗居中，用来标明这一列是什么。',
    keys: ['表头', '标题行', '加粗单元格'],
    syntax: '<th>表头名称</th>',
    demo: '<table style="border-collapse:collapse;font-size:12px"><tr><th style="border:1px solid #eee;padding:6px;background:#FAFAFB">表头</th></tr></table>'
  },
  {
    name: 'td', cat: 'table', title: '数据单元格',
    desc: '表格里存放具体数据的格子。',
    keys: ['单元格', '数据格', '一格'],
    syntax: '<td>数据内容</td>',
    demo: '<table style="border-collapse:collapse;font-size:12px"><tr><td style="border:1px solid #eee;padding:6px">数据单元格</td></tr></table>'
  },
  {
    name: 'thead', cat: 'table', title: '表头区域',
    desc: '把表格的头部行包起来，方便整块设置样式。',
    keys: ['表头区域', '头部', 'thead'],
    syntax: '<table>\n  <thead><tr><th>列名</th></tr></thead>\n</table>',
    demo: '<table style="border-collapse:collapse;width:100%;font-size:12px"><thead><tr><th style="border:1px solid #eee;padding:6px;background:#FDEEE7;color:#B4501F">姓名</th></tr></thead><tbody><tr><td style="border:1px solid #eee;padding:6px">小伴</td></tr></tbody></table>'
  },
  {
    name: 'tbody', cat: 'table', title: '表体区域',
    desc: '包住表格的数据行，即使不写浏览器也会自动补上。',
    keys: ['数据区域', '表体', '主体行'],
    syntax: '<tbody>\n  <tr><td>数据</td></tr>\n</tbody>',
    demo: '<table style="border-collapse:collapse;font-size:12px"><tbody><tr><td style="border:1px solid #eee;padding:6px">tbody 里的一行数据</td></tr></tbody></table>'
  },
  {
    name: 'tfoot', cat: 'table', title: '表尾区域',
    desc: '表格底部的合计行、备注行，放在这里语义更清晰。',
    keys: ['合计', '表尾', '底部行', '汇总'],
    syntax: '<tfoot>\n  <tr><td>合计</td></tr>\n</tfoot>',
    demo: '<table style="border-collapse:collapse;width:100%;font-size:12px"><tbody><tr><td style="border:1px solid #eee;padding:6px">项目A</td><td style="border:1px solid #eee;padding:6px">10</td></tr></tbody><tfoot><tr><td style="border:1px solid #eee;padding:6px;background:#FAFAFB;font-weight:600">合计</td><td style="border:1px solid #eee;padding:6px;background:#FAFAFB;font-weight:600">10</td></tr></tfoot></table>'
  },
  {
    name: 'caption', cat: 'table', title: '表格标题',
    desc: '整张表格的标题，默认显示在表格上方居中。',
    keys: ['表格标题', '表标题', '表名'],
    syntax: '<table>\n  <caption>成绩表</caption>\n</table>',
    demo: '<table style="border-collapse:collapse;font-size:12px"><caption style="font-size:13px;font-weight:600;margin-bottom:4px">期中成绩表</caption><tr><td style="border:1px solid #eee;padding:6px">数据…</td></tr></table>'
  },
  {
    name: 'colspan-attr', cat: 'table', title: '跨列合并（属性）',
    desc: '不是标签，是写在 td/th 上的属性，让一格横跨好几列。',
    keys: ['合并单元格', '跨列', '横跨', '合并'],
    syntax: '<td colspan="2">横跨两列</td>',
    demo: '<table style="border-collapse:collapse;width:100%;font-size:12px"><tr><td style="border:1px solid #eee;padding:6px">普通格</td><td style="border:1px solid #eee;padding:6px">普通格</td></tr><tr><td colspan="2" style="border:1px solid #eee;padding:6px;background:#FDEEE7">我横跨了两列（colspan=2）</td></tr></table>'
  },
  {
    name: 'rowspan-attr', cat: 'table', title: '跨行合并（属性）',
    desc: '写在 td/th 上的属性，让一格竖跨好几行。',
    keys: ['合并单元格', '跨行', '竖跨', '纵向合并'],
    syntax: '<td rowspan="2">竖跨两行</td>',
    demo: '<table style="border-collapse:collapse;font-size:12px"><tr><td rowspan="2" style="border:1px solid #eee;padding:6px;background:#FDEEE7">竖跨两行</td><td style="border:1px solid #eee;padding:6px">上行</td></tr><tr><td style="border:1px solid #eee;padding:6px">下行</td></tr></table>'
  },

  /* ================= 文档元信息 ================= */
  {
    name: 'html', cat: 'doc', title: '根元素',
    desc: '整个页面的最外层标签，所有内容都要写在它里面。',
    keys: ['根元素', '最外层', '整个页面'],
    syntax: '<!DOCTYPE html>\n<html lang="zh-CN">…</html>',
    demo: '<div style="padding:10px;border:2px solid #111;border-radius:8px;font-size:12px">&lt;html&gt; — 我包住了页面的一切</div>'
  },
  {
    name: 'head', cat: 'doc', title: '页面头部',
    desc: '放看不见的配置：标题、编码、样式表、图标。',
    keys: ['页面配置', '头部信息', '看不见的部分'],
    syntax: '<head>\n  <meta charset="UTF-8">\n  <title>页面标题</title>\n</head>',
    demo: '<div style="padding:10px;background:#FAFAFB;border-radius:8px;font-size:12px;color:#666">head 里的东西不会显示在页面上</div>'
  },
  {
    name: 'body', cat: 'doc', title: '页面主体',
    desc: '用户能看见的所有内容都写在 body 里。',
    keys: ['主体', '可见内容', '页面内容'],
    syntax: '<body>\n  <h1>看得见的内容</h1>\n</body>',
    demo: '<div style="padding:10px;border:1px dashed #E87A4E;border-radius:8px;font-size:12px">body —— 你现在看到的一切都在这里</div>'
  },
  {
    name: 'title', cat: 'doc', title: '浏览器标签页标题',
    desc: '显示在浏览器标签页和收藏夹里的标题，不是页面里的标题。',
    keys: ['标签页标题', '浏览器标题', '网页名字'],
    syntax: '<title>我的网页</title>',
    demo: '<div style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;background:#F5F5F7;border-radius:8px 8px 0 0;font-size:12px">🔖 我的网页 — 这就是 title</div>'
  },
  {
    name: 'meta', cat: 'doc', title: '页面元设置',
    desc: '设置编码、视口宽度、页面描述等配置信息。',
    keys: ['编码', 'utf-8', '手机适配', 'viewport', '页面描述', '乱码'],
    syntax: '<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">',
    demo: '<div style="padding:10px;background:#FAFAFB;border-radius:8px;font-size:12px;color:#666">没有 charset="UTF-8"，中文就可能变成乱码</div>'
  },
  {
    name: 'link', cat: 'doc', title: '引入外部资源',
    desc: '引入外部文件，最常见的是引 CSS 样式表和网站图标。',
    keys: ['引css', '样式表', '外部文件', 'favicon', '图标'],
    syntax: '<link rel="stylesheet" href="style.css">',
    demo: '<div style="padding:10px;background:#FAFAFB;border-radius:8px;font-size:12px;color:#666">本项目就用它引入了 main.css</div>'
  },
  {
    name: 'style', cat: 'doc', title: '内嵌样式',
    desc: '直接在页面里写 CSS，适合小段样式或测试。',
    keys: ['写css', '内嵌样式', 'style标签'],
    syntax: '<style>\n  p { color: #E87A4E; }\n</style>',
    demo: '<style>.__demoP{color:#E87A4E}</style><p class="__demoP">这段颜色是 style 标签设置的</p>'
  },
  {
    name: 'script', cat: 'doc', title: '脚本',
    desc: '写 JavaScript 代码或引入外部 JS 文件。',
    keys: ['js', 'javascript', '脚本', '交互逻辑', '引入js'],
    syntax: '<script src="app.js"></script>',
    demo: '<div style="padding:10px;background:#FAFAFB;border-radius:8px;font-size:12px;color:#666">本项目的搜索、收藏都是 script 实现的</div>'
  },
  {
    name: 'noscript', cat: 'doc', title: '禁用 JS 提示',
    desc: '浏览器禁用 JavaScript 时显示的备用提示。',
    keys: ['禁用js', '备用提示', 'noscript'],
    syntax: '<noscript>请开启 JavaScript</noscript>',
    demo: '<div style="padding:10px;background:#FFF7E6;border-radius:8px;font-size:12px;color:#B4501F">开启了 JS 时，这段提示不会出现</div>'
  },

  /* ================= 交互组件 ================= */
  {
    name: 'details', cat: 'interact', title: '折叠面板',
    desc: '点击标题才展开内容的折叠块，不用写一行 JS。',
    keys: ['折叠', '展开收起', '手风琴', '点击展开', '更多内容'],
    syntax: '<details>\n  <summary>点我展开</summary>\n  内容\n</details>',
    demo: '<details style="border:1px solid #ddd;border-radius:8px;padding:8px"><summary style="cursor:pointer;color:#E87A4E">点击展开详情</summary><p style="margin:8px 0 0;font-size:12px;color:#666">我藏在里面，点标题才出现。</p></details>'
  },
  {
    name: 'summary', cat: 'interact', title: '折叠标题',
    desc: 'details 的标题行，始终显示，点击它切换展开状态。',
    keys: ['折叠标题', '展开按钮', '摘要'],
    syntax: '<summary>始终显示的标题</summary>',
    demo: '<details open style="border:1px solid #ddd;border-radius:8px;padding:8px"><summary style="cursor:pointer;color:#E87A4E">我是 summary 标题</summary><p style="margin:8px 0 0;font-size:12px;color:#666">下面的内容已展开。</p></details>'
  },
  {
    name: 'dialog', cat: 'interact', title: '弹窗对话框',
    desc: '浏览器原生的弹窗，用 showModal() 打开自带遮罩。',
    keys: ['弹窗', '对话框', '模态框', '遮罩'],
    syntax: '<dialog id="d">内容</dialog>\n<script>d.showModal()</script>',
    demo: '<div style="padding:10px;border:1px solid #ddd;border-radius:8px;position:relative"><div style="position:absolute;inset:0;background:rgba(0,0,0,.2);border-radius:8px"></div><div style="position:relative;background:#fff;border-radius:8px;padding:10px;font-size:12px;box-shadow:0 4px 12px rgba(0,0,0,.15)">我是 dialog 弹窗</div></div>'
  },
  {
    name: 'progress', cat: 'interact', title: '进度条',
    desc: '显示任务完成进度，比如下载进度、表单完成度。',
    keys: ['进度条', '进度', '加载', '完成度'],
    syntax: '<progress value="70" max="100"></progress>',
    demo: '<label style="font-size:12px;color:#888">学习进度</label><br><progress value="70" max="100" style="width:100%;accent-color:#E87A4E"></progress>'
  },
  {
    name: 'meter', cat: 'interact', title: '度量条',
    desc: '在已知范围内显示一个数值，比如磁盘占用、评分。',
    keys: ['度量', '数值范围', '评分', '占用率'],
    syntax: '<meter value="0.8" min="0" max="1">80%</meter>',
    demo: '<label style="font-size:12px;color:#888">内存占用 80%</label><br><meter value="0.8" min="0" max="1" style="width:100%;accent-color:#E87A4E"></meter>'
  }
];

/* 暴露给其他页面使用 */
window.TAGBOOK_DATA = { categories: CATEGORIES, tags: TAGS };
