/**
 * Structured content & principle tables for Chapter 9: Continual Evolution.
 * Grounded in bojieli/ai-agent-book Ch.9.
 */

export const CH9_TOC = [
  { id: 'ch9-s1', num: '01', label: '轨迹学习信号' },
  { id: 'ch9-s2', num: '02', label: '经验沉淀四级表' },
  { id: 'ch9-s3', num: '03', label: '回归守门防退化' },
  { id: 'ch9-s4', num: '04', label: '睡眠学习离线整流' },
  { id: 'ch9-s5', num: '05', label: '实战技巧与思考' },
];

export const SIGNAL_SOURCES = [
  {
    src: '1. 显式人类纠正',
    example: '“不对，这里的概率是条件概率而非联合概率。”',
    action: '最高信任度，优先提取为知识卡或规则更新候选。',
  },
  {
    src: '2. 环境自动化报错',
    example: 'pdflatex 未定义引用 / Python TypeError / 数据库外键拒绝',
    action: '客观无偏见，反复出现的固定报错直接沉淀成校验脚本。',
  },
  {
    src: '3. 评测差评反馈',
    example: '第 7 章回归集里被判定失败或扣分的轨迹',
    action: '派独立反思角色回溯整条轨迹，定位第一颗出错火花。',
  },
];

export const EVOLUTION_LEVELS_TABLE = [
  {
    id: 'knowledge',
    level: '第 1 级 · 沉淀为知识',
    form: 'FAQ / 排坑笔记 Markdown',
    speed: '秒级生效',
    rollback: '极易（直接改删文件）',
    bestFor: '事实变更、冷门定义、API 新参数说明',
  },
  {
    id: 'instruction',
    level: '第 2 级 · 沉淀为指令',
    form: 'System Prompt 规则 / Skill',
    speed: '分钟级生效',
    rollback: '容易（Git diff 回滚）',
    bestFor: '协作习惯、需求澄清 SOP、防漏步骤提醒',
  },
  {
    id: 'code',
    level: '第 3 级 · 沉淀为程序',
    form: 'Linter / Assert / Python 脚本',
    speed: '小时级生效',
    rollback: '中等（配单元测试）',
    bestFor: '必须 100% 遵守的固定规则（格式校验、金额上限）',
  },
  {
    id: 'weights',
    level: '第 4 级 · 沉淀为参数',
    form: 'LoRA（Low-Rank Adaptation，低秩适配微调） / 全量微调权重',
    speed: '天 / 周级生效',
    rollback: '高（依赖全量评测集）',
    bestFor: '难以言传的深层风格、高阶符号推理与本能',
  },
];

export const LESSON_ROUTING_CASES = [
  { id: 'l1', label: '某位教授已换到新学校', target: 'knowledge', reason: '纯事实变更，写进 Markdown 卡片零风险、秒级生效。' },
  { id: 'l2', label: '需求模糊时模型直接闭门造万字报告', target: 'instruction', reason: '属于协作习惯问题，沉淀成《需求澄清 Skill》：先给 3 项确认再开工。' },
  { id: 'l3', label: '每次投稿都要检查正文引用是否都在 refs.bib', target: 'code', reason: '逻辑 100% 确定，写成 Python 校验脚本又快又零 Token 开销。' },
  { id: 'l4', label: '反复打磨十万次才能练出的排错直觉', target: 'weights', reason: '高频且难以用几句规则说清，积累足量轨迹后再送去后训练。' },
];

export const SLEEP_PHASES_TABLE = [
  {
    phase: '白天 · 在线期（Online）',
    goal: '保速度、保稳定，绝不在线狂改规则',
    ops: '只把有价值的问答片段、报错 Trace 与人类纠偏轻量追加进 inbox_logs/',
  },
  {
    phase: '夜间 · 睡眠期（Offline）',
    goal: '去芜存菁，让系统越睡越轻盈',
    ops: '定时 Cron 离线跑 4 步：① 去重合并 → ② 消解新旧矛盾 → ③ 主动遗忘过期规则 → ④ 高频手工流程升阶成脚本',
  },
];

export const SLEEP_CODE_SAMPLE = `# 个人知识库 / Agent 夜间睡眠整理伪代码
def sleep_learning_job():
    logs = scan_unread_logs("inbox_logs/")
    for log in logs:
        insights = reflect_and_extract(log)
        update_concept_cards(insights)          # 第 1 级：知识层保鲜
        if seen_count(insights.workflow) >= 5:
            draft_check_script(insights)        # 第 2→3 级：高频流程脚本化
    prune_obsolete_rules()                      # 主动遗忘，防规则沼泽
    run_golden_regression_guard()               # 影子回归通过后才合并`;

export const CH9_TIPS = [
  {
    title: '遇到新教训别动不动想微调——按“知识 → 指令 → 程序 → 参数”选最轻层',
    tag: '演进梯队',
    bad: '每次被纠正一个小错误，就想存数据微调，或者全塞进越写越长的 System Prompt。',
    good: '事实写笔记、习惯写 Skill、确定性死规矩直接写 Python 校验脚本，把微调留给最后的深层直觉。',
    why: '能用文件解决的不动权重，能用代码死锁的不求模型自觉——越靠前成本越低、越好审计回滚。',
  },
  {
    title: '把“模糊任务先澄清”沉淀成专属 Skill，防白干万字',
    tag: '高频神技',
    bad: '你说“帮我写个调研报告”，Agent 立刻闷头狂写 8000 字，结果方向全偏。',
    good: '沉淀一条《需求澄清 Skill》：目标边界模糊时禁止直接开工，先列出 3 个维度选择题等你拍板。',
    why: '在起点花 10 秒对齐目标，胜过在终点返工重来 1 小时；这就是最高 ROI（投入产出比）的元能力沉淀。',
  },
  {
    title: '严禁 Agent 在线热改自己的核心规则，必须过“回归守门员”',
    tag: '防漂移',
    bad: '每次报错就自动把临时补丁写进生产 Prompt，结果修好 1 个边缘特例、搞崩 3 个老任务。',
    good: '所有自进化修改先留在影子分支，跑完历史黄金评测集全部通过并留版本号后才允许合并。',
    why: '无约束的自修改极易过拟合单次错误，甚至遭遇提示词投毒造成灾难性退化。',
  },
  {
    title: '给知识库加“主动遗忘”机制，别让它沦为数字沼泽',
    tag: '睡眠整理',
    bad: '笔记与规则只增不减，半年后新旧结论互相打架，连搜出来的答案都前后矛盾。',
    good: '像大脑睡眠一样定期离线去重、用新结论覆盖旧观点、删掉已被淘汰的临时规避规则。',
    why: '高质量知识库的秘密不是“存了多少”，而是“随时保持低噪声、无冲突、可检索”。',
  },
];

export const CH9_QUOTES = [
  '“聪明的系统不是永不犯错的系统，而是从不在同一个坑里跌倒两次的系统。”',
  '“能用知识解决的不用指令，能用代码解决的不用模型，能用参数沉淀的留给最深层次的直觉。”',
  '“睡眠是智慧的过滤器：没有主动遗忘与整理的知识库，最终会沦为无法检索的数字沼泽。”',
];

export const CH9_THINKING = {
  question: '允许 Agent 自主提炼并修改自身规则（Prompt / Skill）时，最核心的安全防范机制是什么？',
  answer: '答案是“影子沙箱验证 + 黄金回归测试集守门（Benchmark Guard）+ 版本一键回滚”。',
  points: [
    { label: '先验证后上线', detail: '任何自改写规则都严禁直接热更新生产环境，必须证明既修了新缺陷，又对历史基准集 100% 不退化。' },
    { label: '保留人类拍板权', detail: '涉及安全红线、权限和核心业务规则的变更，必须经过人类审核并通过 Git 留下清晰变更记录。' },
  ],
};
