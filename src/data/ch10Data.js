/**
 * Structured content & principle tables for Chapter 10: Multi-Agent Collaboration & Finale.
 * Grounded in bojieli/ai-agent-book Ch.10.
 */

export const CH10_TOC = [
  { id: 'ch10-s1', num: '01', label: '先祛魅：何时用多 Agent' },
  { id: 'ch10-s2', num: '02', label: '共享隔离与三大拓扑' },
  { id: 'ch10-s3', num: '03', label: '六大失败模式排雷' },
  { id: 'ch10-s4', num: '04', label: '终章：两大蓝图总装' },
  { id: 'ch10-s5', num: '05', label: '实战技巧与思考' },
];

export const LEGITIMATE_REASONS = [
  {
    title: '1. 上下文物理隔离',
    desc: '单窗口装不下（如要同时精读 5 本厚书或扫描 5 个大模块），拆分独立上下文防注意力相互污染。',
  },
  {
    title: '2. 视角认知对抗',
    desc: '写方案的自己看自己总会“觉得没问题”，必须拆出立场独立的苛刻审核者打破自恋盲区。',
  },
  {
    title: '3. 专业分工与并行',
    desc: '任务互不依赖且跨度大（如文献调研 / 实验绘图 / 排版润色），并行加速且各路提示词清爽专注。',
  },
];

export const CTX_SHARE_TABLE = [
  {
    mode: '共享上下文',
    how: '多个角色在同一条消息列表里交替发言',
    pros: '实现最简单、信息实时完全互通',
    cons: '窗口迅速被撑爆、角色彼此带偏污染，成本高',
  },
  {
    mode: '隔离上下文（推荐）',
    how: '各自独立窗口，只通过结构化消息或共享文件系统交换结果',
    pros: '注意力高度聚焦、零杂音干扰，易并发扩展',
    cons: '依赖清晰的文件契约与汇报格式设计',
  },
];

export const TOPOLOGIES_TABLE = [
  {
    topo: '1. 对等协作（P2P）',
    shape: '提议者 ↔ 审核者 / 辩论',
    bestFor: '代码 Review、论文盲审、关键方案正反辩论',
    guard: '硬性限制最大互掐轮次（如 ≤3 轮），防无休止扯皮',
  },
  {
    topo: '2. 分级管理者（Supervisor）',
    shape: '主管 → 多个并行 Worker → 汇总',
    bestFor: '全流程学术报告、大型工程拆分重构',
    guard: '精简传话避免“传话筒信息失真”，共享统一大纲文件',
  },
  {
    topo: '3. 黑板模式（Blackboard）',
    shape: '多 Agent 共读写受控文件系统 / 数据库',
    bestFor: '多阶段流水线、多人代码仓库协同',
    guard: '文件作唯一真相源（Single Source of Truth），加读写锁防覆盖',
  },
];

export const SIX_FAILURES_TABLE = [
  {
    id: 'race',
    name: '1. 并发写冲突',
    symptom: '两个 Worker 同时改同一个文件，后写的直接覆盖先写的成果',
    fix: '一人一独立工作目录，或引入文件读写锁 / Git 分支隔离合并',
    scene: 'Writer A 刚补完 Method 公式，Writer B 拿着旧版本保存润色，公式瞬间蒸发。',
    guardSnippet: '每个子 Agent 分配独立 `git worktree` / 分支（如 `worker/method`、`worker/polish`），主节点统一 `git merge --no-ff`；冲突时禁止自动覆写，交人工或仲裁节点解决。',
  },
  {
    id: 'cascade',
    name: '2. 错误级联放大',
    symptom: '上游抽错 1 个数据，下游基于假前提脑补整套推导还互相点头',
    fix: '每个阶段交接处必须挂确定性断言校验（如校验数值源与引用键）',
    scene: '文献员虚构了 92.3% 指标，写手据此夸大创新点，审稿员被带偏没核对原表。',
    guardSnippet: '交接 JSON 强制携带 `source_file` + `line_range` 字段；进入下游前先跑校验脚本 `assert claim.value in read_lines(source_file, line_range)`，验不过直接打回上游。',
  },
  {
    id: 'collapse',
    name: '3. 同质趋同（伪共识）',
    symptom: '全用同一家底座模型聊几轮后坍缩成一模一样的口吻与观点',
    fix: '混用异构模型（Claude + GPT + DeepSeek），或注入截然相反的审查立场',
    scene: '3 个“不同人格”的审稿人说着差不多的客套话，漏掉了同一处致命盲区。',
    guardSnippet: '审核员配置独立 `model_family`（与提议者不同厂商），并在系统提示里锁定反向 KPI：“你的任务是寻找能让本方案失败的反例，给出 0 条质疑视为未完成。”',
  },
  {
    id: 'buck',
    name: '4. 互相扯皮（踢皮球）',
    symptom: 'Agent A 推给 B“你去查参数”，B 又推回 A“我没权限”，空转烧钱',
    fix: '设立全局 Watchdog（看门狗）与主管仲裁，重复无进展立刻停机上报',
    scene: '双方礼貌来回转发 14 轮，一行代码没改却刷爆 API 额度。',
    guardSnippet: '全局配置 `max_handoffs=3` 与 `stall_detector`：若连续 2 轮产物文件 `sha256` 无变化或出现相同 handoff 对，立即强制挂起并把双方阻塞原因上报人类。',
  },
  {
    id: 'recursion',
    name: '5. 递归派生爆炸',
    symptom: '子 Agent 遇困难派生 3 个孙 Agent，孙再派曾孙，账单指数炸裂',
    fix: '硬性限制最大派生深度（Max Depth ≤ 2）与全局总 Token 预算',
    scene: '一个小任务 3 分钟内裂变出几十个并行会话，瞬间打满配额。',
    guardSnippet: '在工具路由层硬编码：`if current_depth >= 2: deny("invoke_subagent")`，同时绑定共享账本 `max_total_tokens=200_000`、`max_concurrency=4`，触顶立刻熔断。',
  },
  {
    id: 'surrender',
    name: '6. 认知投降（无脑同意）',
    symptom: '下游审核面对上游几万字报告懒得细看，草率回“方案很好，同意”',
    fix: '精简交接摘要，并强制审核员指出至少 2 处具体不足方可放行',
    scene: '独立审核彻底沦为盖章机器，群体智能退化成了群体平庸。',
    guardSnippet: '交接物限制在 1 页结构化摘要 + `git diff`；要求审核返回严格 JSON：`{"issues": [≥2 条含文件/行号的具体问题], "verdict": "REVISE|APPROVE"}`，少于 2 条由 Harness 自动打回重审。',
  },
];

export const FINALE_BLUEPRINTS = {
  academic: {
    label: '蓝图 A：学术研究全流程工具流',
    summary: '把第 1～10 章拼装成一条“有据可查、代码自愈、对抗审校”的端到端科研助手流水线。',
    stages: [
      { stage: '1. 文献调研与选题', chapters: 'Ch3 + Ch4 + Ch10', detail: '用本地 Zotero/arXiv MCP 抓取权威源文，Agentic RAG + 混合检索抽 Assertions 与 Citation Key，正反辩论拟定路线。' },
      { stage: '2. 实验与绘图闭环', chapters: 'Ch5 + Ch6', detail: 'Coding Agent 在沙箱写脚本跑分析，OOM/报错自动回填修复；长时训练异步 Webhook 唤醒，导出矢量图与 LaTeX 表。' },
      { stage: '3. 长篇写作防崩塌', chapters: 'Ch2 + Ch3 + Ch5', detail: '符号表与模板锁静态前缀保 KV 缓存，分章节子 Agent 隔离撰写，后台硬跑 pdflatex 与引用存在性校验。' },
      { stage: '4. 模拟审稿与沉淀', chapters: 'Ch7 + Ch9 + Ch10', detail: '派理论/实验/应用 3 位独立 Reviewer 盲审挑刺，作者写 Rebuttal 迭代，并把教训沉淀为下次投稿防雷清单。' },
    ],
  },
  pkm: {
    label: '蓝图 B：个人自进化知识库伴读流',
    summary: '彻底告别“收藏从未停止、消化从未开始”——用纯文本文件夹与夜间睡眠整理养出会生长的第二大脑。',
    stages: [
      { stage: '1. 低摩擦多模态摄入', chapters: 'Ch6', detail: '阅读/散步时用 Whisper Coding 口述灵感，原始 PDF/网页快照进只读 Raw/ 目录。' },
      { stage: '2. 文件系统分层存储', chapters: 'Ch3 + Ch4', detail: '按 Raw / Concepts / Patterns / Skills 四层存纯文本 Markdown 与可复用脚本，Git 原生管理。' },
      { stage: '3. 动态装配与保缓存', chapters: 'Ch2 + Ch3', detail: '固定伴读提示词保静态前缀，BM25+向量混合检索原子卡片，状态栏记录阅读章节与未解疑团。' },
      { stage: '4. 苏格拉底研讨交锋', chapters: 'Ch1 + Ch10', detail: '召集架构师 / 算法学者 / 成本经理等虚拟视角反诘边界条件，逼出真正盲区。' },
      { stage: '5. 夜间睡眠离线整流', chapters: 'Ch7 + Ch9', detail: '用自测题库检视召回率，定时离线去重消歧、修剪过时规则，把高频操作升阶成新 Skill。' },
    ],
  },
};

export const CH10_TIPS = [
  {
    title: '先问一句：“单 Agent 加好工具能不能搞定？”',
    tag: '克制原则',
    bad: '查天气买票都要硬拆“接待员/分析师/秘书/质检员/总结官”5 个角色互相寒暄吹捧。',
    good: '只有真正撞上“上下文装不下”“需要立场对抗”“互不依赖并行”三类刚需之一时，才拆多 Agent。',
    why: '90% 盲目堆砌的多 Agent 只是用高延迟、翻倍账单和传话失真去掩盖单 Agent 工具设计差。',
  },
  {
    title: '用“提议者-审核者”拆开写与查，并强制至少挑 2 个毛病',
    tag: '打破盲区',
    bad: '让刚写完代码或论文的同一个模型自己说“检查一下有没有问题”，它多半回复“很完善”。',
    good: '派独立上下文的苛刻 Reviewer（只挑刺不代改），且要求列出具体行号与至少 2 处不足，最多互掐 3 轮。',
    why: '分离立场与上下文能打破自恋偏见，强制具体批评则直接堵死偷懒的“认知投降”。',
  },
  {
    title: '多 Agent 之间少聊天，多读写同一个“共享文件系统”',
    tag: '真相底座',
    bad: '靠 A→B→C 连续自然语言转发几千字需求，转到第 3 手早就面目全非。',
    good: '把需求大纲、代码、测试结果和引用表落盘成文件，每个角色只读权威文件、写回受控产物。',
    why: '自然语言聊天存在严重的传话筒衰减；文件系统 + 测试结果才是客观、精确、可回滚的唯一真值。',
  },
  {
    title: '永远给协作网络加上“深度 ≤ 2 + 总预算熔断 + 看门狗”',
    tag: '防失控',
    bad: '允许子 Agent 遇困难自由再派子 Agent，又不设总 Token 与轮次上限。',
    good: '明确最大派生层数、硬性任务预算上限，以及检测反复扯皮/死循环的全局停机机制。',
    why: '分布式 Agent 系统一旦发生递归或扯皮，烧钱速度是单 Agent 的指数倍。',
  },
];

export const CH10_QUOTES = [
  '“不要用多 Agent 的复杂性去掩盖单 Agent 的无能；90% 宣称需要多 Agent 的任务，单 Agent 配好工具就能做得更好。”',
  '“多 Agent 协作的唯一合法理由是：物理上下文隔离、视角认知对抗、以及并行的分治分工。”',
  '“提议者与审核者的分离，是打破大模型自我验证盲区的最优雅工程范式。”',
  '“警惕多 Agent 系统的认知投降——当审核者不假思索地赞同提议者时，群体智能就退化成了群体平庸。”',
];

export const CH10_THINKING = {
  question: '在多 Agent 协同处理复杂工程问题时，为什么“共享文件系统作为唯一真相源”通常比“纯消息聊天”更稳定？',
  answer: '因为自然语言转述天然会丢失细节并产生语义漂移，而文件是所有人都能精确读取和核验的客观锚点。',
  points: [
    { label: '消除传话筒效应', detail: '代码、大纲 `.md`、测试输出和 `.bib` 文件不会因为多转述了两遍就变样，下游直接读源文件即可。' },
    { label: '原生支持并发与回滚', detail: '结合目录分区、锁机制与 Git 版本历史，出冲突也能秒级 diff 定位并回退，远胜翻几百条聊天记录。' },
  ],
};
