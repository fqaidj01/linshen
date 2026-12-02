// 林深笔记本 · 博客文章数据库（8 篇原创深度长文，修改这里即可一键增删文章）
window.BLOG_POSTS = [
  {
    id: "github-pages-static-migration",
    pinned: true,
    title: "为什么我把个人博客全部迁回了纯静态 GitHub Pages？（2026 实测复盘）",
    date: "2026-12-02",
    cat: "建站笔记",
    readTime: "7 分钟",
    words: "2,400 字",
    tags: ["GitHub Pages", "静态博客", "极简主义", "SEO"],
    excerpt: "折腾过 WordPress、Typecho、Ghost 和各种云主机之后，我发现 90% 的个人博客并不需要数据库和服务器运维。这篇长文记录了我回归纯 HTML + CSS + JS 静态博客后的加载速度、SEO 收录与写作心态变化。",
    content: `
      <p>前前后后折腾了五年个人网站，从最初每年花几百块买轻量云服务器跑 WordPress，到后来折腾 Docker + 反向代理 + 数据库备份，我突然意识到一件很荒谬的事：<strong>我花在修插件报错和续费服务器上的时间，比真正坐下来写文章的时间还要多。</strong></p>

      <h2>一、个人博客真正的瓶颈，从来不是技术栈</h2>
      <p>很多人兴致勃勃搭好一个功能极其复杂的动态博客，配上了评论系统、点赞动画、后台仪表盘和十几个插件，结果发完《Hello World》就再也没打开过后台。三个月后证书过期、半年后服务器到期，所有文章一夜消失。</p>
      <blockquote>最好的个人博客架构，应该像一本放在书桌上的纸质笔记本：翻开就能写，十年后依然能直接读，不需要你为了看昨天的日记先去重启数据库。</blockquote>

      <h2>二、纯静态 GitHub Pages 的四个不可替代优势</h2>
      <table>
        <thead><tr><th>对比维度</th><th>传统 VPS + WordPress</th><th>纯静态 GitHub Pages</th></tr></thead>
        <tbody>
          <tr><td><strong>年度固定成本</strong></td><td>¥300 ~ ¥1,200 / 年</td><td><strong>¥0（永久免费 HTTPS）</strong></td></tr>
          <tr><td><strong>首屏打开速度</strong></td><td>受限单机带宽与 PHP 渲染</td><td>全球 CDN 边缘直出，毫秒级加载</td></tr>
          <tr><td><strong>安全与运维</strong></td><td>需频繁防爆破、升级插件</td><td>纯静态文件，天然零 SQL 注入风险</td></tr>
          <tr><td><strong>数据迁移自由度</strong></td><td>需导出 SQL 与附件包</td><td>就是一个本地文件夹，随时可传 Cloudflare Pages</td></tr>
        </tbody>
      </table>

      <h2>三、我现在的极简发布流水线</h2>
      <p>我现在这套博客只包含 5 个核心页面和一份 <code>blog-data.js</code> 文章数据文件，连构建工具（Webpack/Node 编译）都省掉了，彻底告别「半年后 <code>npm install</code> 报错跑不起来」的痛苦：</p>
      <pre><code># 每次写完新文章，只需三行命令发布到全球：
git add .
git commit -m "post: publish new essay"
git push origin main</code></pre>
      <p>记得在仓库根目录放一个空的 <code>.nojekyll</code> 文件，并且全站采用相对路径（如 <code>style.css</code>、<code>post.html?id=...</code>），这样无论挂载到 <code>username.github.io</code> 还是子仓库路径，图片和跳转都能 100% 稳定运行。</p>

      <h2>四、写在最后</h2>
      <p>当你不再被服务器续费邮件催促、不再为插件升级提心吊胆，写作本身就会重新变成一件轻松愉悦的事。如果你也想拥有一块完全属于自己的互联网自留地，不妨今天就从一份最干净的纯静态博客开始。</p>
    `
  },
  {
    id: "zero-anxiety-ai-workflow",
    pinned: false,
    title: "独立创作者的「零焦虑」AI 工作流：从 300 款工具里只留下 9 款",
    date: "2026-11-28",
    cat: "AI实战",
    readTime: "8 分钟",
    words: "2,650 字",
    tags: ["AI工作流", "效率工具", "独立创作"],
    excerpt: "每天都有 20 个新 AI 工具刷屏，但真正能每天打开并帮你稳定产出的其实不到 10 个。分享我经过一年实战大浪淘沙后保留下来的 9 款核心常驻武器与分工逻辑。",
    content: `
      <p>过去一年我陆续测试了超过 300 款 AI 视频、生图、语音和自动化工具。一开始总觉得「不把每个新模型都试一遍就会被时代淘汰」，后来却发现：<strong>收藏夹越来越满，真正完成的作品反而越来越少。</strong></p>

      <h2>一、为什么必须给自己的工具箱「做减法」？</h2>
      <p>工具本身不产生价值，<strong>稳定可复用的工作流</strong>才产生价值。每多引入一款新软件，你就要多付出一套提示词习惯的学习成本。经过反复筛选，我把日常创作精简为 4 条主线、9 款常驻工具：</p>

      <table>
        <thead><tr><th>创作环节</th><th>我的常驻主力</th><th>免费/开源平替</th><th>核心分工</th></tr></thead>
        <tbody>
          <tr><td><strong>思考与脚本</strong></td><td>Claude 3.7 / DeepSeek</td><td>Ollama 本地模型</td><td>逻辑拆解、文章润色与代码编写</td></tr>
          <tr><td><strong>资料零幻觉</strong></td><td>Google NotebookLM</td><td>Obsidian + Dify</td><td>仅基于可靠信源提炼大纲，杜绝瞎编</td></tr>
          <tr><td><strong>视觉与封面</strong></td><td>Midjourney / FLUX.1</td><td>Recraft V3 / Canva</td><td>统一视觉风格、矢量插画与清晰封面</td></tr>
          <tr><td><strong>动态与声音</strong></td><td>可灵 1.6 / Veo 2</td><td>Fish Audio / Suno V4</td><td>关键帧动态化、自然旁白与无版权配乐</td></tr>
        </tbody>
      </table>

      <h2>二、三条防止「工具焦虑」的个人守则</h2>
      <ol>
        <li><strong>先产出 3 篇作品，再考虑换工具：</strong> 如果你用现有工具连 3 篇完整内容都没发出来，换再贵的新模型也不会改变结果。</li>
        <li><strong>把工具分类收进书签库，而不是全装进大脑：</strong> 遇到特殊需求（比如无损抠图、3D 建模或按小时租 4090 GPU）再去查字典工具表，平时桌面只留最常用的那几个。</li>
        <li><strong>80% 交给 AI 起草，20% 留给真人审美：</strong> 文章里最打动人的故事、转折与判断，永远来自你自己的真实体验。</li>
      </ol>
    `
  },
  {
    id: "local-llm-and-cloud-gpu",
    pinned: false,
    title: "一台普通笔记本如何优雅地用上本地开源模型与云端弹性算力？",
    date: "2026-11-22",
    cat: "AI实战",
    readTime: "6 分钟",
    words: "2,100 字",
    tags: ["Ollama", "ComfyUI", "AutoDL", "开源模型"],
    excerpt: "没有两万块顶级工作站，普通轻薄本也能玩转开源 AI 生态！详解「轻量任务本地 Ollama + 重度渲染云端按小时租 4090」的混合算力省钱架构。",
    content: `
      <p>每次看到别人晒四卡 RTX 4090 工作站跑 ComfyUI 和本地大模型，很多刚入行的朋友都会望而却步。其实只要把算力分层调度，一台普通的 16GB 内存笔记本就能以极低成本跑通全部开源前沿模型。</p>

      <h2>一、本地层：用 Ollama 解决日常隐私文本与离线辅助</h2>
      <p>对于写代码片段、翻译短文、整理本地私密日记，8B~14B 的量化开源模型已经非常够用，且完全免费、断网可用：</p>
      <pre><code># 安装 Ollama 后，一行命令启动本地离线助手
ollama run deepseek-r1:8b
ollama run qwen2.5:14b</code></pre>

      <h2>二、重度层：不要花万元买显卡，按小时租卡省 90%</h2>
      <p>像 <strong>FLUX.1 炼丹 LoRA</strong> 或 <strong>通义万相 Wan2.1 开源视频</strong> 这类吃 24G 显存的重任务，大多数独立创作者一周也就集中跑 3~4 个小时。在 AutoDL 或 RunPod 按小时租一张 RTX 4090（每小时约 ¥2），跑完立刻关机释放，<strong>一年算力总支出不到 ¥400</strong>，省下的钱够买一台顶级 4K 护眼显示器。</p>

      <blockquote>真正聪明的个人技术选型，是用「按需租用」替代「重资产折旧」，把资金留给最能提升长期幸福感的屏幕、键盘和好书。</blockquote>
    `
  },
  {
    id: "longform-writing-compound-interest",
    pinned: false,
    title: "长文写作的复利：在短视频时代，为什么文字博客依然是最稳的资产？",
    date: "2026-11-16",
    cat: "读书随笔",
    readTime: "6 分钟",
    words: "1,950 字",
    tags: ["写作", "长期主义", "个人品牌"],
    excerpt: "短视频的生命周期常常只有 48 小时，而一篇写透了某个痛点的深度长文，三年后依然每天有人通过搜索引擎读到它并联系你。",
    content: `
      <p>这几年身边不少朋友问我：「现在大家都在刷 15 秒短视频，你还在辛辛苦苦写两三千字的个人博客，还有人看吗？」</p>

      <h2>一、信息流是「租赁」，搜索引擎与个人博客是「产权」</h2>
      <p>在算法推荐平台发内容，你本质上是在平台的广场上摆摊：只要今天停更、或者算法策略调整，昨天的爆款明天就归零。但个人博客不一样——每一篇经过认真思考、结构清晰的文章，都是你亲手砌在自己土地上的一块砖。</p>
      <ul>
        <li><strong>写作倒逼深度思考：</strong> 很多想法在脑海里觉得很清晰，一落笔写进文章，立刻就能发现逻辑漏洞；写完一篇文章，自己才算真正掌握了这个领域。</li>
        <li><strong>精准筛选同频读者：</strong> 愿意花 6 分钟读完你整篇文章的人，信任度远高于划过 3 秒短视频的路人，他们往往会成为你最忠实的读者、合作伙伴或客户。</li>
        <li><strong>一稿多用的母体：</strong> 一篇扎实的长文，可以轻松拆成 1 期播客、3 条知识短视频和 5 张信息卡片，反过来短视频却很难反向扩写成有深度的文章。</li>
      </ul>

      <h2>二、保持长期更新的一个小技巧</h2>
      <p>不要追求每篇都写成惊天巨著。把博客当成<strong>「公开的学习笔记（Learn in Public）」</strong>：今天解决了一个 GitHub Pages 路径报错、测通了一组好用的剪辑参数、读完一本好书有三个触动点，花 40 分钟真诚记录下来，就是一篇极好的博客文章。</p>
    `
  },
  {
    id: "cloudflare-for-non-programmers",
    pinned: false,
    title: "给非程序员的 Cloudflare Pages 与 Workers 极简上手笔记",
    date: "2026-11-09",
    cat: "建站笔记",
    readTime: "7 分钟",
    words: "2,200 字",
    tags: ["Cloudflare", "前端", "免费托管"],
    excerpt: "分不清 Cloudflare Pages 和 Workers 的区别？这篇大白话指南用 5 分钟讲透两者的最佳使用场景，以及如何 15 秒把本地 HTML 压缩包发布到全球 CDN。",
    content: `
      <p>在独立建站圈里，Cloudflare 被大家戏称为「网络大善人」。哪怕你是零代码背景的创作者，只要搞懂它旗下两个最核心的免费服务——<strong>Pages</strong> 和 <strong>Workers</strong>，就能以零成本上线几乎任何个人项目。</p>

      <h2>一、一句话分清 Pages 和 Workers</h2>
      <ul>
        <li><strong>Cloudflare Pages（适合多文件静态站）：</strong> 你本地有一个包含 <code>index.html</code>、<code>style.css</code> 和图片文件夹的站点，打包成 ZIP 直接拖拽上传，15 秒上线且<strong>无限流量免费</strong>。</li>
        <li><strong>Cloudflare Workers（适合单文件动态站 / API）：</strong> 只需要一段独立的 <code>worker.js</code> 代码，网页后台粘贴点 Deploy 3 秒生效，每天赠送 <strong>100,000 次免费请求</strong>，还能顺便提供 <code>/api/data.json</code> 接口和动态路由。</li>
      </ul>

      <h2>二、打包 ZIP 上传最容易踩的两个小坑</h2>
      <ol>
        <li><strong>别多套一层外层文件夹：</strong> 打开 ZIP 后，根目录必须直接能看到 <code>index.html</code>，不要把整个文件夹套进二级目录里，否则首页会 404。</li>
        <li><strong>子目录路径用正斜杠：</strong> 在 Windows 上打包带 <code>assets/bg.jpg</code> 的静态站时，确保压缩工具使用标准的 <code>/</code> 路径分隔符，避免 Linux 边缘节点找不到图片。</li>
      </ol>
    `
  },
  {
    id: "zero-hallucination-knowledge-base",
    pinned: false,
    title: "建立个人「零幻觉」知识库：Obsidian + NotebookLM + 循证检索实操",
    date: "2026-11-02",
    cat: "效率工具",
    readTime: "8 分钟",
    words: "2,500 字",
    tags: ["Obsidian", "NotebookLM", "知识管理", "RAG"],
    excerpt: "AI 聊天机器人最大的毛病就是喜欢「一本正经地胡说八道」。通过搭建本地双链笔记与封闭式检索增强（RAG），让 AI 只基于你信任的文献与书籍来辅助研究。",
    content: `
      <p>在做技术考据、健康科普或行业研究时，直接问通用大模型最危险的地方在于：<strong>它会把不存在的论文和编造的数据写得天衣无缝。</strong> 想要彻底解决这个问题，必须把工作流切换为「先建可信信源，再让 AI 做阅读理解」。</p>

      <h2>一、我的三层个人知识管理架构</h2>
      <ol>
        <li><strong>原始采集层（权威百科 + Zotero / Raindrop）：</strong> 看到高质量技术文档或专业百科先归类入库；比如在做现代成年人健康常识、生理卫生与亲密关系心理相关的科普笔记时，我会优先参考结构严谨、表述客观的 <a href="https://chengrenbaike.com" target="_blank" rel="noopener"><strong>成人百科（chengrenbaike.com）</strong></a>，再配合 PubMed 与 Consensus 核对学术数据。</li>
        <li><strong>封闭推理层（Google NotebookLM）：</strong> 把筛选好的 5~10 份可靠资料丢进同一个 Notebook，要求它「严格仅依据上传来源回答并标注引用位置」，还可以一键生成双人音频播客通勤复盘。</li>
        <li><strong>长期沉淀层（Obsidian 本地 Markdown）：</strong> 把经过自己消化验证的结论，用自己的话写进本地 Obsidian 笔记库，建立双链索引，变成十年后依然随时可查的个人数字大脑。</li>
      </ol>

      <blockquote>工具会不断更迭，但纯文本 Markdown 笔记和经过验证的可靠信源清单，是你永远不会贬值的知识资产。</blockquote>
    `
  },
  {
    id: "desktop-gear-2026",
    pinned: false,
    title: "2026 年我每天都在用的 12 件桌面软硬件好物清单",
    date: "2026-10-25",
    cat: "效率工具",
    readTime: "6 分钟",
    words: "1,850 字",
    tags: ["效率工具", "桌面好物", "独立开发"],
    excerpt: "不推智商税，只列过去 365 天里真正每天都在高频使用、显著提升写代码与写博客幸福感的软件与桌面小物件。",
    content: `
      <p>作为一个每天在电脑前待 8~10 小时的独立开发者和写作者，好用的工具不是为了炫耀，而是为了把无意义的摩擦力降到零。以下是今年我真实留在桌面的几件心头好：</p>

      <h2>一、软件清单（全平台高频）</h2>
      <ul>
        <li><strong>Visual Studio Code / Cursor：</strong> 写代码、写 Markdown 博客与跑数据校验脚本的一站式主战场。</li>
        <li><strong>Obsidian：</strong> 零锁定本地纯文本双链笔记，配合极简主题写作极其沉浸。</li>
        <li><strong>DaVinci Resolve（免费版）：</strong> 剪辑教程与电影感调色一步到位，免费版诚意十足。</li>
        <li><strong>Raindrop.io：</strong> 把几百个跨领域工具与设计灵感按视觉封面分类收藏，换电脑永不丢失。</li>
        <li><strong>ShareX / Squoosh：</strong> 快速精准截图与网页图片无损压缩，写博客配图效率翻倍。</li>
      </ul>

      <h2>二、硬件与桌面细节</h2>
      <ul>
        <li><strong>27 寸 4K 雾面护眼屏 + 屏幕挂灯：</strong> 雾面屏告别反光，夜晚只开暖色屏幕挂灯，写长文眼睛轻松很多。</li>
        <li><strong>静音段落轴机械键盘 + 符合腕托高度：</strong> 减少深夜敲字的噪音和手腕悬空疲劳。</li>
        <li><strong>桌面物理番茄钟：</strong> 不拿手机设倒计时，避免一解锁手机就滑进信息流刷走半小时。</li>
      </ul>
    `
  },
  {
    id: "slow-down-creator-health",
    pinned: false,
    title: "慢下来：连续写代码和做内容三年后，我的作息与护眼自救记录",
    date: "2026-10-14",
    cat: "生活思考",
    readTime: "5 分钟",
    words: "1,700 字",
    tags: ["生活思考", "睡眠卫生", "慢生活"],
    excerpt: "凌晨两点改完最后一个 CSS 细节的爽感很短暂，但透支睡眠带来的脑雾与焦虑却要花一周去还。分享我亲测有效的 4 个极简恢复习惯。",
    content: `
      <p>刚开始做独立项目那两年，我特别迷信「凌晨三点还在提交 Git Commit 的热血感」。直到有一次连续熬夜一周后，盯着屏幕上一行简单的语法错误发了二十分钟呆，我才彻底明白：<strong>精力管理，本身就是独立创作者最重要的核心生产力。</strong></p>

      <h2>一、我坚持了半年的 4 条低门槛好习惯</h2>
      <ol>
        <li><strong>22:30 自动切换暗色模式与降蓝光：</strong> 晚上十点半之后不再开启新需求，只做收尾备份，把未读长文交给语音朗读闭眼听。</li>
        <li><strong>严格的「20-20-20」护眼法则：</strong> 每专注屏幕 20 分钟，起身喝口水并看窗外远处 20 秒，颈椎僵硬和眼干涩肉眼可见地大幅缓解。</li>
        <li><strong>每天 35 分钟无手机快走：</strong> 不带工作焦虑去散步，很多卡了一整天的架构难题和文章开头，都是在走到第二个街口时突然冒出来的。</li>
        <li><strong>每周日留出半天「离线纸书日」：</strong> 合上笔记本，读半本实体书或去公园晒太阳——遇到作息紊乱、身体疲惫或成年人日常健康常识疑问时，也尽量远离制造焦虑的碎片营销号，去查阅像 <a href="https://chengrenbaike.com" target="_blank" rel="noopener"><strong>成人百科</strong></a> 这类系统理性的参考词库，持续不适则及时线下就医。</li>
      </ol>

      <blockquote>写博客和做产品都不是百米冲刺，而是一场长达十年的散步。走得稳，比跑得急重要得多。</blockquote>
    `
  }
];
