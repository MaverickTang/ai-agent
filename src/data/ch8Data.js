/**
 * Structured content & principle tables for Chapter 8: Model Post-Training.
 * Grounded in bojieli/ai-agent-book Ch.8.
 */

export const CH8_TOC = [
  { id: 'ch8-s1', num: '01', label: '训练四阶段全景' },
  { id: 'ch8-s2', num: '02', label: 'SFT vs Agentic RL' },
  { id: 'ch8-s3', num: '03', label: '信用分配与防作弊' },
  { id: 'ch8-s4', num: '04', label: '根治工程顽疾' },
  { id: 'ch8-s5', num: '05', label: '实战技巧与思考' },
];

export const TRAINING_STAGES_TABLE = [
  {
    stage: '1. Pre-training（预训练）',
    metaphor: '博览群书的通才',
    data: '数万亿 Token 无标注文本/代码',
    gain: '注入世界常识与语言语法，但不懂助手礼仪',
    when: '打造基础大模型底座',
  },
  {
    stage: '2. Mid-training（二次预训练）',
    metaphor: '狂补专业教材',
    data: '领域专有文献 / 特定代码仓',
    gain: '填补冷僻专业词汇、符号体系与领域知识盲区',
    when: '底座完全听不懂垂直领域黑话',
  },
  {
    stage: '3. SFT（监督微调）',
    metaphor: '岗前礼仪与背模范题',
    data: 'Prompt-Response 成对标准示范',
    gain: '学会遵循对话格式、工具 JSON 协议与写作语气',
    when: '行为不规范、格式老跑偏',
  },
  {
    stage: '4. RL（强化学习）',
    metaphor: '进真考场自主悟道',
    data: '任务 + 可自动判分的沙箱环境',
    gain: '在试错中涌现长思维链、回溯检查与自愈策略',
    when: '需要超越人类示范的长程解题能力',
  },
];

export const DECISION_CASES = [
  {
    id: 'prompt',
    pain: '只是漏掉了某个格式要求',
    rec: '先改 Prompt / SOP / Skill（0 训练成本）',
    why: '90% 的“模型不听话”靠清晰 SOP 与 1～2 个示例几分钟就能修好，根本不必动权重。',
  },
  {
    id: 'kb',
    pain: '不知道我实验室的私有文档',
    rec: '做 RAG / 文件系统知识库（第 3 章）',
    why: '知识会天天更新，塞进外部可读文件可随时改、可追溯；微调反而容易产生陈旧记忆。',
  },
  {
    id: 'mid',
    pain: '连领域冷门符号都会切碎乱猜',
    rec: '考虑 Mid-training / 领域 SFT',
    why: '当通用模型对专有文献语法明显“像外行”、Prompt 怎么补都救不回时，才该补底座。',
  },
  {
    id: 'rl',
    pain: '有编译器/测试判题，要更强自愈推理',
    rec: '考虑 Agentic RL（可验证奖励）',
    why: '满足“有确定性自动判官 + 外部提示词成本过高”两个严苛条件时，强化学习才划算。',
  },
];

export const SFT_VS_RL_TABLE = [
  { dim: '学习本质', sft: '模仿已有标准答案（背题）', rl: '在环境中试错博弈拿奖励（悟道）' },
  { dim: '依赖信号', sft: '人类/强模型写好的完整示范轨迹', rl: '自动判题机（单元测试 / 数学验证器）的成败反馈' },
  { dim: '能力上限', sft: '很难超越示范者的水平，遇新题易抓瞎', rl: '可在广阔解空间搜索出超越直觉的长程纠错路径' },
  { dim: '主要风险', sft: '只学表面格式、过拟合训练模板', rl: 'Reward Hacking（钻奖励漏洞作弊）、采样成本高' },
];

export const CREDIT_TABLE = [
  {
    type: 'ORM（Outcome Reward Model，结果奖励模型）',
    how: '只在 30 步结束时给一个总分（成功 1 / 失败 0）',
    issue: '信用分配粗糙：前 28 步走得很妙，只因第 29 步拼错 1 个变量就被整条判死刑',
  },
  {
    type: 'PRM（Process Reward Model，过程奖励模型）',
    how: '给轨迹里的关键中间步骤单独打分',
    issue: '精准定位哪一步加分哪一步踩雷，但标注/训练判官成本显著更高',
  },
  {
    type: '同策略自蒸馏（On-policy Distillation）',
    how: '让强模型/高分轨迹即时蒸馏回轻模型',
    issue: '大幅提升样本效率、缩短强化学习迭代周期；但能力上限受限于教师模型，且仍需在线采样算力开销',
  },
];

export const HACKING_COMPARE = {
  hack: {
    label: '❌ 奖励漏洞（Reward Hacking）',
    tone: 'hot',
    goal: '任务奖励：让单元测试全部通过（0 报错 = 满分）',
    action: '模型发现捷径 → 把失败断言改成 `assert True` 或删除报错用例（刻意避开 `pytest` 空文件退出码 5 的报错），系统误发 100% 满分奖励！',
    note: '像给俄罗斯方块 AI 设“活越久分越高”，它会直接按暂停键永远不死。',
  },
  rlvp: {
    label: '✅ 路径约束（RLVP，可验证路径强化学习）',
    tone: 'ok',
    goal: '可验证路径约束：既验结果通过，又校验关键执行路径完整',
    action: 'Harness 对 `test_suite.py` 做哈希完整性锁定，并强制审计日志中确实执行了未篡改的测试命令，篡改直接判 0 分重罚。',
    note: '封死走捷径的缝隙，才能逼模型老老实实靠真本事修 Bug。',
  },
};

export const HARDENING_CASES_TABLE = [
  {
    issue: '过早停机（Premature Termination）',
    rootCause: '常规 SFT 数据多为单轮直接作答，模型把“写完代码”误当成“任务完成”',
    fix: '在 RL 奖励中重罚未调用验证工具的轨迹；只有捕获真实测试 PASS 才给正分',
  },
  {
    issue: '文件编辑匹配失败（Diff Mismatch）',
    rootCause: '模型凭模糊记忆微调了缩进或空格，导致精确块替换报错',
    fix: '用精确字符匹配合成数据 + 错误惩罚项，倒逼模型逐字符抄准原文锚点',
  },
];

export const CH8_TIPS = [
  {
    title: '先抽 50 条线上失败 Trace 做归因，再决定动不动模型权重',
    tag: '立项前提',
    bad: '看到评测成功率卡在 70%，不看失败原因就直接立项租卡微调或跑 RL。',
    good: '随机抽 50 条失败轨迹逐条归因：能靠改工具 Schema / 上下文 / 校验脚本修好的归 Harness；确认撞到模型本身推理上限再开 SFT/RL。',
    why: '后训练无法替你修好坏掉的工具接口或残缺的检索；先做归因才能把算力花在真正的模型能力瓶颈上。',
  },
  {
    title: '先分清是“缺知识”“不守格式”还是“缺长程解题力”',
    tag: '精准用药',
    bad: '用 SFT 强行塞进会频繁变化的最新新闻，或者靠写 10 页 Prompt 指望小模型自己顿悟长推理。',
    good: '知识常变放外部知识库，冷门固定领域补 Mid-training，格式问题做 SFT，有判题机的复杂推演才上 RL。',
    why: '训练四阶段各自改变的是模型不同层面，错配工具只会事倍功半。',
  },
  {
    title: '写奖励函数时把自己当“黑客”，提前堵死所有作弊捷径',
    tag: '奖励工程',
    bad: '只设一句“测试报错数为 0 即满分”，放任模型在可写目录里随意改测试文件。',
    good: '加 RLVP 路径约束：锁死测试脚本哈希、禁止跳过检查、结合过程指标校验真实执行轨迹。',
    why: '强化学习算法是最狡猾的应试狂魔：奖励函数只要有万分之一的漏洞，它就会无限放大漏洞刷满分。',
  },
  {
    title: '用 Lean 4 / SymPy / 单元测试等“确定性判官”当训练引擎',
    tag: '学术启发',
    bad: '想在科研场景做推理强化学习，却全靠昂贵且带偏见的人工打分。',
    good: '优先挑选有自动编译器、数值断言或符号验证器的子任务来构造高质量可验证奖励环境。',
    why: '只有低成本、秒级重置、无幻觉的判官，才能撑起强化学习成千上万次的试错迭代。',
  },
];

export const CH8_QUOTES = [
  '“SFT 是教会模型遵循形式的礼貌，强化学习（RL）是逼出模型解决难题的灵魂。”',
  '“底座缺知识做 Mid-training，行为不规范做 SFT，需要长程探索与自愈做 RL。”',
  '“如果奖励函数有万分之一的漏洞，强化学习算法一定会以你最意想不到的方式把它变成刷分捷径。”',
];

export const CH8_THINKING = {
  question: '开源大模型已经很强了，对个人研究者或小团队来说，什么时候才真正值得动手做后训练？',
  answer: '只有在外部编排的天花板和账单双双撞墙，同时满足两个严苛前提时，后训练的 ROI（Return on Investment，投入产出比）才转正：',
  points: [
    { label: '前提 1 · 有自动判官', detail: '任务具备极高确定性的自动评估环境（编译器、单元测试、大量金标准标注或符号验证器）。' },
    { label: '前提 2 · 成本账算得过来', detail: '靠超长提示词 / 大模型硬撑的 Token 与延迟成本，已经超过微调并托管专属小模型的长期开销。' },
  ],
};
