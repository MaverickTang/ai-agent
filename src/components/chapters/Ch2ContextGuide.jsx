import { useId, useState } from 'react';
import {
  API_MESSAGES_SAMPLE,
  API_ROLES_TABLE,
  CH2_QUOTES,
  CH2_THINKING,
  CH2_TIPS,
  CH2_TOC,
  COMPRESSION_TABLE,
  CONTEXT_LAYERS_TABLE,
  INJECTION_SAMPLE,
  KV_LAYOUT_CASES,
  PROMPT_STYLE_COMPARE,
  STATUS_BAR_SAMPLE,
} from '../../data/ch2Data.js';
import { FormulaDetailFold, FormulaStepCard } from '../FormulaFlow.jsx';
import TipPrincipleList from '../TipPrincipleList.jsx';
import ChapterQuotesCard from '../ChapterQuotesCard.jsx';
import RichInlineText from '../RichInlineText.jsx';

export default function Ch2ContextGuide() {
  const [kvMode, setKvMode] = useState('good');
  const [promptMode, setPromptMode] = useState('good');
  const uid = useId().replace(/:/g, '');
  const arrowId = `ch2-iso-${uid}`;

  const kvCase = KV_LAYOUT_CASES[kvMode];
  const promptCase = PROMPT_STYLE_COMPARE[promptMode];

  let curX = 16;
  const kvBlocks = kvCase.blocks.map((b) => {
    const out = { ...b, x: curX };
    curX += b.w + 8;
    return out;
  });

  return (
    <div className="handbook-flow">
      <nav className="handbook-toc" aria-label="本章小节跳转">
        <span className="handbook-toc-label mono">本章导览</span>
        {CH2_TOC.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="handbook-toc-link">
            <span className="mono">{item.num}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* 01: API Roles */}
      <section className="handbook-section" id="ch2-s1">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">01 / API MESSAGE ROLES</span>
          <h3 className="handbook-sec-title">Agent 眼里没有魔法，只有四种角色的报文往返</h3>
          <p className="handbook-sec-desc">
            每次向大模型发请求，本质上都是递交一份四人工作群的聊天记录：系统定规矩、用户提任务、模型吐回复或工具请求、宿主把执行结果塞回 <code>tool</code>。
          </p>
        </div>

        <div className="table-card">
          <div className="table-card-head">
            <span className="table-card-title">核心对照表 · API 四种角色职责与注意点</span>
          </div>
          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>role</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>谁发的？</th>
                  <th>装什么内容？</th>
                  <th>工程注意点</th>
                </tr>
              </thead>
              <tbody>
                {API_ROLES_TABLE.map((row) => (
                  <tr key={row.role}>
                    <td className="mono" style={{ color: 'var(--q-color)', fontWeight: 600, whiteSpace: 'nowrap' }}>{row.role}</td>
                    <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.sender}</td>
                    <td><RichInlineText text={row.content} /></td>
                    <td><RichInlineText text={row.note} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="table-card">
          <div className="orch-sub-label mono">真实一轮 ReAct 报文示例（留意 tool_call_id 严格配对）</div>
          <pre className="orch-prompt-pre">{API_MESSAGES_SAMPLE}</pre>
        </div>
      </section>

      {/* 02: KV Cache static prefix */}
      <section className="handbook-section" id="ch2-s2">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">02 / KV CACHE & STATIC PREFIX</span>
          <h3 className="handbook-sec-title">KV Cache 友好排布：别改第 1 行，省下 80% 等待时间</h3>
          <p className="handbook-sec-desc">
            推理引擎会复用<strong>从第 1 个 Token 开始完全相同的前缀</strong>算好的显存草稿（Prompt Cache）。点一下切换时间戳位置，一眼看清为什么头部动一个字就会连锁作废。
          </p>
        </div>

        <FormulaStepCard
          step={1}
          total={1}
          title="静态前缀与动态挂载分区原则"
          tone="#4fd1c5"
          tex={String.raw`\begin{gathered}
\text{Context} = \underbrace{\text{System} \oplus \text{BaseTools}}_{\text{静态前缀（命中缓存）}} \\
\oplus \underbrace{\text{Skills} \oplus \text{Status} \oplus \text{History}}_{\text{尾部动态区（增量计算）}}
\end{gathered}`}
          summary="把不变的系统规矩与基础工具锁死在最前面；把按需载入的 Skills、实时时间/进度状态栏与新增对话统统往后放。"
        >
          <FormulaDetailFold title="为什么头部改 1 个字会连累后面整段缓存失效？" tag="底层直觉" tone="#4fd1c5">
            <p>
              因为自注意力（Self-Attention）是因果递推的：后面每一个词的 Key/Value 都依赖前面出现过的所有词。只要开头变了 1 个字（比如秒级时间戳跳了一秒），后面全部位置的草稿都得从头重算。
            </p>
          </FormulaDetailFold>
        </FormulaStepCard>

        <div className="panel-box">
          <div className="panel-label">
            <span>一点秒懂 · 把时间戳放在头部 vs 放在头部之后</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              <button type="button" className={`seg-btn ${kvMode === 'bad' ? 'active' : ''}`} onClick={() => setKvMode('bad')}>
                ❌ 时间戳放开头
              </button>
              <button type="button" className={`seg-btn ${kvMode === 'good' ? 'active' : ''}`} onClick={() => setKvMode('good')}>
                ✅ 静态前缀锁定
              </button>
            </div>
          </div>

          <div className="svg-wrap wide-scroll">
            <svg viewBox="0 0 740 108" role="img" aria-label="上下文排布对 KV Cache 前缀命中的影响示意图">
              {kvBlocks.map((b) => (
                <g key={b.id}>
                  <rect
                    x={b.x}
                    y="16"
                    width={b.w}
                    height="56"
                    rx="4"
                    fill={`${b.tone}20`}
                    stroke={b.tone}
                    strokeWidth={b.hit ? 1.6 : 1.2}
                  />
                  <text x={b.x + b.w / 2} y="40" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#f2efe9">
                    {b.label}
                  </text>
                  <text x={b.x + b.w / 2} y="57" textAnchor="middle" fontSize="8.6" fill={b.tone}>
                    {b.sub}
                  </text>
                </g>
              ))}
              <text x="16" y="96" fontSize="9.2" fontFamily="var(--mono)" fill={kvMode === 'good' ? '#52d1a0' : '#d4735e'}>
                {`前缀缓存命中：${kvCase.hitRate}   ｜   典型首字延迟（TTFT, Time to First Token）：${kvCase.ttft}`}
              </text>
            </svg>
          </div>

          <div className={`insight-note ${kvMode === 'good' ? 'ok' : 'hot'}`}>
            {kvCase.costNote}
          </div>
        </div>
      </section>

      {/* 03: SOP & Prompt Injection */}
      <section className="handbook-section" id="ch2-s3">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">03 / SOP & PROMPT INJECTION</span>
          <h3 className="handbook-sec-title">系统提示词怎么写：流程（SOP）胜过规则堆砌，外部数据必隔离</h3>
          <p className="handbook-sec-desc">
            模型是极好的“流程跟随者”，却是很差的“长禁令背诵者”；同时面对网页、邮件等外部输入时，必须显式告诉模型哪些只是待分析的数据。
          </p>
        </div>

        <div className="panel-box">
          <div className="panel-label">
            <span>写法对照 · 为什么 3 步 SOP 比 50 条“禁止”管用？</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              <button type="button" className={`seg-btn ${promptMode === 'bad' ? 'active' : ''}`} onClick={() => setPromptMode('bad')}>
                ❌ 规则堆砌
              </button>
              <button type="button" className={`seg-btn ${promptMode === 'good' ? 'active' : ''}`} onClick={() => setPromptMode('good')}>
                ✅ SOP 流程驱动
              </button>
            </div>
          </div>
          <pre className="orch-prompt-pre">{promptCase.code}</pre>
          <div className={`insight-note ${promptMode === 'good' ? 'ok' : 'hot'}`}>{promptCase.note}</div>
        </div>

        <div className="table-card">
          <div className="orch-sub-label mono">防提示词注入（Prompt Injection）标准包裹模板</div>
          <pre className="orch-prompt-pre">{INJECTION_SAMPLE}</pre>
        </div>
      </section>

      {/* 04: Dynamic Skills & Status Bar */}
      <section className="handbook-section" id="ch2-s4">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">04 / DYNAMIC SKILLS & STATUS BAR</span>
          <h3 className="handbook-sec-title">空间有限时怎么装更多本事：动态 Skills + 状态栏</h3>
          <p className="handbook-sec-desc">
            把所有专业知识全塞进开头会撑爆窗口，而纯大模型天生没有“现在几点、做到第几步”的时间感。工业界用三层分工各司其职：
          </p>
        </div>

        <div className="table-card">
          <div className="table-card-head">
            <span className="table-card-title">核心对照表 · 静态提示词 vs 动态 Skills vs 状态栏</span>
          </div>
          <div className="data-table-wrap">
            <table className="data-table cols-5">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>组成部分</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>变化频率</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>放置位置</th>
                  <th>装什么？</th>
                  <th>解决什么痛点？</th>
                </tr>
              </thead>
              <tbody>
                {CONTEXT_LAYERS_TABLE.map((row) => (
                  <tr key={row.layer}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.layer}</td>
                    <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.updateFreq}</td>
                    <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.location}</td>
                    <td><RichInlineText text={row.role} /></td>
                    <td><RichInlineText text={row.benefit} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="table-card">
          <div className="orch-sub-label mono">可直接抄走的状态栏模板（放在动态挂载区）</div>
          <pre className="orch-prompt-pre">{STATUS_BAR_SAMPLE}</pre>
        </div>
      </section>

      {/* 05: Compression vs Subagent Isolation */}
      <section className="handbook-section" id="ch2-s5">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">05 / ISOLATION OVER COMPRESSION</span>
          <h3 className="handbook-sec-title">长历史瘦身三招：为什么“子 Agent 隔离”优于硬压缩？</h3>
          <p className="handbook-sec-desc">
            对话一长，无关噪声会稀释注意力。与其等主窗口堆成垃圾山再费劲摘要，不如一开始就把“读海量原文”的脏活隔离出去。
          </p>
        </div>

        <div className="table-card">
          <div className="svg-wrap wide-scroll" style={{ marginBottom: 12 }}>
            <svg viewBox="0 0 700 132" role="img" aria-label="主窗口直接塞长文 vs 子 Agent 隔离读完仅回精炼结论">
              <defs>
                <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#63d48c" />
                </marker>
              </defs>

              {/* Bad row */}
              <rect x="12" y="14" width="676" height="44" rx="4" fill="rgba(212,115,94,0.08)" stroke="#d4735e" strokeDasharray="4 3" />
              <text x="26" y="40" fontSize="10" fontWeight="600" fill="#d4735e">❌ 全塞主窗口：</text>
              <text x="126" y="40" fontSize="9.6" fill="#a19f9a">20 篇 PDF 原始全文（80,000+ tok 噪声）直接堆进主对话 → 中间线索被淹没、账单飙升</text>

              {/* Good row */}
              <rect x="12" y="74" width="186" height="44" rx="4" fill="rgba(99,212,140,0.1)" stroke="#63d48c" />
              <text x="105" y="94" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2efe9">主 Agent 上下文</text>
              <text x="105" y="109" textAnchor="middle" fontSize="8.4" fill="#63d48c">始终干净敏锐（&lt; 2K tok）</text>

              <line x1="198" y1="96" x2="244" y2="96" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${arrowId})`} />
              <rect x="246" y="74" width="222" height="44" rx="4" fill="rgba(122,179,248,0.11)" stroke="#7ab3f8" />
              <text x="357" y="94" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2efe9">子 Agent 独立窗口（读完即弃）</text>
              <text x="357" y="109" textAnchor="middle" fontSize="8.4" fill="#7ab3f8">消化 PDF / 大日志 / 脏活全在这里</text>

              <line x1="468" y1="96" x2="514" y2="96" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${arrowId})`} />
              <rect x="516" y="74" width="172" height="44" rx="4" fill="rgba(79,209,197,0.1)" stroke="#4fd1c5" />
              <text x="602" y="94" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2efe9">仅回传 10 行证据</text>
              <text x="602" y="109" textAnchor="middle" fontSize="8.4" fill="#4fd1c5">结论 + 引用键 + 行号</text>
            </svg>
          </div>

          <div className="data-table-wrap">
            <table className="data-table cols-5">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>瘦身策略</th>
                  <th>怎么操作？</th>
                  <th>优点</th>
                  <th>局限</th>
                  <th>适用场景</th>
                </tr>
              </thead>
              <tbody>
                {COMPRESSION_TABLE.map((row) => (
                  <tr key={row.method}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.method}</td>
                    <td><RichInlineText text={row.how} /></td>
                    <td><RichInlineText text={row.pros} /></td>
                    <td><RichInlineText text={row.cons} /></td>
                    <td><RichInlineText text={row.bestFor} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 06: Practical Tips & Quotes */}
      <section className="handbook-section" id="ch2-s6">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">06 / TIPS, PRINCIPLES & REFLECTION</span>
          <h3 className="handbook-sec-title">带走 4 条上下文管理技巧，以及 3 句核心心法</h3>
        </div>
        <TipPrincipleList tips={CH2_TIPS} />
        <ChapterQuotesCard quotes={CH2_QUOTES} thinking={CH2_THINKING} />
      </section>
    </div>
  );
}
