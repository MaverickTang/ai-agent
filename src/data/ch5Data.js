/**
 * Structured content & principle tables for Chapter 5: Coding Agent & General Agent.
 * Grounded in reading_notes/05_Coding_Agent与通用Agent.md.
 */

export const CH5_TOC = [
  { id: 'ch5-s1', num: '01', label: '代码即通用 API' },
  { id: 'ch5-s2', num: '02', label: '文件编辑三大流派' },
  { id: 'ch5-s3', num: '03', label: '测试驱动自愈闭环' },
  { id: 'ch5-s4', num: '04', label: '六大元能力与自举' },
  { id: 'ch5-s5', num: '05', label: '实战技巧与思考' },
];

export const API_VS_CODE_TABLE = [
  {
    dim: '表达范围',
    api: '只能做提前写死的功能；换个格式或统计口径就得改后端加新接口',
    code: '图灵完备：一段 Python 能串起读文件、清洗、统计、绘图与格式转换',
  },
  {
    dim: '多步往返开销',
    api: '6 个步骤需要 6 轮大模型思考 + 6 次报文往返，慢且费 Token',
    code: '一次写好 15 行脚本在沙箱内毫秒级跑完，大幅压缩轮次',
  },
  {
    dim: '复用现有生态',
    api: '每个软件都要单独封装 SDK 插件',
    code: '直接借力 Unix 工具链（git / grep / jq / sed / pandoc / pytest）',
  },
  {
    dim: '安全边界要求',
    api: '接口本身参数受限，天然好控权限',
    code: '自由度极高，必须置于隔离沙箱与目录白名单内运行',
  },
];

export const EDIT_MODES_TABLE = [
  {
    mode: '全量覆写（Overwrite）',
    how: '哪怕只改 1 个数字，也让模型把整个 1000 行文件重新打一遍',
    risk: '极贵、极慢，长文本极易在中间漏掉几行代码把工程改崩',
    verdict: '仅适合新建小文件',
  },
  {
    mode: '按行号补丁（Line Patch）',
    how: '告诉工具“把第 14 行替换为……”',
    risk: '前面一旦多插一个空行，后面所有行号全错位，引发雪崩',
    verdict: '极易串行，慎用',
  },
  {
    mode: '精确块替换（Search & Replace）',
    how: '用唯一匹配的 old_string（含缩进与前后锚点）精准替换为 new_string',
    risk: '若出现多次匹配或未找到，立刻报错退回让模型补上下文锚点',
    verdict: '生产级黄金准则',
  },
];

export const EDIT_DIFF_SAMPLES = {
  overwrite: {
    label: '❌ 全量覆写',
    tone: 'hot',
    summary: '为了把 lr=0.1 改成 lr=1e-3，模型重吐了全文并悄悄漏掉了 weight_decay 与日志保存逻辑。',
    code: `# 重写整个 train.py（耗费大量 Token）
model = SmallResNet(num_classes=10)
optimizer = AdamW(model.parameters(), lr=1e-3)
# ← 坏了！模型长文本截断，不小心把 weight_decay=1e-2 和 save_ckpt 漏掉了`,
  },
  linepatch: {
    label: '❌ 按行号修改',
    tone: 'hot',
    summary: '前一轮刚在第 5 行加了一句 import，第 14 行已经下移到第 15 行，硬改第 14 行直接把括号改炸！',
    code: `Patch line 14: "    model.parameters(), lr=1e-3,"
实际第 14 行现在是: "optimizer = AdamW("
→ 替换后变成语法错误 SyntaxError，后续所有行号全部错位！`,
  },
  replace: {
    label: '✅ 精确块替换（推荐）',
    tone: 'ok',
    summary: '带着前后 2 行上下文做唯一字符串锚定，不管前面加减了多少行，永远稳稳落在病灶处。',
    code: `old_string:
  optimizer = AdamW(
      model.parameters(), lr=0.1,
      weight_decay=1e-2
  )
new_string:
  optimizer = AdamW(
      model.parameters(), lr=1e-3,
      weight_decay=1e-2
  )`,
  },
};

export const META_CAPABILITIES_TABLE = [
  { cap: '1. 思考与验证工具', detail: '别让模型心算大数或回归分析，让它写 Python 跑出 100% 确定答案' },
  { cap: '2. 业务约束硬编码', detail: '自然语言叮嘱容易忘，写成 assert / Pydantic Schema 就是物理铁律' },
  { cap: '3. 多媒体与出版物', detail: '用 Matplotlib 绘矢量图、用 LaTeX/Typst 编译期刊级 PDF' },
  { cap: '4. 系统动态适配器', detail: '遇上没装 SDK 的私有系统，当场写几行 requests 胶水脚本对接' },
  { cap: '5. 生成式 UI', detail: '复杂数据直接产出交互 HTML/SVG 小面板，直观胜过千字纯文本' },
  { cap: '6. 终极自举（Bootstrap）', detail: '现有工具不够用时，自己写批处理或测试脚本扩展自己的能力' },
];

export const CH5_TIPS = [
  {
    title: '改文件永远优先“精确块替换”，告别全量覆写和行号补丁',
    tag: '文件编辑',
    bad: '让模型把 1500 行代码全文重写一遍，或者凭印象报“去改第 82 行”。',
    good: '用 `edit_file(path, old_string, new_string)`，并在 `old_string` 里多带 2～3 行上下文保证全文件唯一匹配。',
    why: '全量覆写又贵又易截断漏行，行号是只要插入空行就失效的流沙；唯一文本锚点才能保证精准落刀。',
  },
  {
    title: '动手改代码前，先让 Agent `grep` 定位全项目调用链',
    tag: '先看后改',
    bad: '一收到 Bug 描述就埋头往目标函数里塞补丁，改完发现另一处调用方早换了参数名。',
    good: '在工作流程里写明：先 `grep/find` 摸清定义与所有引用，再执行最小修改。',
    why: '大模型最怕局部视野盲区；先花 1 次便宜的只读搜索建立全局地图，比返工 5 次修连锁报错省事得多。',
  },
  {
    title: '别让大模型做心算——把确定性计算全交给代码脚本',
    tag: '代码即思考',
    bad: '把 500 行实验日志贴给模型，问它“请帮我直接算出均值、方差和 95% 置信区间”。',
    good: '让它写 10 行 Python 读 CSV 算指标，把脚本的 stdout 结果作为正文里的唯一事实依据。',
    why: 'Transformer 是概率预测下一个词，心算多位数极易翻车；让硅基 CPU 算数学、让模型做语义分析才是最佳分工。',
  },
  {
    title: '给修改动作配齐 Linter + 测试回环，让模型“自愈后再交卷”',
    tag: '自愈闭环',
    bad: '模型写完代码就停下来问“请你帮我跑一下看看报不报错？”。',
    good: '允许它在沙箱内自动跑语法检查与单元测试，报错 Traceback 自动回填，全绿后再汇报改动摘要。',
    why: '真实报错堆栈是最高信噪比的纠偏信号；有测试兜底的 Coding Agent，交付质量与裸生成完全不在一个量级。',
  },
];

export const CH5_QUOTES = [
  '“编程是现代智能系统操纵现实的终极杠杆；通用 Agent 的本质就是带有文件系统和终端沙箱的 Coding Agent。”',
  '“不要让大模型在脑袋里做数学推演；让它写一段 Python 脚本去跑，把确定性的逻辑还给硅基计算。”',
  '“精确块匹配替换是代码编辑的黄金准则；行号是不可信的流沙，全量覆盖是昂贵的赌博。”',
];

export const CH5_THINKING = {
  question: '为什么把“文件系统”作为通用 Agent 的交互介质，比专门定制数百个 REST API 更优雅强大？',
  answer: '因为文件系统（目录、文件、文本流）是 Unix 哲学数十年打磨出的最通用抽象，给了 Agent 自由组合的图灵完备空间。',
  points: [
    { label: '跨工具零摩擦', detail: '任意数据都能落成 `.md` / `.json` / `.csv`，无缝对接 `git`、`grep`、`jq`、`pandoc` 等海量成熟命令行工具。' },
    { label: '天然存中间状态', detail: '长任务中间结果写进文件即可随时中断、复盘、人工修改和版本回滚，不依赖脆弱的内存对话历史。' },
  ],
};
