/**
 * Structured content & principle tables for Chapter 3: Memory & Knowledge Base.
 * Grounded in bojieli/ai-agent-book Ch.3.
 */

export const CH3_TOC = [
  { id: 'ch3-s1', num: '01', label: '记忆三层与四形态' },
  { id: 'ch3-s2', num: '02', label: '混合检索与 RRF' },
  { id: 'ch3-s3', num: '03', label: '切块与背景前缀' },
  { id: 'ch3-s4', num: '04', label: '文件系统与 Agentic RAG' },
  { id: 'ch3-s5', num: '05', label: '实战技巧与思考' },
];

export const MEMORY_TIERS = [
  {
    tier: '1. 事实召回',
    desc: '准确复述用户过去明确交代过的事实（如：“我的实验机是 macOS + PyTorch”）。',
  },
  {
    tier: '2. 跨会话推断',
    desc: '串起多次对话得出隐含结论（第 1 周看脉冲网络，第 2 周问低温读取 → 推断在做低温神经形态研究）。',
  },
  {
    tier: '3. 偏好与习惯自适应',
    desc: '不用每次提醒，自动按你偏好的语言风格、表格结构与排版规范输出。',
  },
];

export const MEMORY_FORMS_TABLE = [
  {
    form: '键值对（Key-Value）',
    format: '{"lang": "zh-CN", "pkg": "uv"}',
    bestFor: '固定环境配置、偏好开关与元数据',
    limit: '表达不了复杂因果链与时间演化',
  },
  {
    form: '自然语言摘要',
    format: '“读者偏好先看对照表再看代码”',
    bestFor: '人物画像、风格偏好、轻量长期备忘',
    limit: '容易产生歧义，精确检索与去重偏难',
  },
  {
    form: '知识图谱',
    format: '(User) -[WorksOn]-> (PaperA)',
    bestFor: '实体关系极密、需要多跳追踪的场景',
    limit: '抽取与维护成本高，小团队容易过拟合',
  },
  {
    form: '可执行代码 / 规则',
    format: 'assert lr <= 1e-2 / check_bib.py',
    bestFor: '必须 100% 遵守的确定性业务检查',
    limit: '需要受限执行环境与测试维护',
  },
];

export const RETRIEVAL_COMPARE_TABLE = [
  {
    method: '稠密向量（Dense Embedding）',
    mechanism: '把文字压成高维坐标，算语义余弦距离',
    strength: '懂同义改述（“土豆”命中“马铃薯”，“防爆显存”命中“梯度裁剪/减小 batch”）',
    weakness: '对冷门变量名、报错码、引用键 `[Vaswani2017]` 极易漂移漏检',
  },
  {
    method: '稀疏关键词（BM25）',
    mechanism: '基于词频 TF 与逆文档频率 IDF 的精确倒排匹配',
    strength: '符号级零幻觉命中，搜 `gamma_lr_0.001` 一抓一个准',
    weakness: '不懂近义词，换个说法就可能零召回',
  },
  {
    method: '混合检索（BM25 + Dense + RRF）',
    mechanism: '两路各自排榜，再用倒数排名 `1/(k+r)` 融合总分',
    strength: '兼顾语义联想与精确符号，综合鲁棒性远超单一方式',
    weakness: '需要同时维护词法索引与向量索引（小库可直接 ripgrep + 轻量向量）',
  },
];

export const RRF_DOCS = [
  {
    id: 'd1',
    title: 'train_notes.md（优化器笔记）',
    snippet: 'AdamW 参数 gamma_lr_0.001 与 weight_decay=1e-2 可避免第 3 轮梯度爆炸 NaN。',
    ranks: {
      exact: { bm25: 1, dense: 3 },
      semantic: { bm25: 2, dense: 2 },
      hybrid: { bm25: 1, dense: 1 },
    },
  },
  {
    id: 'd2',
    title: 'kv_cache_guide.md（显存篇）',
    snippet: '通过固定系统提示词前缀与 PagedAttention（分页注意力显存管理），显著缓解长上下文推理 OOM（Out of Memory，显存溢出）。',
    ranks: {
      exact: { bm25: 3, dense: 2 },
      semantic: { bm25: 1, dense: 1 },
      hybrid: { bm25: 4, dense: 3 },
    },
  },
  {
    id: 'd3',
    title: 'debug_checklist.md（排查清单）',
    snippet: '遇 loss 发散时先查学习率与混合精度溢出，再用最小 batch 验证梯度是否正常回传。',
    ranks: {
      exact: { bm25: 4, dense: 1 },
      semantic: { bm25: 3, dense: 3 },
      hybrid: { bm25: 2, dense: 2 },
    },
  },
  {
    id: 'd4',
    title: 'refs_index.md（引用索引）',
    snippet: 'smith2025adam 讨论了稳定学习率预热策略；vaswani2017 为注意力原论文。',
    ranks: {
      exact: { bm25: 2, dense: 4 },
      semantic: { bm25: 4, dense: 4 },
      hybrid: { bm25: 3, dense: 4 },
    },
  },
];

export const RRF_QUERIES = [
  {
    id: 'exact',
    label: '精确变量：gamma_lr_0.001',
    takeaway: '纯向量检索把泛谈发散的 debug_checklist 排第 1（但 BM25 垫底 #4）；靠 BM25 把精确命中变量名的 train_notes 拉回第 1，RRF（0.03227 > 0.03202）稳稳胜过后者。',
  },
  {
    id: 'semantic',
    label: '同义语义：防长上下文显存爆炸',
    takeaway: '原文写的是“长上下文推理 OOM”，没出现“显存爆炸”四字。BM25 仅靠“显存/长上下文”部分词面命中，Dense 向量准确理解了“显存爆炸 ≈ OOM”，两路合力将 kv_cache_guide 稳推榜首。',
  },
  {
    id: 'hybrid',
    label: '混合排查：train.py AdamW NaN',
    takeaway: '既有专有名词（AdamW/NaN）又有排查意图，BM25 与 Dense 双双把 train_notes 排第 1，RRF 分数断层领先。',
  },
];

export function calcRrfScore(rankBm25, rankDense, k = 60) {
  return 1 / (k + rankBm25) + 1 / (k + rankDense);
}

export const CHUNK_COMPARE = {
  bad: {
    label: '❌ 机械按字数硬切',
    note: '丢失了所属论文与章节标题，单看这段根本不知道“它”指哪个模型、数值是在哪个数据集上测的。',
    text: `……因此我们在该设置下把步长从 0.1 下调到 0.001，显存占用下降了约 38%，第 3 轮的数值不再发散，与基线相比准确率提升 4.2 个百分点……`,
  },
  good: {
    label: '✅ Markdown 章节切块 + 背景前缀',
    note: '先按 `# / ##` 标题边界切块保持逻辑完整，再在头部补 1 行所属来源与主题（Contextual Retrieval）。',
    text: `[来源: reading_notes/01_实验排查.md | 章节: §2.3 AdamW 学习率修复 | 环境: SmallResNet / CIFAR-10]
在该设置下把步长从 0.1 下调到 0.001，显存占用下降约 38%，第 3 轮数值不再发散，较基线准确率提升 4.2 个百分点。`,
  },
};

export const FS_VS_VECTOR_TABLE = [
  {
    dim: '可见性与可修改性',
    vector: '切碎压成浮点数组存在黑盒库，人眼看不懂也难单条改',
    fs: '标准目录树 + Markdown / JSON，随时打开就能读改',
  },
  {
    dim: '版本管理与回滚',
    vector: '需要重建整批索引，很难 diff 昨天改了哪句话',
    fs: '原生支持 Git diff / commit / 一键回滚',
  },
  {
    dim: '精确符号排查',
    vector: '容易在版本号 v1/v2、变量名与引用键上发生模糊漂移',
    fs: 'Agent 直接调用 ls / grep / read 精确落点，零猜错',
  },
  {
    dim: '适用规模与互补',
    vector: '海量静态文档初筛（百万级切片）召回速度快',
    fs: '个人知识库、代码仓与科研文献精读库；大规模可叠 Hybrid 索引',
  },
];

export const FS_TREE_SAMPLE = `my_research_kb/
├── papers/
│   └── 2025_Agentic_RL/
│       ├── paper.pdf          # 原始快照（只读）
│       ├── notes.md           # 精读笔记（人工/Agent 共读）
│       └── claims.json        # 结构化断言与 BibTeX key
├── concepts/
│   ├── kv_cache.md            # 原子概念卡（双链互联）
│   └── hybrid_search_rrf.md
└── INDEX.md                   # 轻量目录索引`;

export const CH3_TIPS = [
  {
    title: '个人知识库别急着全扔黑盒向量库，先用“文件系统范式”',
    tag: '存储选型',
    bad: '把几百篇笔记和论文一股脑切碎倒进向量数据库，过两周内容改了也不知道里面还存着哪些旧版本。',
    good: '用清晰的目录树 + 纯文本 Markdown + JSON 索引组织，让 Agent 像人类工程师一样用 `ls / grep / read` 探索，并配 Git 管理。',
    why: '文件是人类与 Agent 唯一共同看得懂、改得动、能回滚的真相源；只有语料上万篇以后才值得额外叠一层向量索引。',
  },
  {
    title: '专业术语和代码查询，必须上 BM25 + 向量混合检索',
    tag: '检索准确',
    bad: '只接一个 Embedding 接口做相似度搜索，遇到 `lr_v2_alpha`、`Error 404` 或 `[Vaswani2017]` 经常搜偏。',
    good: '关键词匹配（BM25 / ripgrep）与语义向量（Dense）双路并行召回，再用简单的 RRF（`1/(60+r)`）合并排序。',
    why: '稠密向量擅长抓同义改述，却会抹平单个字符的差异；而学术和代码里一个字符之差往往决定了结论的对错。',
  },
  {
    title: '切块前先补 1 行“来源与标题前缀”，防切片失忆',
    tag: '切片质量',
    bad: '按固定 500 字一刀切，导致“它比上一版快 2 倍”这种孤立段落脱离了所属文档背景。',
    good: '优先按 Markdown 标题边界切块，并在每块头部自动拼接 `[来源文件 | 章节标题]` 上下文前缀。',
    why: '多几十个 Token 的轻量前缀，就能同时救活关键词匹配和向量语义表达，这就是 Contextual Retrieval 的核心。',
  },
  {
    title: '复杂问题把“检索”做成工具，让模型自己查多轮',
    tag: 'Agentic RAG',
    bad: '固定用用户原话提前搜一次 Top-3 硬塞进 Prompt，哪怕搜偏了也逼模型硬着头皮作答。',
    good: '暴露 `search_kb` / `read_file` 工具，让模型评估证据够不够；不够就改写关键词再查一轮，有据可查再落笔。',
    why: '复杂问题往往需要跨多篇文档拼接证据，一次性开卷投喂注定遗漏；主动探索才能显著压低无中生有的幻觉。',
  },
];

export const CH3_QUOTES = [
  '“不要把知识库变成只有 Embedding 向量能读的黑盒；文件系统范式赋予了知识库版本可控、人类可读、Agent 可探索的生命力。”',
  '“传统的 RAG 是把检索结果塞给模型；智能体化 RAG（Agentic RAG）是给模型配一把铲子，让它根据需要自己去挖。”',
  '“稠密向量抓语义，稀疏向量抓精确；没有混合检索的 RAG 系统是不完整的。”',
];

export const CH3_THINKING = {
  question: '为什么在代码或学术知识库里，纯向量数据库的表现往往不如“文件系统 + 关键词检索”？',
  answer: '因为向量嵌入会把文本压入连续语义空间，天然擅长抹平表面差异来找“意思差不多”的句子——但这在代码和学术世界里恰恰是双刃剑。',
  points: [
    { label: '符号级敏感', detail: '`v1` 和 `v2`、`cross_entropy` 和 `binary_cross_entropy`、不同年份的引文键，差一个字符逻辑就全变。' },
    { label: '多步可验证探索', detail: '配合 `grep / read` 的 Agent 可以顺着调用链和目录结构逐跳验证，而不是赌一次模糊匹配是否抽中。' },
  ],
};
