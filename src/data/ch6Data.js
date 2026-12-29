/**
 * Structured content & principle tables for Chapter 6: Expanding Observation & Action Spaces.
 * Grounded in bojieli/ai-agent-book Ch.6.
 */

export const CH6_TOC = [
  { id: 'ch6-s1', num: '01', label: '异步事件驱动' },
  { id: 'ch6-s2', num: '02', label: '全双工语音与快慢思考' },
  { id: 'ch6-s3', num: '03', label: 'Computer Use 定位' },
  { id: 'ch6-s4', num: '04', label: '具身智能 VLA' },
  { id: 'ch6-s5', num: '05', label: '实战技巧与思考' },
];

export const SYNC_VS_ASYNC_TABLE = [
  {
    dim: '等待方式',
    sync: '像打电话干等前台查两小时资料，一直占着连接与算力',
    async: '留个号码先去喝咖啡，办完发短信（Webhook）唤醒接续',
  },
  {
    dim: '中途断网/超时',
    sync: 'HTTP 超时断开，前 40 分钟进度全功尽弃',
    async: '状态已写入 Checkpoint 持久层，重连或重启秒级还原现场',
  },
  {
    dim: '闲置资源开销',
    sync: '任务阻塞期间 Worker 与显存一直被锁死',
    async: '挂起期间零占用，仅在事件到达瞬间拉起无状态 Worker',
  },
  {
    dim: '典型场景',
    sync: '几秒内返回的短查询、单轮代码修改',
    async: '数小时模型训练、定时巡检 Cron、等待外部邮件/审稿返回',
  },
];

export const VOICE_PARADIGMS_TABLE = [
  {
    paradigm: '1. 级联流水线（Cascading）',
    pipeline: 'ASR → LLM → TTS',
    latency: '1.5s ~ 3s+',
    pros: '各模块可独立替换、可控性强',
    cons: '延迟高、丢掉语气/笑声/停顿等副语言信息，难打断',
  },
  {
    paradigm: '2. 端到端全模态（Omni）',
    pipeline: '原生音频 Token → 模型 → 音频 Token',
    latency: '300ms ~ 600ms',
    pros: '语调自然，能听懂情绪、口音与呼吸声',
    cons: '为了快，深层长思维链推理能力往往受限',
  },
  {
    paradigm: '3. 全双工实时交互（Full-Duplex）',
    pipeline: '双向持续音频流 + VAD + 实时打断',
    latency: '< 300ms',
    pros: '最像真人面对面聊天，随时插话立刻改口',
    cons: '工程与消回声/抢话判定难度极高',
  },
];

export const DUAL_SYSTEM_TABLE = [
  {
    sys: '快思考（System 1）',
    speed: '< 250ms',
    role: '轻量语音模型维持即时礼貌应答与打断感知（“好的，我正在查实验表，稍等……”）',
  },
  {
    sys: '慢思考（System 2）',
    speed: '数秒 ~ 数十秒',
    role: '后台大模型调用工具、查文献、跑长推演，完成后把结论推给快思考自然播报',
  },
];

export const EMBODIED_LAYERS_TABLE = [
  {
    layer: '高层语义规划',
    model: 'LLM / VLM',
    freq: '~1 Hz（秒级）',
    job: '把“把红苹果放进盘子”拆成定位 → 抓取 → 移动 → 释放',
  },
  {
    layer: '中层动作策略',
    model: 'VLA（视觉-语言-动作）',
    freq: '~10 Hz',
    job: '结合摄像头画面与语言指令，直接预测机械臂末端位姿动作',
  },
  {
    layer: '底层电机控制',
    model: 'PD（Proportional-Derivative，比例-微分）伺服控制器',
    freq: '100 Hz+',
    job: '高频平滑执行关节轨迹跟踪与力度反馈，防止抖动撞坏物体',
  },
];

export const CH6_TIPS = [
  {
    title: '超过几十秒的任务一律改成“异步事件 + 状态落盘”',
    tag: '长程任务',
    bad: '让主 Agent 开着同步请求干等 3 小时 GPU 训练跑完，中途一断线全丢。',
    good: '提交任务后把上下文写入 Checkpoint 就休眠；脚本跑完或 OOM 时发 Webhook / 定时轮询唤醒接续。',
    why: '真实世界不会停下来等你同步返回；异步状态机能把断网风险和闲置成本压到接近零。',
  },
  {
    title: '让 AI 操作无 API 软件时，先画“编号框（SoM）”再让它报号点击',
    tag: 'Computer Use',
    bad: '把 4K 原图裸塞给模型，问它“导出按钮的像素坐标 (x, y) 是多少？”。',
    good: '先用 Accessibility 树或目标检测在可点击控件上标 `[1][2][3]`，模型只需回答 `click(2)`。',
    why: '大模型不擅长精确数几千个像素的坐标，却非常擅长看图读数字编号；报错重试也更容易定位。',
  },
  {
    title: '实时语音助手必须拆“快慢双系统”，别指望一个大模型全包',
    tag: '语音交互',
    bad: '让超大规模推理模型直接接实时通话，思考 6 秒思维链期间电话那头死一般寂静。',
    good: '轻量语音前端先毫秒级应答承接（System 1），复杂工具调用甩到后台异步推理（System 2）完事再口语化汇报。',
    why: '人类对话舒适延迟在 300ms 内，而深度 CoT 需要数秒——这是物理时延决定的，必须架构解耦。',
  },
  {
    title: '用口述（Whisper Coding）降低灵感外化摩擦，让后台静默整理',
    tag: '效率习惯',
    bad: '散步或读完书时想着“等回到电脑前再打字记”，结果绝大部分好想法转头就忘。',
    good: '随时用语音口述原始思路与疑惑，后台提取 Agent 自动剥离口头禅并整理成规范 Markdown 卡片入库。',
    why: '“被动看懂”远不如“主动口述重述”；低摩擦输入才能真正养出可持续的个人知识飞轮。',
  },
];

export const CH6_QUOTES = [
  '“世界不会停下来等待 Agent 同步返回；优秀的 Agent 必须是一个能够拥抱不确定性与时延的事件驱动状态机。”',
  '“全双工交互不仅是降低了几百毫秒延迟，而是把人机关系从冷冰冰的打字机命令变成了并肩探讨。”',
  '“当 API 筑起高墙，Computer Use 拆掉了最后一道门——只要人类能用眼睛和鼠标操作的软件，Agent 就能接管。”',
];

export const CH6_THINKING = {
  question: '在实时语音交互中，为什么不能把所有复杂推理都交给同一个端到端超大模型？',
  answer: '这是人类听觉耐受阈值与大模型解码物理速度之间的硬矛盾，靠堆单模型很难同时兼顾“秒回”和“深思”。',
  points: [
    { label: '心理耐受线', detail: '超过 500ms 就会觉得迟钝，超过 1 秒通话就出现尴尬静音；而多步工具调用 + 思维链通常需要数秒。' },
    { label: '双系统解耦', detail: '快思考负责自然接话、听懂插话打断；慢思考在后台稳稳做检索、计算与验证，完成后再由快思考流畅播报。' },
  ],
};
