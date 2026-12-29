/**
 * Structured content & principle tables for Chapter 4: Tool Design & MCP.
 * Grounded in reading_notes/04_工具设计与管理.md.
 */

export const CH4_TOC = [
  { id: 'ch4-s1', num: '01', label: '调用真相与三分类' },
  { id: 'ch4-s2', num: '02', label: '能力形态与描述' },
  { id: 'ch4-s3', num: '03', label: 'MCP 统一插口' },
  { id: 'ch4-s4', num: '04', label: '治理工具爆炸' },
  { id: 'ch4-s5', num: '05', label: '沙箱与人工确认' },
  { id: 'ch4-s6', num: '06', label: '实战技巧与思考' },
];

export const TOOL_CATEGORIES_TABLE = [
  {
    cat: '感知工具（Perception）',
    effect: '只读 · 无副作用',
    examples: 'read_file / grep / arxiv_search / get_time',
    policy: '放开权限，允许模型自主高频调用重试',
  },
  {
    cat: '执行工具（Action）',
    effect: '会改状态 · 高风险',
    examples: 'write_file / bash_exec / send_email / pay',
    policy: '代码进沙箱、目录设白名单；不可逆动作必触发人工确认',
  },
  {
    cat: '协作工具（Collaboration）',
    effect: '跨角色通信 / 派生',
    examples: 'ask_user / invoke_subagent / send_message',
    policy: '限制最大派生深度（如 ≤2 层）与重试次数，防扯皮与递归爆炸',
  },
];

export const TOOL_FORMS_TABLE = [
  {
    form: '专用工具（Specialized）',
    how: '封装单一明确函数，如 `get_paper(arxiv_id)`',
    pros: '参数受控、校验严密、不易误操作',
    cons: '每加一个小需求就要开发维护新接口',
    bestFor: '高频、强业务规则、高风险写入动作',
  },
  {
    form: '通用解释器（General）',
    how: '暴露受限的 Python / Bash 执行器',
    pros: '一段脚本串起“读取 → 清洗 → 统计 → 绘图”，轮次与 Token 大减',
    cons: '自由度过高，必须关进严格隔离沙箱',
    bestFor: '数据分析、格式转换、科研绘图与文件批处理',
  },
  {
    form: 'Skill（领域能力单元）',
    how: '把 SOP 文档 + 配套脚本模板打包成独立目录',
    pros: '兼顾专用流程稳定性与通用脚本的灵活度',
    cons: '需要清晰的触发摘要方便模型按需加载',
    bestFor: '多步骤高频套路（如生成 IEEE 表格 / 论文审校）',
  },
];

export const DOCSTRING_COMPARE = {
  bad: {
    label: '❌ 含糊的工具描述（模型频频填错）',
    note: '没说清什么时候不该用、日期该传什么格式、报错时返回啥，模型全靠猜。',
    code: `def search_papers(q, date):
    """搜索论文。"""`,
  },
  good: {
    label: '✅ 生产级工具描述（给模型看的契约）',
    note: '写清用途 + 反例排除 + 参数格式示例 + 失败结构，填参准确率肉眼可见飙升。',
    code: `def search_papers(query: str, since_date: str, max_results: int = 5):
    """在 arXiv 与 Semantic Scholar 按关键词检索最新论文。
    何时不用：查询本地已有 PDF 批注时请改用 read_note，不要联网重复查。
    参数示例：
      - query: "agentic reinforcement learning"（优先英文专业词）
      - since_date: "YYYY-MM-DD" 格式，如 "2025-01-01"（禁传时间戳）
    异常返回：若无结果返回 {"items": [], "hint": "放宽关键词或日期后重试"}。
    """`,
  },
};

export const MCP_PRIMITIVES_TABLE = [
  {
    primitive: 'Resources（资源）',
    nature: '只读数据源',
    examples: '本地 SQLite 记录、Git 仓文件、Zotero 条目列表',
    benefit: '按统一 URI 读取上下文，不产生写入副作用',
  },
  {
    primitive: 'Prompts（提示模板）',
    nature: '可复用工作流模板',
    examples: '“生成论文精读卡”、“PR 安全检查清单”',
    benefit: '服务端集中维护高质量 SOP，客户端一键调用',
  },
  {
    primitive: 'Tools（工具）',
    nature: '可执行动作函数',
    examples: 'search_arxiv、export_bibtex、create_note',
    benefit: '统一 JSON-RPC 描述与调用协议，跨客户端即插即用',
  },
];

export const TOOL_EXPLOSION_COMPARE = {
  router: {
    label: '方案 1：两阶段 Tool Router',
    summary: '先让便宜快速的轻量路由器只看“工具一句话分类清单”，挑出最相关的 2～3 个，再把完整 Schema 挂给主力模型干活。',
    pros: '主力模型视野永远清爽，不会被无关 API 分散注意力。',
    cons: '多一次轻量分类往返；若路由漏选，主力模型就拿不到那个工具。',
  },
  discovery: {
    label: '方案 2：动态主动发现（Tool Search）',
    summary: '主力模型初始只拿 1 个万能工具 `search_tools(query)`；需要时自己从 Tool Hub 搜出目标定义并追加挂载到上下文尾部。',
    pros: '支持成千上万个长尾工具无限扩容，且尾部挂载不破坏头部 KV Cache。',
    cons: '首次调用生僻工具会多出 1 轮搜索往返。',
  },
};

export const PERMISSION_LEVELS_TABLE = [
  {
    level: 'L0 · 只读感知',
    actions: '读文件、搜关键词、查时间、检索文献',
    control: '默认放开（白名单目录内）',
    confirm: '无需确认',
  },
  {
    level: 'L1 · 可逆本地写入',
    actions: '新建草稿笔记、追加日志、生成图表',
    control: '限定工作目录 + Git 可回滚',
    confirm: '通常免确认（或仅提示变更摘要）',
  },
  {
    level: 'L2 · 沙箱代码执行',
    actions: '运行 Python / Bash 脚本做分析与测试',
    control: '容器 / 命名空间隔离 + 禁外网/限时限内存',
    confirm: '越界访问或安装未知包时拦截',
  },
  {
    level: 'L3 · 外部不可逆操作',
    actions: '删库/删文件、发邮件、发消息、转账付款',
    control: '硬编码规则拦停 + 审计留痕',
    confirm: '必须 Human-in-the-Loop 人工点击确认',
  },
];

export const CH4_TIPS = [
  {
    title: '工具描述（Docstring）不是写给编译器看的，是写给模型看的说明书',
    tag: '契约设计',
    bad: '只写一句“查询日期范围”，不给格式示例，也不说跟其他相似工具的区别。',
    good: '明确写清：① 什么时候用 / **什么时候别用**；② 参数格式示例（如 `YYYY-MM-DD`）；③ 失败返回结构与重试建议。',
    why: '模型挑选工具和拼装 JSON 参数时唯一能看到的线索就是 Schema 和描述；少一句示例就多十倍猜错率。',
  },
  {
    title: '别一次给模型 100 个按钮——控制在最相关的 3～5 个',
    tag: '防瘫痪',
    bad: '把所有部门、所有数据库的 120 个 API Schema 全平铺塞进每次请求的头部。',
    good: '高频工具常驻，长尾工具交给两阶段 Tool Router 筛出，或让模型通过 `search_tools` 动态追加到上下文尾部。',
    why: '工具太多不仅挤爆上下文、拉高账单，还会让模型像面对 500 键控制面板一样陷入“决策瘫痪”按错键。',
  },
  {
    title: '读操作放心放开，不可逆写操作必须“弹窗等人点确认”',
    tag: '权限红线',
    bad: '图省事开一个“全权限免确认”模式，把读文献和删本地目录放在同一档权限里。',
    good: '按“感知只读放开 → 本地可逆限目录 → 代码进沙箱 → 不可逆操作人工确认”四级分层治理。',
    why: '只读调用错 100 次也零损失；而删库、发信、付款错 1 次就无法挽回，不能赌模型永远不出错。',
  },
  {
    title: '跨客户端复用工具直接用 MCP，别给每个软件重复造插件',
    tag: '生态解耦',
    bad: '分别给 IDE、桌面聊天客户端和自己的 Python 脚本各写一套 Zotero 适配代码。',
    good: '做一次标准 MCP Server（暴露 Resources / Prompts / Tools），任意支持 MCP 的宿主插上就能用。',
    why: '统一协议把 M 个宿主 × N 个工具的 M×N 维护泥潭降为 M + N，是长期省力最明显的架构决策。',
  },
];

export const CH4_QUOTES = [
  '“工具定义是模型理解外部环境的眼睛；参数 Schema 是模型与世界签订的契约。”',
  '“不要试图把所有工具塞给大模型；优秀的架构师懂得用 Skill 包装工具，用工具路由器（Router）治理工具海啸。”',
  '“通用代码解释器给予了 Agent 创造奇迹的自由，而严密的沙箱与权限控制确保了自由不至于变为灾难。”',
];

export const CH4_THINKING = {
  question: '在长流程复杂任务里，为什么优先暴露“受限通用代码解释器（Python/Bash）”，而不是逐一封装几十个专用 API？',
  answer: '核心差异在于“多步组合的往返成本”。用专用工具拼接流程，每调一步都得回大模型重新思考一次，延迟和 Token 成倍累加。',
  points: [
    { label: '脚本一步到位', detail: '模型写一段 20 行 Python，就能在沙箱里毫秒级串起“读文件 → 过滤 → 统计 → 绘图保存”，大幅减少上下文膨胀。' },
    { label: '前提条件', detail: '通用自由必须以隔离沙箱为前提；对转账、删库、发信等强业务红线操作，依然必须退回参数受限的专用工具。' },
  ],
};
