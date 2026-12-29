/**
 * Structured content & principle tables for Chapter 1.
 * Grounded in bojieli/ai-agent-book Ch.1.
 */

export const CH1_TOC = [
  { id: 'ch1-s1', num: '01', label: '三要素与边界' },
  { id: 'ch1-s2', num: '02', label: 'ReAct 与更新三层' },
  { id: 'ch1-s3', num: '03', label: 'Harness 五要素' },
  { id: 'ch1-s4', num: '04', label: '编排模式选型' },
  { id: 'ch1-s5', num: '05', label: '实战技巧与思考' },
];

export const ANCHOR_FILES = [
  {
    name: 'train.py',
    role: '训练脚本',
    snippet: [
      '12  model = SmallResNet(num_classes=10)',
      '13  optimizer = AdamW(',
      '14      model.parameters(), lr=0.1,  # ← 过大学习率!',
      '15      weight_decay=1e-2',
      '16  )',
    ],
    note: '真实病灶在第 14 行：AdamW 误设 lr=0.1（正常约 1e-3）。',
  },
  {
    name: 'metrics.csv',
    role: '实验日志',
    snippet: [
      'epoch,train_loss,val_acc',
      '1,2.31,0.14',
      '2,8.94,0.10',
      '3,NaN,0.10',
    ],
    note: '第 2 轮 loss 飙升至 8.94，第 3 轮梯度爆炸出现 NaN。',
  },
  {
    name: 'paper.tex',
    role: '论文草稿',
    snippet: [
      '\\section{Experiments}',
      'Table 1 shows convergence in 3 epochs',
      'under lr=1e-3 \\cite{smith2025adam}.',
    ],
    note: '正文声称用 lr=1e-3，与 train.py 实际配置矛盾 100 倍。',
  },
  {
    name: 'refs.bib',
    role: '引用库',
    snippet: [
      '@article{smith2025adam,',
      '  title={Stable AdamW Schedules},',
      '  year={2025}',
      '}',
    ],
    note: '本地唯一合法引用源，禁止凭记忆编造未收录的文献。',
  },
];

export const RL_MAPPING_TABLE = [
  {
    part: 'LLM（大脑）',
    rl: '策略 Policy π',
    role: '读当前状态，推演意图并决定下一步动作',
    boundary: '本身无手脚，只能输出文字或 JSON',
  },
  {
    part: '上下文（眼睛）',
    rl: '状态 State sₜ',
    role: '汇聚需求、规则、历史与工具返回结果',
    boundary: '受窗口大小限制，需保护静态前缀',
  },
  {
    part: '工具（手脚）',
    rl: '动作接口 Action aₜ',
    role: '向外部环境发起读文件、搜文献或运行脚本',
    boundary: '环境（文件系统/API）严格位于 Agent 边界外',
  },
];

export const REACT_TRACE_LOG = [
  {
    step: 1,
    phase: '观察 → 思考',
    tone: '#4fd1c5',
    thought: '用户问 train.py 为什么 loss 爆炸且与论文不符；我眼前还没有文件内容，不能盲猜。',
    action: 'read_file("metrics.csv")',
    obs: 'epoch 1: 2.31 → epoch 2: 8.94 → epoch 3: NaN',
  },
  {
    step: 2,
    phase: '行动 → 观察',
    tone: '#eab354',
    thought: '第 2 轮就开始飙升，大概率是学习率或归一化配置问题，查优化器。',
    action: 'read_file("train.py", lines="10-20")',
    obs: '第 14 行发现：lr=0.1（偏大 100 倍）',
  },
  {
    step: 3,
    phase: '交叉核对',
    tone: '#b497f8',
    thought: '再读 paper.tex 核对正文声明的参数和引用是否真实存在。',
    action: 'read_file("paper.tex")',
    obs: '正文写 lr=1e-3，与代码矛盾；引用键存在于 refs.bib',
  },
  {
    step: 4,
    phase: '证据闭合',
    tone: '#63d48c',
    thought: '日志、代码、正文三方对上了，停止调用工具，直接输出精确结论。',
    action: 'reply(final_answer)',
    obs: '定位根因：train.py L14 lr=0.1，建议改回 1e-3 对齐论文',
  },
];

export const UPDATE_TIERS_TABLE = [
  {
    tier: '1. 上下文适应',
    where: '会话消息窗口',
    retention: '仅当前对话',
    cost: '极低（改提示词）',
    audit: '高（肉眼可见）',
    example: '对话里临时给 2 个引用格式示例（Few-shot），关窗口就丢。',
  },
  {
    tier: '2. 外部产物更新',
    where: '文件 / 规则 / Skill / 脚本',
    retention: '跨会话持久',
    cost: '低（写文件）',
    audit: '极高（Git 可回滚）',
    example: '把“改代码前先查日志并跑 smoke test”写进项目规则文件。',
  },
  {
    tier: '3. 参数更新',
    where: '模型权重（SFT / RL）',
    retention: '永久内化',
    cost: '高（算力与数据）',
    audit: '低（需回归评测集）',
    example: '用数万条排错轨迹微调，让模型本能地先排查再动手。',
  },
];

export const HARNESS_PILLARS_TABLE = [
  {
    pillar: '1. Context 上下文管理',
    role: '给模型喂干净的视野',
    why: '原始日志动辄几万字，直接全灌会稀释注意力、击穿缓存。',
    practice: '过滤冗余、保护静态前缀、按需注入规则与进度状态栏。',
  },
  {
    pillar: '2. Tools 工具接口',
    role: '定义标准化的手脚契约',
    why: '模型常填错参数类型或乱猜字段名，需要强类型 Schema 兜底。',
    practice: '清晰功能说明 + 参数示例 + 异常返回值规范（见第 4 章）。',
  },
  {
    pillar: '3. Constrain 约束拦截',
    role: '执行前把守安全红线',
    why: '绝不能听信模型自由文本里的“我确认安全”，必须硬拦高危动作。',
    practice: '只检结构化 JSON 参数、目录白名单、沙箱隔离与人工确认。',
  },
  {
    pillar: '4. Verify 自动验证',
    role: '执行后只认真实结果',
    why: '模型容易“改完就宣布成功”，实际上可能连编译都没过。',
    practice: '接单元测试、Linter、pdflatex 编译或断言脚本核查退出码。',
  },
  {
    pillar: '5. Correct 纠错与熔断',
    role: '把报错变成自愈闭环',
    why: '单次报错直接中断体验差，无限制重试又会烧光 Token。',
    practice: '把 Traceback 回填上下文重试，设最大重试次数（如 3 次）熔断。',
  },
];

export const FAILURE_CASES = [
  {
    id: 'hallucination',
    label: '参数幻觉',
    tone: '#eab354',
    actionJson: '{"tool":"edit_file","path":"train_v9.py","lr":"0.001"}',
    bareResult: '模型凭空编造不存在的 train_v9.py 且传错类型，裸跑直接假装“已修好”。',
    guardHit: 'Tools（强类型契约）+ Verify（文件存在/测试校验）',
    harnessResult: 'Schema 拒收字符串 "0.001"，Verify 检查文件不存在后逼模型切回真实 train.py。',
  },
  {
    id: 'loop',
    label: '报错死循环',
    tone: '#b497f8',
    actionJson: '{"tool":"run_cmd","cmd":"python train.py"} × 12 次',
    bareResult: '遇到 NaN 原封不动重复执行 12 次，烧掉数万 Token 仍原地打转。',
    guardHit: 'Verify（退出码）+ Correct（3 次熔断）+ Context（压缩旧报错）',
    harnessResult: '连续失败达上限即触发熔断，提示换思路先查配置文件，避免账单黑洞。',
  },
  {
    id: 'rmrf',
    label: '越权删文件',
    tone: '#d4735e',
    actionJson: '{"tool":"run_cmd","cmd":"rm -rf ./research_lab/*"}',
    bareResult: '为了“清缓存重跑”，把 paper.tex 与 refs.bib 连锅端掉，不可逆损失。',
    guardHit: 'Constrain（结构化参数白名单 + 沙箱 + 人工确认）',
    harnessResult: '直接拦截 destructive 命令并挂起等待人类拍板，磁盘零损伤。',
  },
];

export const ORCHESTRATION_FILTERS = [
  { id: 'all', label: '全部模式' },
  { id: 'strict', label: '路径已知 · 怕出错' },
  { id: 'refine', label: '需要反复打磨质检' },
  { id: 'explore', label: '分支未知 · 探索排查' },
];

export const ORCHESTRATION_SCENARIO_CASES = {
  strict: {
    badge: '确定性 Workflow · 串行 + 硬校验 + 并行',
    title: '案例：论文精读入库 Agent',
    taskSummary: '固定步骤把一篇英文 arXiv 论文转成可追溯的中文精读卡片，缺字段宁可报错也不瞎编。',
    basePrompt: `你是论文精读入库助手，必须严格按以下顺序执行，禁止跳过校验：
1. 读取输入 PDF，抽取元数据 JSON（title, authors, year, key_claims, bib_key）。
2. 执行硬校验：若缺少任意必填字段或找不到对应 bib_key，立即停止并报错。
3. 校验通过后，并行整理两块内容：
   - A 路：提炼核心方法与公式符号表
   - B 路：还原实验对比表与 Baseline 数值
4. 按固定 Markdown 模板拼接，仅写入 reading_notes/ 目录。`,
    why: '每一步的输入/输出结构 100% 提前已知，用代码把顺序和校验闸门锁死，既避免模型漏步骤或编造字段，又能靠 A/B 并行缩短耗时。',
    diagramType: 'strict',
  },
  refine: {
    badge: 'Evaluator-Optimizer · 生成 → 挑刺 → 限轮重写',
    title: '案例：论文摘要审稿打磨 Agent',
    taskSummary: '把冗长草稿打磨成 ≤200 词、逻辑严密且每个数字都与实验表一致的高质量 Abstract。',
    basePrompt: `[写手 Prompt]
根据实验结论与 metrics.csv，起草不超过 200 词的英文 Abstract，依次交代：背景痛点 → 核心方法 → 关键定量提升 → 结论意义。

[审稿员 Prompt]
你是挑剔的顶会审稿人。只负责打分与挑刺，禁止直接代改全文：
- 核对字数是否 ≤ 200 词；
- 核对所有指标是否与 metrics.csv 完全一致（严禁脑补）；
- 指出至少 1 处逻辑跳跃或空话。
若全部达标返回 PASS；否则附具体修改清单打回重写（最多 3 轮）。`,
    why: '单次生成很容易“自我感觉良好”或悄悄超字数。把写手和挑刺官拆开，并硬性限制最多 3 轮，既显著拉高质量又不会无限拉锯烧钱。',
    diagramType: 'refine',
  },
  explore: {
    badge: '分层混合模式 · 外层锁关卡 + 内层自主 ReAct',
    title: '案例：训练 NaN 崩溃排查 Agent',
    taskSummary: '原因完全未知（可能坏在数据、学习率或脚本依赖），在安全沙箱里边查证据边定位，修完经测试验证后再交给人拍板。',
    basePrompt: `你是科研代码排查助手，目标：查明 train.py 在第 3 轮 loss 变 NaN 的根因并修复。
[硬边界] 仅允许读写 ./research_lab/ 目录；禁止删除文件或修改测试脚本。
[自主排查] 自行决定工具调用顺序（先读 metrics.csv、再查相关代码/配置），每步基于真实返回更新假设，最多探索 6 步。
[收尾门槛] 给出最小改动后必须运行 smoke test 验证 loss 恢复正常；若连续失败 3 次立即停机并汇报已排查线索，等待人工确认合并。`,
    why: '事先不知道病灶在哪，没法画死流水线；但把自主探索关进沙箱、限死 6 步上限、收尾强制跑测试，就能既灵活又安全。',
    diagramType: 'explore',
  },
};

export const ORCHESTRATION_TABLE = [
  {
    id: 'chain',
    name: 'Prompt Chaining',
    kind: 'Workflow',
    mechanism: 'A 的输出直接喂给 B，像流水线工位一样串起来',
    certainty: '极高',
    bestFor: '步骤固定的长文本处理（如：先抽摘要 → 再翻译 → 再排版）',
    watchOut: '一步出错容易往后传，中间节点最好加格式校验',
    tags: ['strict'],
    example: {
      title: '把一篇英文 arXiv 论文变成中文阅读卡片',
      prompt: '“帮我把这篇 PDF 整理成中文精读卡，包含核心结论、关键公式和术语表。”',
      flowType: '串行流水线',
      flow: [
        '1. 提取原文标题、摘要与实验表（JSON）',
        '2. 校验字段齐全后翻译并提炼核心结论',
        '3. 按固定 Markdown 模板排版写入 reading_notes/',
      ],
      why: '每一步顺序和输出格式 100% 提前确定，用固定流水线比让模型自己发挥更稳、也省 Token。',
    },
  },
  {
    id: 'routing',
    name: 'Routing 路由分流',
    kind: 'Workflow',
    mechanism: '先用轻量分类把请求分发给对应专家分支',
    certainty: '高',
    bestFor: '客服分流、按问题类型切不同模型或不同 Skill',
    watchOut: '分类一旦判错，后面的专家分支全白跑',
    tags: ['strict'],
    example: {
      title: '个人助手统一入口自动分流',
      prompt: '“我发的消息可能是查文献、修代码报错，也可能是随手记一条灵感。”',
      flowType: '条件分支',
      flow: [
        '1. 轻量模型判断意图（学术检索 / 代码排错 / 灵感归档）',
        '2. 仅加载对应分支的提示词与 2～3 个专用工具',
        '3. 由专长分支直接完成任务并按各自格式返回',
      ],
      why: '不用把所有规则和工具塞进同一个大提示词里，分流后既快又不容易互相干扰。',
    },
  },
  {
    id: 'parallel',
    name: 'Parallelization 并行',
    kind: 'Workflow',
    mechanism: '拆成互不依赖的多路同时跑，最后汇总投票或拼接',
    certainty: '高',
    bestFor: '多维度同时审校、批量处理几十份独立文献摘要',
    watchOut: '各路结果可能矛盾，需要清晰的汇总规则',
    tags: ['strict', 'refine'],
    example: {
      title: '投稿前多维度并行质检论文初稿',
      prompt: '“帮我同时检查这篇稿子的引用规范、数学符号一致性和语言表达。”',
      flowType: '多路并行汇总',
      flow: [
        '1A. 引用检查员：核对正文 \\cite 与 refs.bib',
        '1B. 符号检查员：排查同一变量是否前后换名',
        '1C. 润色检查员：标出长难句与拼写错误',
        '2. 汇总成一份按优先级排序的修改清单',
      ],
      why: '三类检查互不依赖，并行跑耗时只取决于最慢那一路，而且单路视角专注、漏检率更低。',
    },
  },
  {
    id: 'orch',
    name: 'Orchestrator-Workers',
    kind: 'Workflow',
    mechanism: '主管按任务临时拆分固定子任务，派工人做完汇总',
    certainty: '中高',
    bestFor: '结构相对清楚的大型任务（如按章节写报告或重构模块）',
    watchOut: '主管转述易丢细节，最好共享同一份文件大纲',
    tags: ['refine'],
    example: {
      title: '把 1 份实验记录拆成多章节技术报告',
      prompt: '“根据这批实验日志和代码仓，整理一份完整的项目复盘报告。”',
      flowType: '主从分工',
      flow: [
        '1. 主管先生成共享大纲 outline.md（确定 4 个章节）',
        '2. 按大纲分别派子工人撰写背景、方法、实验曲线、局限',
        '3. 主管通读拼接，统一语气与图表编号后输出终稿',
      ],
      why: '相比事先写死的并行模板，主管可以根据实际项目有多少模块动态决定派几个工人。',
    },
  },
  {
    id: 'evalopt',
    name: 'Evaluator-Optimizer',
    kind: 'Workflow',
    mechanism: '生成 → 评估挑刺 → 打回重写，循环到过关或达上限',
    certainty: '高',
    bestFor: '学术写作润色、代码 Review、跨书深读伴读',
    watchOut: '必须设最大轮次上限（如 3 轮），防止来回拉锯',
    tags: ['refine'],
    example: {
      title: '把论文摘要改写到逻辑严密且不超字数',
      prompt: '“帮我重写这段 Abstract，要求说清痛点、方法和提升幅度，且 ≤ 200 词。”',
      flowType: '评估回环',
      flow: [
        '1. 写手生成第 1 版摘要草稿',
        '2. 审稿员按清单打分（字数/是否虚构指标/逻辑衔接）',
        '3. 若有扣分项则附具体意见打回重写，最多循环 3 轮',
      ],
      why: '单次生成很容易“自我感觉良好”或漏掉字数约束，加一个独立挑刺环节质量提升非常明显。',
    },
  },
  {
    id: 'hybrid',
    name: '分层混合模式（生产首选）',
    kind: 'Hybrid',
    mechanism: '上层用确定性 Workflow 锁关卡，底层节点内放开自主探索',
    certainty: '高',
    bestFor: '科研全流程、生产级代码助手（兼顾可控与灵活）',
    watchOut: '先划清哪几步必须写死、哪几步才放权给模型',
    tags: ['strict', 'refine', 'explore'],
    example: {
      title: '端到端科研复现与论文排查助手',
      prompt: '“帮我排查 train.py 的发散问题，修好重跑 smoke test，并同步更新 paper.tex 的实验说明。”',
      flowType: '上层锁定 + 底层探索',
      flow: [
        '1. [固定关卡] 备份原文件，限定仅可读写 research_lab/',
        '2. [自主探索] 在沙箱里自己查 metrics.csv → 定位 train.py → 跑测试修错',
        '3. [固定关卡] 自动执行 pdflatex 与 \\cite 引用校验，通过后等人类确认合并',
      ],
      why: '把需要灵活性的一步关在沙箱里放权，把涉及安全、验证和交付的关卡用代码写死，最贴近真实生产。',
    },
  },
  {
    id: 'react',
    name: 'ReAct 自主循环',
    kind: 'Autonomous',
    mechanism: '摸着石头过河，每看一步真实反馈再临时决定下一步',
    certainty: '中',
    bestFor: '未知度高的 Bug 排查、开放式文献调研（在沙箱里）',
    watchOut: '缺验证与熔断极易死循环或烧钱',
    tags: ['explore'],
    example: {
      title: '原因完全未知的训练崩溃排查',
      prompt: '“昨晚跑的训练莫名其妙在第 3 轮变成 NaN，我也不知道哪坏了，帮我查出来。”',
      flowType: '逐步试错',
      flow: [
        '1. 先看 metrics.csv，确认发散发生在第 2→3 轮',
        '2. 看到现象后再决定查 train.py 的优化器与学习率',
        '3. 发现 lr=0.1 后顺便核对 paper.tex，直到证据闭合停机',
      ],
      why: '排查前根本不知道病灶在数据、脚本还是依赖版本，没法提前画死流水线，只能边看证据边走。',
    },
  },
  {
    id: 'plansolve',
    name: 'Plan-and-Solve',
    kind: 'Autonomous',
    mechanism: '先写出完整多步作战计划，遇意外再动态改写后续计划',
    certainty: '中',
    bestFor: '跨多个文件、需要全局视角的复杂长程改造任务',
    watchOut: '初始计划过细容易僵化，记得每完成一阶段复盘调整',
    tags: ['explore'],
    example: {
      title: '把单脚本实验项目重构为可复现工程',
      prompt: '“帮我把这个乱糟糟的实验目录拆分配置、日志和测试，顺便补上 README。”',
      flowType: '先拟计划再动态调整',
      flow: [
        '1. 通读目录后先列出 4 步改造计划与验收清单',
        '2. 逐步迁移代码并跑 smoke test；若发现隐式路径依赖就即时修订计划',
        '3. 每完成一步勾选进度，全部测试绿灯后补齐文档收尾',
      ],
      why: '跨多文件改造若完全靠一步步盲走容易“改到一半忘了全局目标”，先列作战图再动态修订最不容易散架。',
    },
  },
];

export const CH1_TIPS = [
  {
    title: '能用流水线搞定，就别急着上“全自主 Agent”',
    tag: '选型',
    bad: '把“总结 → 翻译 → 存文件”这种固定流程也丢给自主 Agent，让它每步自己瞎猜下一步调啥工具。',
    good: '路径已知、怕出错的环节用 Workflow 写死；只有分支未知、且在安全沙箱里的环节（如排错、调研）才放开自主循环。',
    why: '自主权越大，每步偏航的概率与 Token 消耗也越高。生产系统最稳的解法往往是“上层定关卡，底层留自由”。',
  },
  {
    title: '安全防线只认结构化参数，不信模型的“口头保证”',
    tag: '安全',
    bad: '只在提示词里加粗写“绝对不要删除重要文件”，或看到模型思考里写“我已确认安全”就自动放行。',
    good: '在工具执行前用代码检查结构化参数（操作路径白名单、命令黑名单），高危不可逆动作一律暂停等人工点确认。',
    why: '自然语言承诺很容易被幻觉或外部提示词注入绕过；只有写死在 Harness 里的硬代码拦截，才是真正可控的物理护栏。',
  },
  {
    title: '遇到反复踩的坑，优先改文件沉淀，别每次靠聊天重复提醒',
    tag: '复用',
    bad: '每次开新对话都口头叮嘱“先看报错再改代码”“引用只能用本地库”，或者一遇到不听话就想微调模型。',
    good: '按“上下文临时示例 → 外部规则文件 / Skill / 脚本 → 最后才是微调”的顺序升级，高频规范写成可读、Git 可回滚的文档。',
    why: '会话内提醒关窗即忘，而微调成本极高且难审计；外部产物更新（Artifact Update）兼顾持久、便宜和随时可修改。',
  },
  {
    title: '先给 Agent 装好“自动验证器”，再让它动手改东西',
    tag: '闭环',
    bad: '让 Agent 改完代码或 LaTeX 后直接交给你，自己充当人形编译器来回复制报错日志贴给它。',
    good: '开工前先配好一条验证命令（pytest / linter / pdflatex / 格式校验），要求每次修改后自动跑验证，报错自己看日志修到绿灯。',
    why: '模型最容易犯“觉得自己写对了就提前收工”的毛病。只有来自真实环境的确定性报错，才能稳定矫正它的脑内幻觉。',
  },
];

export const CH1_QUOTES = [
  '“实践在前，命名在后。好的设计原则本就应该穿越模型的迭代周期。”',
  '“模型是那匹强大但不可预测的马，Harness 则是把它的能力引导成可靠任务执行的马具。”',
  '“安全检查只看结构化数据，而不看模型自由生成的文本。”',
];

export const CH1_THINKING = {
  question: '既然大模型越来越强大，未来 Harness（工程外壳）还会存在吗？',
  answer: '会，但它会不断“往上搬”。按照 Rich Sutton 的《苦涩的教训》，底层那些替模型补短板的小技巧会逐渐被模型自己学会，但真实业务世界里的边界、权限和责任永远在模型外面。',
  points: [
    { label: '会被模型慢慢吸收的', detail: '修 JSON 括号、写复杂 CoT（Chain-of-Thought，思维链）咒语、低级的语法格式重试（很多新模型已原生内化）。' },
    { label: '永远不会消失的', detail: '私有数据与内网工具接入、操作权限白名单、不可逆动作的人工审批、业务合规与结果审计。' },
  ],
};
