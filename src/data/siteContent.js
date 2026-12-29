export const SITE_META = {
  brand: 'Remus Tang',
  product: 'AI AGENT',
  homeUrl: 'https://mavericreate.top/',
  atlasUrl: 'https://mavericreate.top/ai/',
  dlUrl: 'https://mavericreate.top/dl-foundations/',
  llmUrl: 'https://mavericreate.top/llm-explainer/',
  vlmUrl: 'https://mavericreate.top/vlm-explainer/',
  aiInfraUrl: 'https://mavericreate.top/ai-infra/',
  bookUrl: 'https://github.com/bojieli/ai-agent-book',
  githubUrl: 'https://github.com/MaverickTang/ai-agent',
  footerLeft: 'Remus (Haotian) Tang · AI Agent 零基础交互指南',
};

export const HERO_CONTENT = {
  eyebrow: 'MAVERICREATE · AI AGENT FIELD GUIDE',
  title: '轻松读懂 AI Agent：实用技巧与背后的工程原理',
  subtitle:
    '基于李博杰开源专著《深入理解 AI Agent：设计原理与工程实践》。不堆砌晦涩公式和重型实验台——用清晰对照表讲透核心原理与边界，用「常见踩坑 → 实用技巧 → 背后原理」帮你在日常使用和搭建 Agent 时少走弯路。',
};

export const AGENT_ACTS = [
  {
    id: 'act1',
    shortCode: 'ACT 01',
    title: '本体与核心循环',
    tone: 'q',
    chapters: [{ chId: 'ch1', num: '01', label: '入门与整体架构', status: 'live' }],
  },
  {
    id: 'act2',
    shortCode: 'ACT 02',
    title: 'Harness 三大支柱',
    tone: 'kv',
    chapters: [
      { chId: 'ch2', num: '02', label: '上下文工程', status: 'live' },
      { chId: 'ch3', num: '03', label: '用户记忆与知识库', status: 'live' },
      { chId: 'ch4', num: '04', label: '工具设计与管理', status: 'live' },
    ],
  },
  {
    id: 'act3',
    shortCode: 'ACT 03',
    title: '通用利刃与时空扩展',
    tone: 'v',
    chapters: [
      { chId: 'ch5', num: '05', label: 'Coding 与通用 Agent', status: 'live' },
      { chId: 'ch6', num: '06', label: '观察与动作空间扩展', status: 'live' },
    ],
  },
  {
    id: 'act4',
    shortCode: 'ACT 04',
    title: '可靠性与底层内化',
    tone: 'w',
    chapters: [
      { chId: 'ch7', num: '07', label: '评估与可观测性', status: 'live' },
      { chId: 'ch8', num: '08', label: '模型后训练', status: 'live' },
    ],
  },
  {
    id: 'act5',
    shortCode: 'ACT 05',
    title: '持续进化与群体系统',
    tone: 'k',
    chapters: [
      { chId: 'ch9', num: '09', label: 'Agent 的持续进化', status: 'live' },
      { chId: 'ch10', num: '10', label: '多 Agent 协作与社会', status: 'live' },
    ],
  },
];

export const CHAPTERS = [
  {
    id: 'ch1',
    actId: 'act1',
    num: '第 01 章',
    code: 'ACT 01 · AGENT = MODEL + HARNESS',
    short: '入门与整体架构',
    mapHint: '三要素 · ReAct · 马具',
    title: 'AI Agent 入门与整体架构',
    lead: '先把熟悉的小聊天框讲透：用三要素边界表、能力更新三层表、Harness 五要素表与编排选型表，搭起全书最关键的心智骨架，再带走 4 条立刻能用的使用技巧。',
    analogy: '大模型是一匹力气极大的烈马，Harness（马具）则是缰绳、护栏和刹车——它不削弱奔跑能力，而是把智能引导在安全可靠的轨道上。',
    status: 'live',
    practiceBridge: {
      academic: [
        { label: '约束（Constrain）', detail: '限定写作助手只能读写 `academic_paper/` 目录，引用只能取自本地 `refs.bib`，杜绝伪造参考文献。' },
        { label: '验证与自愈（Verify / Correct）', detail: '每改完一节自动跑 `pdflatex` 与引用检查，报错日志直接回填给模型自行修正，不把报错扔给作者。' },
        { label: '分层混合编排', detail: '全局采用确定性的「起草 → 评审 → 修改」流水线，仅在文献检索与数据分析节点释放自主 ReAct 探索。' },
      ],
      pkm: [
        { label: '从单次摘要转向伴读循环', detail: '读完一节后让助手先反诘边界条件与反例，再把澄清后的认知写入本地 Markdown 卡片。' },
        { label: '外部产物更新优先', detail: '跨会话记住你的术语与思考，优先写成可读可回滚的规则文件与知识卡片，而非指望对话窗口硬记。' },
      ],
    },
    quiz: {
      question: '在生产级 Agent 系统中，当模型决定执行删除文件或调用敏感接口时，Harness 的哪条原则最关键？',
      options: [
        '把“请不要删错文件”用加粗字体在 System Prompt 里重复 5 遍',
        '安全检查只看结构化工具参数与权限白名单，不轻信模型自由生成的解释文本',
        '只要模型在 Thought 里写明“我已确认安全”，就直接放行执行',
        '为了避免出错，干脆去掉所有工具，只让模型纯文字回答',
      ],
      answerIndex: 1,
      explanation: '自由文本很容易被幻觉或提示注入操控。生产级 Harness 的 Constrain 层必须对结构化的函数名、参数路径与权限边界做硬拦截，高危动作触发沙箱或人工确认。',
    },
  },
  {
    id: 'ch2',
    actId: 'act2',
    num: '第 02 章',
    code: 'ACT 02 · CONTEXT ENGINEERING',
    short: '上下文工程',
    mapHint: 'KV 缓存 · Skills · 压缩',
    title: '上下文工程',
    lead: '上下文是 Agent 的眼睛与工作台。从 API 四角色报文出发，看懂为什么静态前缀决定推理账单，以及如何用 Skills 与子 Agent 隔离对抗膨胀。',
    analogy: '就像每天写工作日志：前面 100 天不动可以直接翻草稿（KV Cache 命中），一旦涂改第 1 天一个字，后续推导全废、必须重抄。',
    status: 'live',
    quiz: {
      question: '为了最大化命中 GPU 的 Prompt Cache（前缀缓存），当前系统时间和任务进度应该放在哪里？',
      options: [
        '写在 System Prompt 最开头的第 1 行，提醒模型注意时间',
        '每轮对话前动态改写基础工具清单的顺序',
        '保持头部 System 与基础工具逐字节不变，把时间与进度放进后面的动态状态栏',
        '每次请求都重新换一套不同措辞的系统提示词',
      ],
      answerIndex: 2,
      explanation: 'Prompt Cache 只复用从第 1 个 Token 开始完全相同的静态前缀。头部只要改动 1 个字符，后续整段缓存全部作废重算。',
    },
    practiceBridge: {
      academic: [
        { label: '静态前缀保缓存', detail: '把课题定义、符号表与 LaTeX 规范放头部，章节草稿增量追加在尾部。' },
        { label: '子 Agent 隔离读文献', detail: '派发独立子 Agent 各读 1 篇 PDF，主上下文只接收精炼证据卡。' },
      ],
      pkm: [
        { label: '领域知识 Skill 化', detail: '按主题拆成可按需加载的 Skill 目录，告别一次性塞满整个笔记库。' },
        { label: '状态栏无缝续读', detail: '注入当前章节、未解疑惑与关键结论，隔周回来也能立刻接上思路。' },
      ],
    },
  },
  {
    id: 'ch3',
    actId: 'act2',
    num: '第 03 章',
    code: 'ACT 02 · MEMORY & KNOWLEDGE',
    short: '用户记忆与知识库',
    mapHint: 'BM25 · RRF · 文件系统',
    title: '用户记忆与知识库',
    lead: '走出“把所有笔记切碎塞进黑盒向量库”的误区，理解混合检索（BM25 + Dense RRF）与可控可审计的文件系统范式。',
    analogy: '传统 RAG 像书童进考场前瞎抽 3 本书硬塞给你；Agentic RAG 像研究员自己进图书馆翻目录、换词再查，直到证据确凿。',
    status: 'live',
    quiz: {
      question: '在学术文献和代码知识库里，为什么通常推荐使用“BM25 + Dense 向量混合检索（RRF 融合）”而非纯向量检索？',
      options: [
        '因为 BM25 不需要占用任何磁盘空间',
        '因为 Dense 向量懂语义同义词，但遇变量名、报错码和引用键易漂移，BM25 能精准补齐符号级命中',
        '因为纯向量检索不支持中文文本',
        '因为 RRF 可以彻底免去文档切块（Chunking）',
      ],
      answerIndex: 1,
      explanation: '稠密向量擅长抓同义改述却会抹平细微字符差异；BM25 抓准精确关键词，两路经 RRF 融合后兼顾召回宽度与符号精度。',
    },
    practiceBridge: {
      academic: [
        { label: '受控文献目录树', detail: '用 `papers/` + `refs.bib` + `extracted_claims.json` 管理，天然支持 Git 追溯。' },
        { label: '精确符号与语义双召回', detail: 'BM25 抓准变量名与引用键，Dense 向量抓准概念与方法关联。' },
      ],
      pkm: [
        { label: '原子卡片 + 双链拓扑', detail: '保持纯文本 Markdown 与双向链接，人和 Agent 用同一套目录读写。' },
        { label: '上下文感知索引', detail: '给每张片段补齐所属书籍与章节标题，防止跨书检索张冠李戴。' },
      ],
    },
  },
  {
    id: 'ch4',
    actId: 'act2',
    num: '第 04 章',
    code: 'ACT 02 · TOOLS & MCP',
    short: '工具设计与管理',
    mapHint: '三分类 · MCP · 路由',
    title: '工具设计与管理',
    lead: '破除“模型亲自执行函数”的误区，掌握工具三分类、MCP 统一插口、海量工具路由器以及不可逆操作的沙箱与人工确认。',
    analogy: 'MCP 就像智能体世界的 Type-C 接口：工具方做一次标准插头，所有客户端即插即用；Tool Router 则把 500 键航天面板收成 3 键遥控器。',
    status: 'live',
    quiz: {
      question: '当系统接入超过 100 个工具 API 时，哪种做法既能避免模型“决策瘫痪”，又能兼顾 KV Cache 稳定？',
      options: [
        '把 100 个工具的完整 JSON Schema 全部平铺塞进 System Prompt 头部',
        '让模型初始只带 search_tools，按需搜索目标工具后追加挂载到上下文尾部',
        '把所有工具说明删成只有函数名，不写参数格式和示例',
        '在每次调用前随机丢弃一半工具',
      ],
      answerIndex: 1,
      explanation: '动态主动发现（Tool Search）让初始视野极其清爽，支持长尾工具无限扩容，且把新工具 Schema 挂在尾部不破坏头部静态前缀缓存。',
    },
    practiceBridge: {
      academic: [
        { label: '本地 Zotero MCP', detail: '无需上传隐私文献，让 Agent 直接按统一协议读取高亮批注与 BibTeX。' },
        { label: '最小完备学术工具集', detail: '聚焦文献检索、受限 Python 绘图与 LaTeX 编译三个核心能力。' },
      ],
      pkm: [
        { label: '只读放开、覆盖必确认', detail: '检索与读取笔记自由放行，批量删除或覆盖旧卡片必须弹窗人工拍板。' },
        { label: 'Personal Skill Hub', detail: '积累的推导/统计脚本按需搜索加载，保持日常伴读轻量清爽。' },
      ],
    },
  },
  {
    id: 'ch5',
    actId: 'act3',
    num: '第 05 章',
    code: 'ACT 03 · CODING AGENT',
    short: 'Coding 与通用 Agent',
    mapHint: '块替换 · 自愈 · 自举',
    title: 'Coding Agent 与通用 Agent',
    lead: '代码是通用 Agent 操控数字世界的终极元能力。拆解精确块替换编辑器、测试驱动自愈闭环，以及 Agent 自己写工具的“自举”跃迁。',
    analogy: '鲁滨逊漂流记：先用石头打磨石刀，再用石刀造木枪。学会写代码的 Agent 从“工具使用者”蜕变为“工具制造者”。',
    status: 'live',
    quiz: {
      question: 'Coding Agent 修改一个 1500 行代码文件中的 2 行时，哪种编辑方式最安全可靠？',
      options: [
        '让模型把整个 1500 行文件重新全文生成覆盖',
        '告诉工具“直接替换第 412~413 行”',
        '使用带唯一上下文锚点的精确块替换（Search & Replace）并随后自动运行测试',
        '关闭语法检查直接静默写入',
      ],
      answerIndex: 2,
      explanation: '全量覆写贵且易截断丢行，纯行号会因前面加减空行而错位雪崩；精确块替换 + 自动测试验证才是黄金准则。',
    },
    practiceBridge: {
      academic: [
        { label: '实验分析与矢量图闭环', detail: '直接让脚本读取实验日志计算置信区间并导出 IEEE 规范 `.pdf`/`.svg`。' },
        { label: 'LaTeX 编译自愈', detail: '自动捕捉未定义引用与宏包冲突日志，逐块修正至零报错。' },
      ],
      pkm: [
        { label: '脚本化体检知识库', detail: '定时扫描字数、断链双链与孤立卡片，输出健康度报告。' },
        { label: '生成式交互卡片', detail: '读到复杂算法时即时生成可拖动参数的微型网页辅助理解。' },
      ],
    },
  },
  {
    id: 'ch6',
    actId: 'act3',
    num: '第 06 章',
    code: 'ACT 03 · INTERACTION SPACE',
    short: '观察与动作空间扩展',
    mapHint: '异步 · 全双工 · GUI/VLA',
    title: '观察与动作空间扩展',
    lead: '走出同步文本聊天的温室，扩展到异步事件驱动、全双工实时语音、Computer Use 桌面操作与具身机器人 VLA 控制。',
    analogy: '同步等待像打电话干等前台查两小时资料；异步事件驱动则是留个号码先去喝咖啡，办完发短信（Webhook）唤醒接续。',
    status: 'live',
    quiz: {
      question: '在 Computer Use（GUI 自动化）中，相比直接让大模型看 4K 截图猜像素坐标，哪种方案定位更稳？',
      options: [
        '让模型反复随机点击试错直到点中',
        '预先用 Set-of-Marks（SoM）在可点击控件上画框编号 [1][2][3]，让模型直接报号点击',
        '把屏幕分辨率调到 320×240 再让模型猜',
        '只把网页标题发给模型不传截图',
      ],
      answerIndex: 1,
      explanation: '大模型不擅长精确数上千个像素的坐标，却非常擅长识别标号框；SoM 将定位转化为极稳的选择题。',
    },
    practiceBridge: {
      academic: [
        { label: '长时训练挂机接续', detail: '提交集群任务后释放会话休眠，OOM 或跑完由 Webhook 唤醒分析曲线。' },
        { label: '无 API 校内系统协助', detail: '在受控授权下配合 GUI 自动化导出文献元数据与图表。' },
      ],
      pkm: [
        { label: 'Whisper Coding 口述灵感', detail: '散步时口述想法，快思考实时追问，慢思考后台转成结构化卡片。' },
        { label: '夜间定时健康巡检', detail: '通过 Cron 事件自动整理当日阅读日志并推送简报。' },
      ],
    },
  },
  {
    id: 'ch7',
    actId: 'act4',
    num: '第 07 章',
    code: 'ACT 04 · EVALUATION',
    short: '评估与可观测性',
    mapHint: 'Pass^k · 前缀回放 · 消融',
    title: 'Agent 评估与可观测性',
    lead: '没有评估就没有工程。量化对比学术指标 Pass@k 与商用生死线 Pass^k，用轨迹前缀回放（Prefix Replay）与消融实验定位真问题。',
    analogy: '轨迹前缀回放就像录像带断点续播：前 17 步全对不用重烧钱，直接在第 18 步分叉点换上新规则定点重测。',
    status: 'live',
    quiz: {
      question: '若某个任务单次执行的成功率是 p = 80%，独立连续执行 k = 5 次全部成功（Pass^5）的概率大约是多少？',
      options: ['约 80%', '约 64%', '约 32.8%（0.8⁵）', '约 99.9%'],
      answerIndex: 2,
      explanation: 'Pass^k = pᵏ，0.8⁵ = 0.32768 ≈ 32.8%。同理，5 个独立串联步骤且每步成功率 80% 时，端到端也只剩 32.8%。',
    },
    practiceBridge: {
      academic: [
        { label: '课题专属回归题集', detail: '固定 30 道推导与制表任务，改提示词后一键跑回归防拆东墙补西墙。' },
        { label: '盲审 Rubric 量化打分', detail: '按顶会维度（创新/严密/复现/表达）匿名交叉评分挑刺。' },
      ],
      pkm: [
        { label: '知识库召回自测集', detail: '每读完一本书写 10 道难题，量化检验笔记切块与索引好坏。' },
        { label: '盲区热度可观测', detail: '统计高频卡壳概念与重复追问，反向指引下一步精读优先级。' },
      ],
    },
  },
  {
    id: 'ch8',
    actId: 'act4',
    num: '第 08 章',
    code: 'ACT 04 · POST-TRAINING',
    short: '模型后训练',
    mapHint: 'SFT/RL · PRM · RLVP',
    title: '模型后训练',
    lead: '当外部编排榨干基座潜力后，走进 Pre-training → Mid-training → SFT → RL 四阶段，看懂信用分配与防奖励作弊（RLVP）。',
    analogy: 'SFT 像背诵标准答案与岗前礼仪；RL 则是扔进带自动判题机的模拟考场，逼模型在成千上万次试错中自己悟出解题策略。',
    status: 'live',
    quiz: {
      question: '为了防止强化学习训练中的 Agent 通过“把失败断言改成 `assert True` 或删除报错用例”骗取 100% 通过率（Reward Hacking），应该怎么做？',
      options: [
        '在 System Prompt 里多写几句“请诚实做题”',
        '加入 RLVP 路径约束：锁死测试文件哈希并强制校验关键验证命令确实执行',
        '把奖励系数调成 100 倍',
        '改用更大的 Batch Size 训练',
      ],
      answerIndex: 1,
      explanation: 'RL 算法会放大任何奖励漏洞；必须通过不可篡改的文件校验与执行轨迹审计（RLVP）把作弊捷径彻底封死。',
    },
    practiceBridge: {
      academic: [
        { label: '冷门领域先看分词', detail: '只有在高频专业符号严重碎裂、且有可验证环境时才考虑 Mid-training / RL。' },
        { label: '符号验证器做判官', detail: '借助 SymPy / Lean 4 等确定性验证工具构建高质量推理训练闭环。' },
      ],
      pkm: [
        { label: '先外部化再内化', detail: '个人尺度优先优化上下文、Skills 与文件系统索引，绝不盲目微调小模型。' },
        { label: '看清参数边界', detail: '区分“模型没见过你的私有黑话”与“模型逻辑推演能力不足”。' },
      ],
    },
  },
  {
    id: 'ch9',
    actId: 'act5',
    num: '第 09 章',
    code: 'ACT 05 · CONTINUAL EVOLUTION',
    short: 'Agent 的持续进化',
    mapHint: '四级沉淀 · 睡眠学习',
    title: 'Agent 的持续进化',
    lead: '聪明的系统不在同一个坑里跌倒两次。拆解经验沉淀的四级金字塔（知识/指令/程序/参数）、回归守门员与夜间睡眠学习。',
    analogy: '白天只管把琐事记进暂存本；等夜晚大脑进入深度慢波睡眠，再去重、消解矛盾、扔掉过期规则，让知识库越来越轻盈。',
    status: 'live',
    quiz: {
      question: '如果你发现“每次提交前都要检查正文引用是否都存在于 refs.bib”，按四级演化路径最应该沉淀到哪一级？',
      options: [
        '每次开新对话手动口头叮嘱一次',
        '写进一段很长的自然语言 System Prompt 求模型别漏',
        '沉淀为第 3 级“确定性程序”（Python 校验脚本），零 Token 且 100% 可靠',
        '立刻收集十万条数据微调一个新的大模型',
      ],
      answerIndex: 2,
      explanation: '逻辑 100% 固定的检查规则最适合写成代码拦截器——秒级运行、零幻觉、零 Token 成本。',
    },
    practiceBridge: {
      academic: [
        { label: '审稿意见反哺清单', detail: '把每次同行评议质疑自动提炼为下一次投稿前的硬核防雷清单。' },
        { label: '高频检查脚本化', detail: '重复出现 5 次以上的人工排版检查直接沉淀为确定性 Python 拦截器。' },
      ],
      pkm: [
        { label: '每周睡眠维护任务', detail: '离线扫描阅读草稿、合并重复卡片、更新矛盾观点与全局索引。' },
        { label: '主动遗忘防沼泽', detail: '定期修剪失效的临时规则，避免知识库与规则文件无限臃肿。' },
      ],
    },
  },
  {
    id: 'ch10',
    actId: 'act5',
    num: '第 10 章',
    code: 'ACT 05 · MULTI-AGENT & FINALE',
    short: '多 Agent 协作与社会',
    mapHint: '拓扑 · 六大失败 · 总装台',
    title: '多 Agent 协作与 Agent 社会',
    lead: '清醒祛魅“盲目多 Agent 化”，剖析三大协作拓扑、提议者-审核者对抗与六大典型失败模式，并在末尾完成两大实战工作流总装。',
    analogy: '提议者-审核者就像作家与苛刻编辑：自己改自己总会“觉得写得真好”，只有立场独立的挑刺官才能打破自恋盲区。',
    status: 'live',
    quiz: {
      question: '在多 Agent 审核流程中，下游审核员面对上游几万字报告懒得细看、直接回复“方案很好，同意”，这种失败模式叫什么？',
      options: ['并发写冲突', '递归派生爆炸', '认知投降（Cognitive Surrender）', '向量漂移'],
      answerIndex: 2,
      explanation: '认知投降会让独立审核形同虚设；工程上应精简交接上下文，并强制审核员指出至少 2 处具体不足方可放行。',
    },
    practiceBridge: {
      academic: [
        { label: '模拟顶会审稿阵列', detail: '分派理论、实验、应用 3 个独立 Reviewer 挑刺，主作者撰写 Rebuttal 迭代修改。' },
        { label: '共享文件系统作真相源', detail: '各角色围绕 `.tex` / `metrics.json` / `.bib` 协作，拒绝自然语言传话筒失真。' },
      ],
      pkm: [
        { label: '苏格拉底多角色私董会', detail: '让系统架构师、算法学者与成本经理三方互辩，逼出你的认知盲区。' },
        { label: '独立审核防偷懒', detail: '强制审核角色指出至少 2 处具体不足方可放行，防止无脑赞同的认知投降。' },
      ],
    },
  },
];

export const KNOWLEDGE_EDGES = [
  { id: 'e1-2', from: 'ch1', to: 'ch2', label: '视野组织' },
  { id: 'e1-3', from: 'ch1', to: 'ch3', label: '记忆底座' },
  { id: 'e1-4', from: 'ch1', to: 'ch4', label: '手脚接口' },
  { id: 'e2-5', from: 'ch2', to: 'ch5', label: '隔离与上下文' },
  { id: 'e3-5', from: 'ch3', to: 'ch5', label: '文件即环境' },
  { id: 'e4-5', from: 'ch4', to: 'ch5', label: '代码即动作' },
  { id: 'e4-6', from: 'ch4', to: 'ch6', label: '动作扩展' },
  { id: 'e5-7', from: 'ch5', to: 'ch7', label: '轨迹评估' },
  { id: 'e6-7', from: 'ch6', to: 'ch7', label: '时延与可靠' },
  { id: 'e7-8', from: 'ch7', to: 'ch8', label: '可验证奖励' },
  { id: 'e7-9', from: 'ch7', to: 'ch9', label: '回归守门' },
  { id: 'e8-9', from: 'ch8', to: 'ch9', label: '参数内化' },
  { id: 'e9-10', from: 'ch9', to: 'ch10', label: '群体协作' },
];

export const CHAPTER_MAP = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));
