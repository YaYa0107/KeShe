/* ============================================================
   标签簿 · 数据层
   data.js —— 内置标签库（91 个标签 + 61 个属性词条 / 8 个分类）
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
    desc: '为文字添加下划线。链接自带下划线，应避免混用。',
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
    desc: '引用外部内容或说明文字，浏览器默认以左缩进显示。',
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
    keys: ['输入框', '打字', '文本框', '搜索框', '密码', '日期选择', '勾选框', '单选', '复选框', 'checked', '勾选', '选中状态'],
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
    desc: '嵌入视频，需设置 controls 属性才显示播放控件。',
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
    desc: '可通过 JavaScript 绘图的画布区域，常用于图表与游戏。',
    keys: ['画图', '绘图', '游戏', '图表', 'canvas'],
    syntax: '<canvas id="cv" width="400" height="200"></canvas>',
    demo: '<canvas width="300" height="70" style="border:1px solid #ddd;border-radius:8px"></canvas><p style="font-size:12px;color:#888">画布内容需要 JS 来画</p>'
  },
  {
    name: 'svg', cat: 'media', title: '矢量图',
    desc: '在 HTML 中直接编写矢量图形，缩放不失真，常用于图标。',
    keys: ['矢量图', '图标', '放大不糊', 'svg', 'xmlns', 'viewBox'],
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
    vals: [["2 - 10", "该单元格横向合并的列数，默认 1；不能超过所在行的总列数"], ["0", "部分浏览器解释为跨到行尾，不推荐依赖此行为"]],
    syntax: '<td colspan="2">横跨两列</td>',
    demo: '<table style="border-collapse:collapse;width:100%;font-size:12px"><tr><td style="border:1px solid #eee;padding:6px">普通格</td><td style="border:1px solid #eee;padding:6px">普通格</td></tr><tr><td colspan="2" style="border:1px solid #eee;padding:6px;background:#FDEEE7">我横跨了两列（colspan=2）</td></tr></table>'
  },
  {
    name: 'rowspan-attr', cat: 'table', title: '跨行合并（属性）',
    desc: '写在 td/th 上的属性，让一格竖跨好几行。',
    keys: ['合并单元格', '跨行', '竖跨', '纵向合并'],
    vals: [["2 - 8", "该单元格纵向合并的行数，默认 1"], ["0", "跨到表格末尾，兼容性差，建议写明具体行数"]],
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
    desc: '点击标题后展开内容的折叠区块，无需 JavaScript 即可实现。',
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
,
  /* ---------- 补充：站内示例用到的标签 ---------- */
  {
    name: 'h3', cat: 'text', title: '三级标题',
    desc: 'h2 下面的小节标题，再细分还有 h4～h6，数字越大层级越低。',
    keys: ['三级标题', '小节标题', '子标题', '标题层级', 'h3'],
    syntax: '<h3>小节标题</h3>',
    demo: '<h3>本章小节</h3><p>三级标题通常用来切分 h2 区块里的内容。</p>'
  },
  {
    name: 'h4', cat: 'text', title: '四级标题',
    desc: '比 h3 更低一级的标题，常用于文章里的小点。',
    keys: ['四级标题', '小点标题', 'h4', '标题层级'],
    syntax: '<h4>小点标题</h4>',
    demo: '<h4>练习要点</h4><p>页面里用得不多，层级深时再拿它兜底。</p>'
  },
  {
    name: 'kbd', cat: 'text', title: '键盘按键',
    desc: '表示键盘上的按键或快捷键，浏览器会把它显示成小键帽的样子。',
    keys: ['键盘', '按键', '快捷键', 'ctrl', '回车键', 'kbd'],
    syntax: '<p>按 <kbd>Ctrl</kbd> + <kbd>S</kbd> 保存</p>',
    demo: '<p>按 <kbd>Ctrl</kbd> + <kbd>S</kbd> 保存文件，按 <kbd>F12</kbd> 打开开发者工具。</p>'
  },
  {
    name: 'optgroup', cat: 'form', title: '选项分组',
    desc: '给 select 下拉里的 option 分组，组名写在它的 label 属性上。',
    keys: ['下拉分组', '选项分组', '分组下拉', 'optgroup'],
    syntax: '<select><optgroup label="理科"><option>数学</option></optgroup></select>',
    demo: '<select style="padding:6px 10px;border:1px solid #ddd;border-radius:8px"><optgroup label="理科"><option>数学</option><option>物理</option></optgroup><optgroup label="文科"><option>语文</option><option>英语</option></optgroup></select>'
  },
  {
    name: 'circle', cat: 'media', title: '圆形（SVG 图形）',
    desc: '不是标签页里的"圆"，是写在 svg 内部的图形元素：cx/cy 定圆心，r 定半径。',
    keys: ['圆形', '画圆', '圆心', '半径', 'cx', 'cy', 'circle'],
    syntax: '<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="20"/></svg>',
    demo: '<svg viewBox="0 0 60 40" width="120" height="80"><circle cx="20" cy="20" r="15" fill="#FDEEE7" stroke="#E87A4E" stroke-width="2"/><circle cx="45" cy="20" r="10" fill="#E87A4E"/></svg>'
  },
  {
    name: 'path', cat: 'media', title: '路径（SVG 图形）',
    desc: 'svg 里最自由的图形，用 d 属性一段段描述线条走向，图标几乎都是它画的。',
    keys: ['路径', '画线', '图标形状', 'd属性', '折线', 'path'],
    syntax: '<svg viewBox="0 0 40 40"><path d="M5 35 L20 5 L35 35"/></svg>',
    demo: '<svg viewBox="0 0 40 40" width="80" height="80"><path d="M8 30 L20 8 L32 30" fill="none" stroke="#E87A4E" stroke-width="3" stroke-linecap="round"/></svg>'
  },
  {
    name: 'rect', cat: 'media', title: '矩形（SVG 图形）',
    desc: 'svg 里画矩形：x/y 定位置，width/height 定大小，rx 可以把角变圆。',
    keys: ['矩形', '方块', '圆角矩形', '画方块', 'rect'],
    syntax: '<svg viewBox="0 0 40 24"><rect x="2" y="2" width="36" height="20" rx="4"/></svg>',
    demo: '<svg viewBox="0 0 40 24" width="120" height="72"><rect x="2" y="2" width="36" height="20" rx="4" fill="#FDEEE7" stroke="#E87A4E"/></svg>'
  },
  /* ---------- 属性词条（沿用 colspan-attr 的先例格式，-attr 结尾） ---------- */
  {
    name: 'viewBox-attr', cat: 'media', title: 'viewBox 坐标系（属性）',
    desc: 'svg 的核心属性：定义内部坐标系 "min-x min-y 宽 高"，图形按它缩放而不失真。',
    keys: ['坐标系', '视窗', '缩放', '画布坐标', 'viewBox'],
    vals: [["0 0 24 24", "图标最常用的坐标系：内部按 24×24 绘制，外部可任意缩放"], ["0 0 100 100", "简单图形常用整数坐标系，便于心算坐标"], ["min-x min-y w h", "四个数字依次表示起点横纵坐标与可视区宽高，用空格分隔"]],
    syntax: '<svg viewBox="0 0 100 100">…</svg>',
    demo: '<svg viewBox="0 0 100 40" width="250" height="100" style="border:1px dashed #E87A4E;border-radius:8px"><circle cx="20" cy="20" r="12" fill="#FDEEE7" stroke="#E87A4E"/><text x="52" y="24" font-size="9" fill="#999">坐标系宽100 高40</text></svg>'
  },
  {
    name: 'src-attr', cat: 'media', title: '资源地址（属性）',
    desc: '不是标签，是 img / video / audio / iframe / script 共用的属性，告诉浏览器"文件在哪里"。',
    keys: ['地址', '文件路径', '图片来源', '引入', 'src'],
    vals: [["assets/media/demo.mp4", "站内相对路径，推荐写法"], ["https://example.com/a.png", "网络绝对地址，需对方允许跨域或为公开资源"], ["data:image/png;base64,...", "把小图片直接编码进 HTML，不额外发请求"], ["（随宿主标签变化）", "img 只接受图片，video/audio 接受媒体，script 接受 JS，iframe 接受网页"]],
    syntax: '<img src="photo.jpg" alt="我的照片">',
    demo: '<p style="font-size:13px;color:#666">src 指向的资源会加载出来，这里用内嵌图表演示：</p><img src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 64 64%27%3E%3Crect width=%2764%27 height=%2764%27 rx=%2712%27 fill=%27%23FDEEE7%27/%3E%3Ctext x=%2732%27 y=%2740%27 font-size=%2718%27 text-anchor=%27middle%27 fill=%27%23E87A4E%27%3Eimg%3C/text%3E%3C/svg%3E" alt="src 加载出来的示例图" width="64" height="64">'
  },
  {
    name: 'placeholder-attr', cat: 'form', title: '占位提示（属性）',
    desc: '不是标签，是写在 input / textarea 上的浅灰提示文字，用户一开始输入就消失。',
    keys: ['提示文字', '占位符', '灰字提示', '输入提示', 'placeholder'],
    vals: [["请输入用户名", "任意提示文字，输入内容后自动消失"], ["（不可当作 label 使用）", "占位符对比度低且输入后消失，无障碍要求必须另配 label"]],
    syntax: '<input placeholder="请输入姓名">',
    demo: '<input placeholder="试试输入点什么…" style="padding:8px 10px;border:1px solid #ddd;border-radius:8px;width:100%">'
  },
  {
    name: 'value-attr', cat: 'form', title: '值（属性）',
    desc: '控件当前携带的数据：input 的预填文字、option 提交的值、progress/meter 的读数。',
    keys: ['值', '预填内容', '数据值', '读数', 'value'],
    vals: [["文本", "input/textarea 的初始内容"], ["数字", "number/range 的初始值，必须落在 min 与 max 之间"], ["2026-12-09", "date 类控件必须使用 YYYY-MM-DD 格式"], ["（提交时才是真正的数据）", "表单提交发送的是用户修改后的当前值，不是初始 value"]],
    syntax: '<input value="示例内容">',
    demo: '<input value="已经帮你填好了" style="padding:8px 10px;border:1px solid #ddd;border-radius:8px;width:100%"><br><progress value="60" max="100" style="width:100%;margin-top:8px;accent-color:#E87A4E"></progress>'
  },
  {
    name: 'name-attr', cat: 'form', title: '字段名（属性）',
    desc: '为表单控件或 meta 指定名称，提交后服务器依据它识别每个值，如 name="username"。',
    keys: ['字段名', '控件命名', '参数名', 'name'],
    vals: [["username", "同一表单内不可重复，否则后面的会覆盖前面的"], ["email", "服务器按键名取值，因此命名要稳定"], ["items[]", "需要提交同名多值（如复选框组）时，PHP 等后端常用数组写法"]],
    syntax: '<input name="username" placeholder="用户名">',
    demo: '<label style="font-size:13px">用户名：</label><input name="username" placeholder="username" style="padding:6px 10px;border:1px solid #ddd;border-radius:8px"><p style="font-size:12px;color:#888;margin-top:6px">提交时这个框的值会以 username=xxx 发送</p>'
  },
  {
    name: 'action-attr', cat: 'form', title: '表单提交地址（属性）',
    desc: '不是标签，是 form 上的属性：数据发往哪个网址，常配合 method="post" 使用。',
    keys: ['提交地址', '发送目标', '表单发往', 'action'],
    vals: [["submit.php", "站内处理程序"], ["https://api.example.com/form", "跨域提交需配合 method 与 CORS 设置"], ["（留空）", "省略 action 时提交回当前页面，课程作业中最常用"]],
    syntax: '<form action="/api/login" method="post">…</form>',
    demo: '<form action="#" method="post" onsubmit="return false" style="font-size:13px;color:#666">这个表单的 action 是 <code>#</code>（本页），点提交也不会跳转。</form>'
  },
  {
    name: 'onsubmit-attr', cat: 'form', title: '提交事件（属性）',
    desc: '写在 form 上的事件属性：点提交时执行一段 JS，return false 可以拦住真实发送。',
    keys: ['提交事件', '拦截提交', '表单事件', 'onsubmit'],
    vals: [["return validate()", "处理函数返回 false 可阻止表单提交"], ["event.preventDefault()", "现代写法：在处理函数内部阻止默认行为"], ["this.value = 1", "可直接写简单语句，但复杂逻辑应拆成独立函数"]],
    syntax: '<form onsubmit="return false">…</form>',
    demo: '<form onsubmit="alert(\'拦住了，数据没有发送\');return false" style="font-size:13px"><button type="submit" style="padding:6px 14px;border:1px solid #E87A4E;background:#FDEEE7;border-radius:8px;cursor:pointer;color:#c05b32">点我会被拦截</button></form>'
  },
  {
    name: 'onclick-attr', cat: 'interact', title: '点击事件（属性）',
    desc: '通用事件属性：元素被点击时执行 JavaScript，是最常用的交互入口。',
    keys: ['点击事件', '点击执行', '点一下', 'onclick'],
    vals: [["showMenu()","调用已定义的函数，最常用写法"], ["location.href=\"page.html\"","直接跳转，等价于用 a 标签，语义更差"], ["return false","阻止链接默认跳转（旧写法，现推荐 preventDefault）"]],
    syntax: '<button onclick="alert(\'你好\')">点我</button>',
    demo: '<button onclick="alert(\'你点到我啦！\')" style="padding:8px 16px;border:1px solid #E87A4E;background:#FDEEE7;border-radius:8px;cursor:pointer;color:#c05b32">点我试试 onclick</button>'
  },
  {
    name: 'charset-attr', cat: 'doc', title: '字符编码（属性）',
    desc: 'meta 上的编码声明，页面有中文就必须写 charset="UTF-8"，否则打开是乱码。',
    keys: ['编码', 'UTF-8', '乱码原因', 'charset'],
    vals: [["UTF-8", "唯一推荐的取值，能表示中文、emoji 与几乎所有文字"], ["GBK / gb2312", "早期中文编码，现已极少使用，混用会乱码"], ["（必须是 head 里第一条）", "浏览器需要提前知道编码，晚写可能导致首屏乱码"]],
    syntax: '<meta charset="UTF-8">',
    demo: '<p style="font-size:13px;color:#666">这一页能正常显示中文，全靠 head 里那行 <code>&lt;meta charset="UTF-8"&gt;</code>。</p>'
  },
  {
    name: 'lang-attr', cat: 'doc', title: '网页语言（属性）',
    desc: '写在 html 标签上的语言声明，zh-CN 表示简体中文，利于翻译工具和读屏软件。',
    keys: ['语言声明', '中文', 'zh-CN', 'lang'],
    vals: [["zh-CN", "简体中文"], ["zh-TW", "繁体中文"], ["en", "英语；en-US 表示美式英语"], ["ja / ko / fr / de", "日语 / 韩语 / 法语 / 德语"], ["（语言-地区两段式）", "遵循 BCP 47 规范；影响朗读发音、断行规则与翻译提示"]],
    syntax: '<html lang="zh-CN">',
    demo: '<p style="font-size:13px;color:#666">本站页面开头写的是 <code>&lt;html lang="zh-CN"&gt;</code>，告诉浏览器"这是简体中文页面"。</p>'
  },
  {
    name: 'rel-attr', cat: 'doc', title: '关系类型（属性）',
    desc: 'link / a 上的属性，声明当前页和目标文件的关系，如 rel="stylesheet" 表示"这是样式表"。',
    keys: ['关系', '样式表声明', 'stylesheet', 'rel'],
    vals: [["stylesheet", "声明这是样式表，link 引入 CSS 时必须写"], ["icon", "声明网站图标（favicon）"], ["noopener", "配合 target=_blank 使用，切断新页面对 window.opener 的访问"], ["noreferrer", "不向目标页面泄露来源地址，隐私更强"], ["preload", "提前下载关键资源，需配合 as 属性"], ["canonical", "声明本页面的规范网址，用于搜索引擎去重"], ["prev / next", "分页或系列文章的前后指向"], ["author / license / alternate", "标注作者、许可协议、替代版本（如移动版）"]],
    syntax: '<link rel="stylesheet" href="main.css">',
    demo: '<p style="font-size:13px;color:#666">rel="stylesheet" 相当于给浏览器指路："这个链接指向 CSS 文件，记得应用它。"</p>'
  },
  {
    name: 'class-attr', cat: 'layout', title: '类名（属性）',
    desc: '通用属性：为元素指定类名，CSS 通过 .类名 批量选择样式，是样式绑定的主要方式。',
    keys: ['类名', '样式类', 'class选择器', '组名', 'class'],
    vals: [["btn-primary", "单个类名"], ["btn primary large", "多个类名用空格分隔，可同时命中多条 CSS 规则"], ["（可任意命名）", "不能以数字开头，不能含空格；语义化命名比 red-box 更易维护"]],
    syntax: '<div class="card">…</div>',
    demo: '<style>.demo-card{border:1px solid #eee;border-left:4px solid #E87A4E;padding:8px 12px;border-radius:8px;font-size:13px}</style><div class="demo-card">这个方框的样式，就是靠 class="demo-card" 选中的</div>'
  },
  {
    name: 'width-attr', cat: 'media', title: '宽度（属性）',
    desc: 'img / canvas / video / svg 上直接写显示宽度（像素），常与 height 成对控制大小。',
    keys: ['宽度', '尺寸', '大小', '设置宽高', 'width'],
    vals: [["200", "像素数值，只写数字不写单位"], ["50%", "相对父容器宽度的百分比"], ["（建议交给 CSS）", "width 属性设置的是布局尺寸，高清屏图片仍会按原图下载"]],
    syntax: '<img src="photo.jpg" width="120" height="80">',
    demo: '<p style="font-size:13px;color:#666">同一形状，width 不同显示就不同：</p><svg width="40" height="24"><rect width="40" height="24" rx="4" fill="#FDEEE7" stroke="#E87A4E"/></svg> <svg width="90" height="24"><rect width="90" height="24" rx="4" fill="#FDEEE7" stroke="#E87A4E"/></svg>'
  },
  {
    name: 'srcdoc-attr', cat: 'media', title: '内嵌页面（属性）',
    desc: '在 iframe 属性中直接写入整页 HTML，无需外部文件即可显示内容，实时预览即基于此实现。',
    keys: ['内嵌HTML', 'iframe内容', '预览原理', 'srcdoc'],
    vals: [["<p>内容</p>", "直接写一整段 HTML；尖括号需转义为 &lt; &gt;"], ["（受 CSP 限制）", "设置了 iframe 的 sandbox 与 CSP 时可能被拒绝执行"]],
    syntax: '<iframe srcdoc="<p>你好</p>"></iframe>',
    demo: '<iframe srcdoc="<!DOCTYPE html><p style=\'font-family:sans-serif;font-size:13px\'>我是一段直接写在 iframe 属性里的完整页面</p>" style="width:100%;height:64px;border:1px solid #eee;border-radius:8px"></iframe>'
  }

,
  /* ---------- 同步自标签属性文档（含补充标签） ---------- */
  {
    name: 'h5', cat: 'text', title: '五级标题',
    desc: '比 h4 更低一级的标题，用于章节内部的细分条目。',
    keys: ['五级标题', '小标题', '标题层级'],
    syntax: '<h5>细分条目</h5>',
    demo: '<h5>练习要点</h5><p style="font-size:13px;color:#666">层级较深时使用，正文仍用 p 承载。</p>'
  },
  {
    name: 'h6', cat: 'text', title: '六级标题',
    desc: '最低一级的标题，字号与正文接近，主要表达层级关系。',
    keys: ['六级标题', '最小标题', '标题层级'],
    syntax: '<h6>补充说明</h6>',
    demo: '<h6>附注</h6><p style="font-size:13px;color:#666">h6 的默认字号与正文相近，层级信息比视觉效果更重要。</p>'
  },
  {
    name: 'map', cat: 'media', title: '图像热区定义',
    desc: '为图片划分若干可点击区域，配合 area 使用，通过 name 与 img 的 usemap 关联。',
    keys: ['图像映射', '热区', '点击图片不同位置', 'usemap'],
    syntax: '<img src="plan.jpg" usemap="#plan"><map name="plan">…</map>',
    demo: '<p style="font-size:13px;color:#666">map 本身不显示内容，它为 img 的 usemap 提供一组热区定义。</p>'
  },
  {
    name: 'area', cat: 'media', title: '图像热区',
    desc: 'map 内部的一个可点击区域：shape 定形状，coords 定位置，href 定跳转。',
    keys: ['热区', '可点击区域', '图形热点', '点击图片区域'],
    syntax: '<area shape="rect" coords="0,0,80,40" href="#a" alt="左半区">',
    demo: '<p style="font-size:13px;color:#666">area 是空元素，必须写在 map 内部，单独使用无效。</p>'
  },
  {
    name: 'href-attr', cat: 'text', title: '链接目标',
    desc: '链接或引用资源指向的地址：网址、相对路径、页内锚点（#id）、mailto: 邮箱或 tel: 电话。',
    keys: ['链接地址', '跳转目标', '锚点', 'mailto'],
    vals: [["page.html", "站内相对路径，推荐"], ["https://example.com", "外部完整网址"], ["#top", "页内锚点，跳到同页 id 或 name 为该值的元素"], ["mailto:name@example.com", "唤起邮件客户端"], ["tel:4000000000", "移动端拨号"], ["javascript:void(0)", "可执行脚本，语义差且不利无障碍，应改用 button"]],
    syntax: '<a href="#chapter2">跳到第二节</a>',
    demo: '<p style="font-size:13px">以 # 开头的值是页内锚点，需要页面中存在同名 id：<a href="#top" style="color:#E87A4E">回到顶部</a></p>'
  },
  {
    name: 'target-attr', cat: 'text', title: '打开位置',
    desc: '指定链接在哪里打开：_blank 新标签页，_self 当前页（默认）。',
    keys: ['新标签页', '新窗口打开', '_blank'],
    vals: [["_blank", "在新的标签页或窗口打开，最常用"], ["_self", "在当前页面打开（默认值，可省略）"], ["_parent", "在上一层框架中打开"], ["_top", "跳出所有框架，在最外层窗口打开"], ["自定义名称", "与某个 iframe 的 name 相同时，结果就渲染进那个框架"]],
    syntax: '<a href="https://example.com" target="_blank">新标签页打开</a>',
    demo: '<p style="font-size:13px"><code>target=&quot;_blank&quot;</code> 表示在新标签页打开：<a href="https://example.com" target="_blank" onclick="return false" style="color:#E87A4E">example.com</a></p>'
  },
  {
    name: 'download-attr', cat: 'text', title: '下载链接',
    desc: '点击后直接下载目标文件而不是在浏览器中打开，值可作为建议的文件名。',
    keys: ['下载文件', '保存附件', '另存为'],
    vals: [["（只写属性名）", "使用服务器建议的文件名保存"], ["report.pdf", "指定下载后的文件名，扩展名会被保留"], ["（仅同源有效）", "跨域链接上浏览器会忽略该属性，仍按普通跳转处理"]],
    syntax: '<a href="report.pdf" download="报告.pdf">下载</a>',
    demo: '<a href="#" download="report.pdf" onclick="return false" style="color:#E87A4E">下载 report.pdf</a>'
  },
  {
    name: 'type-attr', cat: 'form', title: '控件类型',
    desc: '同一标签依靠 type 切换形态：input 的 text / password / date / checkbox，button 的 submit / button。',
    keys: ['类型', '文本框', '密码框', '日期选择', '勾选框'],
    vals: [["text / password / email","单行文本 / 掩码口令 / 邮箱（移动端弹出对应键盘并校验格式）"], ["number / range","数字微调框 / 滑块，配合 min、max、step 使用"], ["date / time / datetime-local","日期 / 时间 / 日期加时间选择器，值格式为 YYYY-MM-DD"], ["month / week / color","月份 / 周 / 取色器，color 值为 #rrggbb"], ["checkbox / radio","复选框（可多选）/ 单选钮（同 name 互斥）"], ["file","文件选择，配合 accept 限定类型、multiple 允许多个"], ["submit / reset / button","提交 / 重置 / 普通按钮；button 不会提交表单"], ["hidden","不在页面显示，但仍会随表单提交"], ["search / tel / url","站内搜索框 / 电话号码 / 网址，各有专用键盘"]],
    syntax: '<input type="password" placeholder="输入密码">',
    demo: '<input type="text" placeholder="text" style="width:110px"><br><input type="password" placeholder="password" style="width:110px"><br><input type="date" style="width:150px">'
  },
  {
    name: 'start-attr', cat: 'list', title: '起始编号',
    desc: '有序列表从该数值开始编号，例如 start="5" 表示第一项显示为 5。',
    keys: ['起始编号', '从几开始', '编号起点'],
    vals: [["1","默认值，从 1 开始编号"], ["5","从 5 开始：5、6、7……常用于接续前文列表"], ["-3","允许负数与零，按字面显示 -3、-2、-1"], ["（仅有序列表有效）","对 ul 与 dl 无效，只有 ol 读取该值"]],
    syntax: '<ol start="5"><li>第五步</li></ol>',
    demo: '<ol start="5" style="font-size:13px"><li>第五步</li><li>第六步</li></ol>'
  },
  {
    name: 'alt-attr', cat: 'media', title: '替代文字',
    desc: '图片的文字说明：加载失败时显示，读屏软件朗读，搜索引擎据此理解图片内容。',
    keys: ['替代文字', '图片说明', '无障碍图片', '加载失败显示'],
    vals: [["产品正面图","描述图片内容，供读屏软件朗读、加载失败时显示"], ["alt=\"\"","纯装饰图片写空值，让读屏软件直接跳过"], ["（不要写文件名）","文件名对读屏用户毫无帮助"]],
    syntax: '<img src="photo.jpg" alt="实验室合影">',
    demo: '<img src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 64 64%27%3E%3Crect width=%2764%27 height=%2764%27 rx=%2712%27 fill=%27%23FDEEE7%27/%3E%3Ccircle cx=%2732%27 cy=%2732%27 r=%2714%27 fill=%27%23E87A4E%27/%3E%3C/svg%3E" alt="示例图片：橙色圆形图案" width="64" height="64"><p style="font-size:12px;color:#888;margin-top:6px">把 src 改成错误地址，就会显示这段 alt 文字</p>'
  },
  {
    name: 'loading-attr', cat: 'media', title: '加载时机',
    desc: 'loading="lazy" 表示图片滚动到视口附近才加载，可减轻首屏压力。',
    keys: ['懒加载', '延迟加载', '按需加载', '性能优化'],
    vals: [["eager", "立即加载，首屏图片应使用"], ["lazy", "滚动到附近才加载，长页面省流量"], ["auto", "浏览器自行决定，等同于不写"]],
    syntax: '<img src="large.jpg" loading="lazy">',
    demo: '<p style="font-size:13px;color:#666">长页面中的图片建议写 <code>loading="lazy"</code>，首屏只加载可见部分。</p>'
  },
  {
    name: 'controls-attr', cat: 'media', title: '播放控件',
    desc: 'video 与 audio 需要该属性才会显示播放条、进度与音量按钮。',
    keys: ['播放器', '播放按钮', '控制条'],
    vals: [["（只写属性名）","布尔属性，出现即生效，不需要写 =true"], ["（省略）","不写时视频区域没有播放按钮，用户无法操作"], ["（CSS 可临时隐藏）","可用 ::-webkit-media-controls 调整控件样式，但会破坏可用性"]],
    syntax: '<video src="clip.mp4" controls></video>',
    demo: '<audio controls style="width:100%"></audio><p style="font-size:12px;color:#888;margin-top:6px">没有 controls 时用户看不到任何播放按钮</p>'
  },
  {
    name: 'poster-attr', cat: 'media', title: '视频封面',
    desc: '视频开始播放之前显示的封面图像地址。',
    keys: ['封面图', '视频封面', '预览图'],
    vals: [["assets/cover.jpg","视频开始播放前显示的封面图"], ["（省略）","没有封面时浏览器通常显示第一帧或纯黑区域"], ["（不要用大图）","封面会立即下载，应与视频同宽以节省流量"]],
    syntax: '<video src="clip.mp4" poster="cover.jpg" controls></video>',
    demo: '<video poster="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 160 90%27%3E%3Crect width=%27160%27 height=%2790%27 fill=%27%232b2b31%27/%3E%3Ctext x=%2780%27 y=%2750%27 font-size=%2714%27 text-anchor=%27middle%27 fill=%27%23FDEEE7%27%3Eposter%3C/text%3E%3C/svg%3E" controls style="width:100%;max-width:280px"></video>'
  },
  {
    name: 'autoplay-attr', cat: 'media', title: '自动播放',
    desc: '资源加载完成后自动开始播放；多数浏览器要求同时设置 muted 才允许。',
    keys: ['自动播放', '自动开始'],
    vals: [["（只写属性名）","加载完成后自动播放"], ["（须配合 muted）","浏览器策略：带声音的自动播放会被拦截，静音才允许"], ["（移动端限制）","多数手机浏览器要求用户手势触发，自动播放可能不生效"]],
    syntax: '<video src="clip.mp4" autoplay muted controls></video>',
    demo: '<p style="font-size:13px;color:#666"><code>autoplay</code> 常与 <code>muted</code> 一起写，否则可能被浏览器阻止。</p>'
  },
  {
    name: 'muted-attr', cat: 'media', title: '默认静音',
    desc: '初始状态为静音，是实现自动播放的前提条件之一。',
    keys: ['静音', '不发声', '无声播放'],
    vals: [["（只写属性名）","默认静音播放"], ["（用户仍可取消静音）","控件上保留音量按钮，除非再加 disablepictureinpicture 等限制"]],
    syntax: '<video src="clip.mp4" autoplay muted></video>',
    demo: '<p style="font-size:13px;color:#666">背景视频通常写 <code>autoplay muted loop</code> 三项组合。</p>'
  },
  {
    name: 'loop-attr', cat: 'media', title: '循环播放',
    desc: '播放结束后自动从头开始，常用于背景视频与音效。',
    keys: ['循环', '重复播放', '自动重播'],
    vals: [["（只写属性名）","播放结束后自动从头继续，无限循环"], ["（慎用）","循环媒体持续消耗流量与电量，建议保留暂停控件"]],
    syntax: '<audio src="bgm.mp3" loop></audio>',
    demo: '<p style="font-size:13px;color:#666">写上 <code>loop</code> 后音频结束会自动重新播放。</p>'
  },
  {
    name: 'height-attr', cat: 'media', title: '显示高度',
    desc: '以像素声明的高度，与 width 成对使用，提前占位可避免页面跳动。',
    keys: ['高度', '尺寸', '宽高比'],
    vals: [["100", "像素数值"], ["auto", "保持原始宽高比，常与固定 width 搭配"], ["（配合 CSS 更佳）", "需要响应式时用 max-width:100% 处理"]],
    syntax: '<img src="photo.jpg" width="120" height="80">',
    demo: '<svg width="90" height="30"><rect width="90" height="30" rx="6" fill="#FDEEE7" stroke="#E87A4E"/></svg><p style="font-size:12px;color:#888;margin-top:6px">该图形显式声明 width 与 height</p>'
  },
  {
    name: 'fill-attr', cat: 'media', title: '填充颜色',
    desc: 'SVG 图形的填充色，fill="none" 表示只保留描边不填充。',
    keys: ['填充', '填充色', '不填充', '实心'],
    vals: [["currentColor","跟随 CSS color 继承值——图标配色最省心的写法"], ["#e87a4e","十六进制颜色"], ["rgb(232 122 78 / 0.6)","函数写法，斜杠后接透明度"], ["none","不填充，只保留描边，画线框图标时必用"], ["url(#grad1)","引用同页 defs 里的渐变或图案"], ["（默认是 black）","不写 fill 时 SVG 图形默认填黑色，这是常见坑"]],
    syntax: '<circle cx="20" cy="20" r="14" fill="#E87A4E"/>',
    demo: '<svg viewBox="0 0 90 40" width="180" height="80"><circle cx="20" cy="20" r="14" fill="#E87A4E"/><circle cx="65" cy="20" r="14" fill="none" stroke="#E87A4E" stroke-width="2"/></svg><p style="font-size:12px;color:#888">左：fill 有值　右：fill="none"</p>'
  },
  {
    name: 'stroke-attr', cat: 'media', title: '描边样式',
    desc: 'SVG 描边相关属性：stroke 颜色、stroke-width 粗细、stroke-linecap 端点形状、stroke-linejoin 拐角形状（round 为圆角）。',
    keys: ['描边', '线条粗细', '端点', '拐角', 'stroke-width', 'stroke-linecap', 'stroke-linejoin'],
    vals: [["currentColor","与 fill 相同，跟随文本颜色，适合单色图标"], ["#333","十六进制颜色"], ["none","不描边"], ["（配合 stroke-width）","不写 stroke-width 时默认 1，缩放后线宽同比例变化"]],
    syntax: '<path d="M5 20 L35 5" stroke="#E87A4E" stroke-width="4" stroke-linecap="round"/>',
    demo: '<svg viewBox="0 0 140 40" width="280" height="80"><path d="M10 30 L40 10 L70 30" fill="none" stroke="#E87A4E" stroke-width="6"/><path d="M75 30 L105 10 L135 30" fill="none" stroke="#F2A65A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="font-size:12px;color:#888">左为默认尖角，右为 round 圆角</p>'
  },
  {
    name: 'd-attr', cat: 'media', title: '路径数据',
    desc: 'path 的核心属性，用命令字母加坐标描述图形：M 移动、L 直线、C 曲线、A 弧线、Z 闭合。',
    keys: ['路径命令', '画线', '曲线', '弧线', '路径描述'],
    vals: [["M6 6l12 12","M 移到起点，l 相对画线；关闭图标即两条对角线"], ["M10 10h4v4","h 水平线、v 垂直线，数字为长度"], ["M0 0L50 100","大写用绝对坐标，小写用相对坐标，可混用"], ["Z","闭合路径，多边形与实心图标必写"], ["C / Q / A","三次贝塞尔 / 二次贝塞尔 / 圆弧，做曲线时用"]],
    syntax: '<path d="M5 30 L20 5 L35 30 Z"/>',
    demo: '<svg viewBox="0 0 50 40" width="150" height="120"><path d="M5 35 L25 5 L45 35 Z" fill="#FDEEE7" stroke="#E87A4E" stroke-width="2"/></svg><p style="font-size:12px;color:#888">M 起点 → L 两点 → Z 闭合</p>'
  },
  {
    name: 'cx-attr', cat: 'media', title: '圆心坐标',
    desc: 'circle 的圆心位置：cx 为横坐标、cy 为纵坐标，单位为 SVG 用户坐标。',
    keys: ['圆心', 'cy', '中心位置'],
    vals: [["50","圆心的横坐标，单位由 viewBox 决定"], ["（配合 cy）","cx 管横向、cy 管纵向，两者一起确定圆心"]],
    syntax: '<circle cx="30" cy="20" r="12"/>',
    demo: '<svg viewBox="0 0 70 40" width="180" height="100"><circle cx="35" cy="20" r="15" fill="none" stroke="#E87A4E" stroke-width="2"/><circle cx="35" cy="20" r="2" fill="#E87A4E"/></svg><p style="font-size:12px;color:#888">小圆点即 cx / cy 的位置</p>'
  },
  {
    name: 'r-attr', cat: 'media', title: '圆的半径',
    desc: 'circle 的半径，决定圆形大小，必须为非负数。',
    keys: ['半径', '圆形大小'],
    vals: [["38","半径长度，必须为正数"], ["（不能为负）","负值或 0 会让图形不显示，且不报错"]],
    syntax: '<circle cx="20" cy="20" r="16"/>',
    demo: '<svg viewBox="0 0 80 40" width="200" height="100"><circle cx="18" cy="20" r="10" fill="#FDEEE7" stroke="#E87A4E"/><circle cx="58" cy="20" r="17" fill="#FDEEE7" stroke="#E87A4E"/></svg><p style="font-size:12px;color:#888">r 越大圆越大</p>'
  },
  {
    name: 'x-attr', cat: 'media', title: '图形位置',
    desc: 'rect、image 等图形元素的左上角坐标：x 为横向位置、y 为纵向位置。',
    keys: ['位置', '坐标', '左上角', 'y属性'],
    vals: [["10","图形左上角或文本起点的横坐标"], ["（与 y 成对）","rect/text 用 x、y 定位，circle 改用 cx、cy"]],
    syntax: '<rect x="10" y="6" width="40" height="20"/>',
    demo: '<svg viewBox="0 0 70 40" width="200" height="115"><rect x="10" y="6" width="50" height="26" fill="#FDEEE7" stroke="#E87A4E"/></svg><p style="font-size:12px;color:#888">x=10、y=6 即矩形左上角位置</p>'
  },
  {
    name: 'rx-attr', cat: 'media', title: '圆角半径',
    desc: 'rect 的圆角半径；rx 等于高度一半时得到半圆端头，配合等宽高可得圆形。',
    keys: ['圆角', '圆角矩形', '胶囊形'],
    vals: [["8","圆角半径，数值越大转角越圆"], ["50%","矩形上写 50% 可得到胶囊形或椭圆"], ["（未写 ry 时同步）","只写 rx 时 ry 自动取相同值"]],
    syntax: '<rect x="2" y="2" width="60" height="24" rx="12"/>',
    demo: '<svg viewBox="0 0 70 60" width="200" height="170"><rect x="2" y="2" width="66" height="22" fill="#FDEEE7" stroke="#E87A4E"/><rect x="2" y="32" width="66" height="22" rx="11" fill="#FDEEE7" stroke="#E87A4E"/></svg><p style="font-size:12px;color:#888">上下两块仅 rx 不同</p>'
  },
  {
    name: 'method-attr', cat: 'form', title: '提交方式',
    desc: '表单数据的发送方式：get 拼接在网址后，post 放在请求体中。',
    keys: ['GET', 'POST', '发送方式', '提交方法'],
    vals: [["get", "数据拼在网址问号后面，可见可收藏，长度受限，适合搜索表单"], ["post", "数据放在请求体里，不显示在网址上，适合口令与较长内容"], ["dialog", "仅在 form 内使用，配合 dialog 元素关闭对话框而不刷新页面"]],
    syntax: '<form action="/search" method="post">…</form>',
    demo: '<p style="font-size:13px;color:#666"><code>get</code> 的地址栏会带上参数，<code>post</code> 则不会，敏感信息应用 post。</p>'
  },
  {
    name: 'checked-attr', cat: 'form', title: '默认勾选',
    desc: 'checkbox 与 radio 的初始选中状态，写在哪个选项上，哪个就默认选中。',
    keys: ['默认选中', '勾选状态', '单选默认值'],
    vals: [["（只写属性名）","初始为选中状态，用户仍可取消"], ["（只在加载时有效）","之后要用 JavaScript 的 .checked 读写，改属性无效"]],
    syntax: '<input type="checkbox" checked> 同意协议',
    demo: '<label style="font-size:13px"><input type="checkbox" checked> 已勾选（写了 checked）</label><br><label style="font-size:13px"><input type="checkbox"> 未勾选</label>'
  },
  {
    name: 'disabled-attr', cat: 'form', title: '禁用控件',
    desc: '禁用后控件变灰且不可交互，提交表单时也不会携带其值。',
    keys: ['禁用', '不可用', '灰掉', '禁止操作'],
    vals: [["（只写属性名）","变灰且不可交互，其值也不会被提交"], ["（需另行显示）","要保留数据又能看，用 readonly 或 CSS 替代"]],
    syntax: '<button disabled>暂不可用</button>',
    demo: '<input disabled placeholder="被禁用的输入框" style="width:150px"><br><button disabled style="margin-top:8px">不可点击</button>'
  },
  {
    name: 'autocomplete-attr', cat: 'form', title: '自动补全',
    desc: '控制浏览器是否记录并提示历史输入，搜索框常用 autocomplete="off"。',
    keys: ['自动填充', '联想输入', '历史记录', '关闭补全'],
    vals: [["on / off","整体开启或关闭浏览器自动填充"], ["username / current-password","登录名 / 当前密码，浏览器会建议保存"], ["new-password","注册新密码，避免填入已保存的旧密码"], ["name / email / tel","姓名 / 邮箱 / 电话"], ["cc-number / postal-code","银行卡号 / 邮编，仅结算类表单使用"]],
    syntax: '<input name="city" autocomplete="off">',
    demo: '<input name="city" autocomplete="off" placeholder="已关闭自动补全" style="padding:6px 10px;border:1px solid #ddd;border-radius:8px;width:100%">'
  },
  {
    name: 'required-attr', cat: 'form', title: '必填校验',
    desc: '标记为必填项，内容为空时提交会被浏览器拦截并给出提示。',
    keys: ['必填', '不能为空', '表单校验'],
    vals: [["（只写属性名）","提交前浏览器自动校验非空，并显示提示"], ["（可被绕过）","form 上加 novalidate 或 type=button 会跳过校验，服务端仍需复查"]],
    syntax: '<input name="stu" required placeholder="必填">',
    demo: '<form onsubmit="return false" style="font-size:13px"><input required placeholder="此项必填" style="padding:6px 10px;border:1px solid #ddd;border-radius:8px"><button type="submit" style="margin-left:6px;padding:6px 12px;border:0;border-radius:8px;background:#121216;color:#fff">提交</button></form>'
  },
  {
    name: 'multiple-attr', cat: 'form', title: '允许多选',
    desc: 'select 上表示可多选（按住 Ctrl 点选），file 上表示可选择多个文件。',
    keys: ['多选', '多个文件', '批量选择'],
    vals: [["（只写属性名）","select 可按住 Ctrl/Cmd 多选；file 可选多个文件"], ["（后端接数组）","多选时同名参数会重复提交，需按数组接收"]],
    syntax: '<select multiple size="3">…</select>',
    demo: '<select multiple size="3" style="width:100%"><option>HTML</option><option>CSS</option><option>JavaScript</option></select><p style="font-size:12px;color:#888;margin-top:4px">按住 Ctrl 可多选</p>'
  },
  {
    name: 'selected-attr', cat: 'form', title: '默认选中项',
    desc: '下拉选项的初始选中项，页面打开时直接显示该 option。',
    keys: ['默认选项', '预选', '初始选中'],
    vals: [["（只写属性名）","该 option 为默认选中项"], ["（多个同时写时）","只有配合 multiple 才允许多个选中，否则以最后一个为准"]],
    syntax: '<select><option>甲</option><option selected>乙</option></select>',
    demo: '<select style="padding:6px 10px;border:1px solid #ddd;border-radius:8px"><option>请选择</option><option selected>Web 前端</option><option>数据结构</option></select>'
  },
  {
    name: 'label-attr', cat: 'form', title: '分组名称',
    desc: 'optgroup 的组标题，显示在下拉选项组的上方，用于归类选项。',
    keys: ['组标题', '分组标题', 'optgroup 名称'],
    vals: [["50%","进度条当前百分比，仅在 meter 的 min/max 区间有意义"], ["（自定义文本）","如 \"已用 3G\"，鼠标悬停或读屏时朗读"]],
    syntax: '<optgroup label="理科">…</optgroup>',
    demo: '<select style="padding:6px 10px;border:1px solid #ddd;border-radius:8px;width:100%"><optgroup label="必修"><option>高数</option></optgroup><optgroup label="选修"><option>Web 前端</option></optgroup></select>'
  },
  {
    name: 'rows-attr', cat: 'form', title: '可见行数',
    desc: 'textarea 的高度，以可见文本行数计。',
    keys: ['行数', '输入框高度', '多行高度'],
    vals: [["2","文本域显示 2 行高度，内容超出会滚动"], ["（建议 2 以上）","rows=1 时体验接近 input，不如直接用 input"]],
    syntax: '<textarea rows="4"></textarea>',
    demo: '<textarea rows="2" placeholder="rows=2" style="width:100%;padding:6px 10px;border:1px solid #ddd;border-radius:8px"></textarea>'
  },
  {
    name: 'cols-attr', cat: 'form', title: '可见列数',
    desc: 'textarea 的宽度，以字符宽度为单位；实际项目多用 CSS 控制。',
    keys: ['列数', '输入框宽度'],
    vals: [["30","以字符宽度为单位的显示宽度，约 30 个英文字符"], ["（用 CSS 更稳）","中文字符宽度不同，实际布局建议改用 CSS width"]],
    syntax: '<textarea rows="2" cols="30"></textarea>',
    demo: '<textarea rows="2" cols="20" style="padding:6px 10px;border:1px solid #ddd;border-radius:8px"></textarea>'
  },
  {
    name: 'for-attr', cat: 'form', title: '关联控件',
    desc: 'label 指向目标控件的 id，点击文字即可聚焦对应输入框。',
    keys: ['标签关联', '点击聚焦', '表单无障碍', 'for属性'],
    vals: [["username","值等于目标控件的 id，点击标签即可聚焦该控件"], ["（一个 for 指向一个 id）","需要关联整组单选钮时改用 fieldset 加 legend"]],
    syntax: '<label for="mail">邮箱</label><input id="mail">',
    demo: '<label for="mail-demo" style="font-size:13px">邮箱地址（点击文字试试）</label><br><input id="mail-demo" placeholder="name@example.com" style="margin-top:4px;padding:6px 10px;border:1px solid #ddd;border-radius:8px;width:100%">'
  },
  {
    name: 'id-attr', cat: 'layout', title: '唯一标识',
    desc: '在页面内不能重复。CSS 用 #id 选择，JS 用 getElementById 获取，也可作为页内锚点目标。',
    keys: ['唯一标识', 'id选择器', 'getElementById', '锚点目标'],
    vals: [["header", "同一页面内必须唯一，重复会让脚本与锚点行为异常"], ["#main", "CSS 与网址锚点里以 # 开头引用"], ["（避免无意义命名）", "div1、box2 之类的 id 后期难以维护，优先用 class"]],
    syntax: '<section id="intro">…</section>',
    demo: '<p style="font-size:13px;color:#666">页内定位与脚本查找元素都依赖 id，注意同一页面不可重名。</p>'
  },
  {
    name: 'style-attr', cat: 'layout', title: '行内样式',
    desc: '直接写在标签上的 CSS 声明，优先级高但不易维护，仅建议临时调试使用。',
    keys: ['行内样式', '内联样式', 'CSS 直写'],
    vals: [["color:#e87a4e","CSS 声明序列，分号分隔多条"], ["（优先级高于样式表）","内联样式权重大于同名选择器，但低于 !important"], ["（尽量少用）","无法复用、难以统一改版，示例演示外建议写进 CSS"]],
    syntax: '<p style="color:#E87A4E">橙色文字</p>',
    demo: '<p style="color:#E87A4E;font-size:13px">这段文字的颜色写在 style 属性里</p>'
  },
  {
    name: 'title-attr', cat: 'layout', title: '悬停提示',
    desc: '鼠标悬停时显示的提示文字，常用于补充说明图标或链接。',
    keys: ['提示文字', 'tooltip', '悬停说明'],
    vals: [["查看更多说明","鼠标悬停数秒后显示的文字提示"], ["（空字符串）","可用来抑制浏览器自动生成的提示"], ["（不适合承载关键信息）","触屏与读屏用户难以获取，仅作补充"]],
    syntax: '<a href="#" title="打开课程讲解页">说明</a>',
    demo: '<span title="把鼠标停在上面看提示" style="border-bottom:1px dashed #E87A4E;cursor:help">悬停此处查看 title</span>'
  },
  {
    name: 'data-attr', cat: 'layout', title: '自定义数据',
    desc: '以 data- 开头的自定义属性，用于在元素上存储数据，由 JavaScript 通过 dataset 读取。',
    keys: ['data-*', '自定义数据', 'dataset', '挂数据'],
    vals: [["data-user-id","属性名必须 data- 开头，可再加分隔的小写单词"], ["dataset.userId","data-user-id 在 JS 中自动转为驼峰读取"], ["（值只能是字符串）","复杂数据先 JSON.stringify 再存入，取用时解析"]],
    syntax: '<li data-score="95">数学</li>',
    demo: '<p style="font-size:13px;color:#666">例如 <code>&lt;li data-score="95"&gt;</code>，JS 里用 <code>el.dataset.score</code> 取值。</p>'
  },
  {
    name: 'role-attr', cat: 'layout', title: '无障碍角色',
    desc: '声明元素的语义角色，如 role="dialog" 表示弹窗，供屏幕阅读器正确解读。',
    keys: ['无障碍', 'ARIA', '语义角色'],
    vals: [["button / link / tab","声明控件语义，供读屏软件正确播报"], ["dialog / alert / status","对话框 / 紧急消息 / 状态提示区域"], ["presentation / none","纯装饰元素，让辅助技术忽略"], ["（原生语义优先）","能用 button 就不要写 div 加 role=button"]],
    syntax: '<div role="alert">提交成功</div>',
    demo: '<div role="note" style="border-left:3px solid #E87A4E;background:#FDEEE7;padding:8px 12px;font-size:13px;border-radius:0 8px 8px 0">这个区块用 role 声明了自身用途</div>'
  },
  {
    name: 'event-attr', cat: 'interact', title: '事件属性',
    desc: '以 on 开头的事件属性将 JavaScript 绑定到交互行为：onclick 点击、oninput 输入、onchange 值改变、onkeydown 按键。',
    keys: ['事件', 'oninput', 'onchange', 'onkeydown', '交互', '监听'],
    vals: [["onclick / oninput / onchange", "点击 / 输入时 / 值改变后"], ["onsubmit / onreset", "表单提交 / 重置时"], ["onfocus / onblur", "获得焦点 / 失去焦点时"], ["onload / onerror", "资源加载成功 / 失败时"], ["addEventListener 更好", "事件属性只能挂一个处理函数，且难以移除，正式项目建议用 addEventListener"]],
    syntax: '<input oninput="show(this.value)">',
    demo: '<input placeholder="输入时触发 oninput" oninput="document.getElementById(\'ev-out\').textContent=this.value" style="padding:6px 10px;border:1px solid #ddd;border-radius:8px;width:100%"><p id="ev-out" style="font-size:12px;color:#888;margin-top:6px">当前内容为空</p>'
  },
  {
    name: 'border-attr', cat: 'table', title: '表格边框',
    desc: '表格边框的像素粗细，border="1" 便于快速查看结构，正式样式应改用 CSS。',
    keys: ['边框', '表格边框', '显示网格'],
    vals: [["1","显示 1 像素实线边框"], ["0","不画边框，最常用"], ["（已由 CSS 接管）","该属性在 HTML5 中已废弃，正式项目用 CSS border"]],
    syntax: '<table border="1">…</table>',
    demo: '<table border="1" style="border-collapse:collapse;width:100%;font-size:12px"><tr><td style="padding:6px">border=1</td><td style="padding:6px">单元格</td></tr></table>'
  },
  {
    name: 'open-attr', cat: 'interact', title: '默认展开',
    desc: 'details 写上 open 即默认展开；dialog 带该属性则直接可见，也可用 showModal() 控制。',
    keys: ['默认展开', '展开状态', '弹窗显示'],
    vals: [["（只写属性名）","折叠块默认展开"], ["（JS 可切换）","details.open = true/false 控制，也可监听 toggle 事件"]],
    syntax: '<details open><summary>默认展开</summary>内容…</details>',
    demo: '<details open><summary style="cursor:pointer;font-size:13px">这一组默认是展开的</summary><p style="font-size:13px;color:#666;margin:6px 0 0">去掉 open 属性后，内容会先折叠起来。</p></details>'
  },
  {
    name: 'shape-attr', cat: 'media', title: '热区形状',
    desc: 'area 的可点击形状：rect 矩形、circle 圆形、poly 多边形。',
    keys: ['热区形状', '图像映射', '矩形热区', '多边形热区'],
    vals: [["rect","矩形热区，coords 给左上角与右下角两组坐标"], ["circle","圆形热区，coords 给圆心坐标加半径"], ["poly","多边形，coords 依次列出各顶点坐标"], ["default","整张图片为热区，兜底使用"]],
    syntax: '<area shape="rect" coords="0,0,80,40" href="#a">',
    demo: '<p style="font-size:13px;color:#666">shape 决定 coords 的书写格式，两者必须配套使用。</p>'
  },
  {
    name: 'coords-attr', cat: 'media', title: '热区坐标',
    desc: 'area 热区的位置数据，格式随 shape 变化：rect 写 x1,y1,x2,y2，circle 写 x,y,r。',
    keys: ['热区坐标', '坐标格式', '区域位置'],
    vals: [["47,47,94,94","配合 shape=rect：x1,y1,x2,y2"], ["50,50,40","配合 shape=circle：cx,cy,r"], ["（用逗号分隔）","坐标以图片实际像素为基准，图片被缩放后需按比例换算"]],
    syntax: '<area shape="circle" coords="50,50,30" href="#b">',
    demo: '<p style="font-size:13px;color:#666">坐标单位为图片像素，需与 img 的实际显示尺寸一致。</p>'
  },
  {
    name: 'content-attr', cat: 'doc', title: '元信息内容',
    desc: '与 meta 的 name 成对出现，填写具体内容，如 description 的页面摘要、viewport 的缩放设置。',
    keys: ['元信息', '摘要内容', 'viewport', 'description'],
    vals: [["width=device-width, initial-scale=1.0","响应式必写的 viewport 配置"], ["text/html; charset=UTF-8","声明文档类型与编码"], ["noindex","robots 取值，禁止搜索引擎收录"], ["0;url=page.html","http-equiv=refresh 时：0 秒后跳转"]],
    syntax: '<meta name="description" content="页面摘要">',
    demo: '<p style="font-size:13px;color:#666">本页 head 中写有 <code>name="viewport"</code> 与对应的 content 值。</p>'
  },
  {
    name: 'crossorigin-attr', cat: 'doc', title: '跨域许可',
    desc: '允许跨域加载资源（外部字体、脚本、图片），缺失时浏览器会拒绝读取。',
    keys: ['跨域', 'CORS', '外部字体', '资源共享'],
    vals: [["anonymous","跨域请求但不带凭据，配合 SRI 校验使用"], ["use-credentials","跨域时携带 Cookie 等凭据"], ["（省略）","同源资源无需设置"]],
    syntax: '<link crossorigin href="https://cdn.example.com/f.woff2">',
    demo: '<p style="font-size:13px;color:#666">引用第三方字体或需要读取像素的 canvas 图片时，必须声明该属性。</p>'
  },
  {
    name: 'defer-attr', cat: 'doc', title: '延迟执行',
    desc: '脚本等 HTML 解析完成后再执行，因此可以安全地写在 head 中；async 则下载完就执行。',
    keys: ['延迟加载', '脚本顺序', 'async', '性能优化'],
    vals: [["（只写属性名）","HTML 解析完毕后再执行，并保持多个脚本的先后顺序"], ["（与 async 的区别）","async 下载完立即执行且不保证顺序；两者同时写时按 defer 处理"], ["（仅外部脚本有效）","写在内联 script 上没有作用"]],
    syntax: '<script src="main.js" defer></script>',
    demo: '<p style="font-size:13px;color:#666">多个 defer 脚本按出现顺序执行，async 不保证顺序。</p>'
  },
  {
    name: 'xmlns-attr', cat: 'doc', title: 'SVG 命名空间',
    desc: '声明 SVG 的命名空间地址，独立保存为 .svg 文件时必需，写在 HTML 里可省略。',
    keys: ['命名空间', 'SVG 声明', 'xml 命名空间'],
    vals: [["http://www.w3.org/2000/svg", "SVG 的命名空间标识，写死不可改；内联在 HTML 里时可省略"], ["http://www.w3.org/1999/xhtml", "XHTML 文档使用的命名空间，纯 HTML5 页面不需要"]],
    syntax: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">…</svg>',
    demo: '<p style="font-size:13px;color:#666">站内图标均为内联 SVG，因此源码中省略了该属性。</p>'
  }
];

/* 暴露给其他页面使用 */
window.TAGBOOK_DATA = { categories: CATEGORIES, tags: TAGS };
