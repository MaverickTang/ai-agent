/**
 * Structured content & exact helpers for Chapter 7: Evaluation & Observability.
 * Grounded in bojieli/ai-agent-book Ch.7.
 */

export const CH7_TOC = [
  { id: 'ch7-s1', num: '01', label: 'Pass@k vs Pass^k' },
  { id: 'ch7-s2', num: '02', label: '裁判偏见与治理' },
  { id: 'ch7-s3', num: '03', label: '轨迹前缀回归' },
  { id: 'ch7-s4', num: '04', label: '消融与可观测性' },
  { id: 'ch7-s5', num: '05', label: '实战技巧与思考' },
];

export function calcPassPowK(p, k) {
  return Math.pow(p, k);
}

export function calcPassAtKApprox(p, k) {
  return 1 - Math.pow(1 - p, k);
}

export const PASS_PRESETS = [
  { p: 0.8, label: '单次 80%（看着不低）' },
  { p: 0.9, label: '单次 90%（常规水平）' },
  { p: 0.99, label: '单次 99%（严苛工程）' },
];

export const JUDGE_BIASES_TABLE = [
  {
    bias: '位置偏差（Position Bias）',
    symptom: '对比 A/B 两个方案时，裁判更爱给排在前面的选项打高分',
    fix: '交换 A/B 顺序双向各评一次，取平均分或一致判词',
  },
  {
    bias: '长度偏差（Verbosity Bias）',
    symptom: '内容差不多，但写得越长、排版越华丽的回答往往得分越高',
    fix: '制定细粒度评分量表（Rubric），扣减无关废话分并限制篇幅',
  },
  {
    bias: '自恋偏差（Self-enhancement）',
    symptom: '某家大模型当裁判时，明显更欣赏自家模型写的文风',
    fix: '匿名盲审去标签，并用跨家族异构模型交叉评判',
  },
  {
    bias: '硬伤漏放（只看语气）',
    symptom: '回答写得自信优雅，却漏掉了未定义引用或测试报错',
    fix: '永远让确定性规则断言（Assert / 编译退出码）拥有一票否决权',
  },
];

export const ABLATION_TABLE = [
  { run: 'Baseline', flags: '无新特性', score: '60%', verdict: '基准对照' },
  { run: 'Run 1', flags: '+ 动态 Skills', score: '68% (+8%)', verdict: '有效增益' },
  { run: 'Run 2', flags: '+ 状态栏', score: '77% (+17%)', verdict: '核心功臣' },
  { run: 'Run 3', flags: '+ 冗长禁令清单', score: '61% (+1%)', verdict: '近似噪声，建议删掉' },
];

export const TRACE_FIELDS_TABLE = [
  { field: 'Trace ID / Span ID', role: '串联整条多步任务与每一步子调用的唯一编号' },
  { field: 'Prompt / Completion Token', role: '核算单步成本、定位哪一步突然膨胀烧钱' },
  { field: 'Latency (ms)', role: '区分慢在模型推理、工具网络请求还是沙箱冷启动' },
  { field: 'Tool Exit Code / Error', role: '监控工具报错率，连续超阈值（如 5%）自动告警熔断' },
];

export const CH7_TIPS = [
  {
    title: '学术打榜看 Pass@k，真实落地盯死 Pass^k',
    tag: '核心指标',
    bad: '看到演示里连试 5 次成了 1 次就以为“Agent 已经很靠谱了，可以上线”。',
    good: '用 `Pass^k`（连续 k 次独立执行全部成功）衡量可靠性；想让 5 次（或 5 步串联）稳住 95%，单次/单步成功率得逼近 99%。',
    why: '无论连续重复跑 k 次还是串联 k 个独立步骤，全部成功的概率都会指数衰减——80% 的 5 次方只剩 32.8%，用户早就崩溃关掉了。',
  },
  {
    title: '改长链路 Bug 时用“轨迹前缀回放”，别每次从第 1 步重烧钱',
    tag: '排查利器',
    bad: '20 步任务在第 18 步出错，每次改个提示词都从 Step 1 全量重跑，还经常在第 5 步就随机走偏。',
    good: '冻结前 17 步已记录的黄金轨迹前缀，只在第 18 步分歧点注入新规则定向重测。',
    why: '既能稳定复现同一个现场、隔离前期随机性，又能直接省下 90% 以上的测试 Token 与等待时间。',
  },
  {
    title: '一次只拨一个开关做消融，分辨“真提升”和“运气好”',
    tag: '科学归因',
    bad: '一口气同时换模型、改提示词、加新工具、改检索策略，看到分数涨了也不知道是谁立的功。',
    good: '给每个特性留独立 Feature Flag，逐项拔掉跑对照并保留足够样本量看显著性。',
    why: '模型自带采样随机性；没有消融和基准测试的“优化”，本质上只是在黑暗中掷骰子。',
  },
  {
    title: '只测最终答案不够，必须审计中间轨迹（Trace）',
    tag: '可观测性',
    bad: '看到最后回答碰巧对了就放行，没发现它中间读了敏感文件或调了废弃接口绕了 10 圈。',
    good: '记录每步输入/工具参数/退出码/耗时，同时检查结果正确性与路径合规性。',
    why: '“侥幸猜对”掩盖了系统性脆弱，上线遇到稍微不同的边缘输入就会立刻暴雷。',
  },
];

export const CH7_QUOTES = [
  '“在没有基准测试（Benchmark）的系统里讨论优化，如同在黑暗中掷骰子。”',
  '“学术打榜看 Pass@k，商业落地定生死的是 Pass^k；容错率是步骤深度的负指数函数。”',
  '“轨迹前缀回放是诊断复杂 Agent 的手术刀，它让我们精准解剖出逻辑崩溃的第一颗火花。”',
  '“消融实验是抵御工程虚荣的唯一防线——每个声称带来提升的组件都要在剥离测试中自证。”',
];

export const CH7_THINKING = {
  question: '为什么只检查最终输出是否正确（端到端结果测试），无法彻底保证 Agent 可靠性？',
  answer: '因为 Agent 是一条多步决策轨迹：最终答案正确有时只是“负负得正”或死循环碰对了运气。',
  points: [
    { label: '隐藏隐患', detail: '中间可能误读敏感文件、触发高危命令、使用已废弃 API 或白白浪费 10 倍 Token。' },
    { label: '全轨审计', detail: '生产级评估既验最终 Output，也用确定性断言核查中间 Trace 的合规性、成本与步骤效率。' },
  ],
};
