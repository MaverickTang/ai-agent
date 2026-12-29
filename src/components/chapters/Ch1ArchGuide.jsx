import { useId, useState } from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import {
  ANCHOR_FILES,
  CH1_QUOTES,
  CH1_THINKING,
  CH1_TIPS,
  CH1_TOC,
  FAILURE_CASES,
  HARNESS_PILLARS_TABLE,
  ORCHESTRATION_FILTERS,
  ORCHESTRATION_SCENARIO_CASES,
  ORCHESTRATION_TABLE,
  REACT_TRACE_LOG,
  RL_MAPPING_TABLE,
  UPDATE_TIERS_TABLE,
} from '../../data/ch1Data.js';
import { FormulaBridge, FormulaDetailFold, FormulaStepCard } from '../FormulaFlow.jsx';
import TipPrincipleList from '../TipPrincipleList.jsx';
import ChapterQuotesCard from '../ChapterQuotesCard.jsx';
import OrchScenarioFlowSvg from './OrchScenarioFlowSvg.jsx';
import RichInlineText from '../RichInlineText.jsx';

export default function Ch1ArchGuide() {
  const [mode, setMode] = useState('agent');
  const [fileIdx, setFileIdx] = useState(0);
  const [caseId, setCaseId] = useState('rmrf');
  const [orchFilter, setOrchFilter] = useState('all');
  const [orchView, setOrchView] = useState('row'); // 'scenario' | 'row'
  const [activeOrchId, setActiveOrchId] = useState('hybrid');

  const uid = useId().replace(/:/g, '');
  const arrowId = `ch1-r-${uid}`;

  const isAgent = mode === 'agent';
  const curFile = ANCHOR_FILES[fileIdx];
  const curCase = FAILURE_CASES.find((c) => c.id === caseId) || FAILURE_CASES[0];
  const visibleOrchRows = orchFilter === 'all'
    ? ORCHESTRATION_TABLE
    : ORCHESTRATION_TABLE.filter((row) => row.tags.includes(orchFilter));
  const curOrch = ORCHESTRATION_TABLE.find((row) => row.id === activeOrchId) || visibleOrchRows[0] || ORCHESTRATION_TABLE[0];

  const handleOrchFilter = (nextFilter) => {
    setOrchFilter(nextFilter);
    setOrchView(nextFilter === 'all' ? 'row' : 'scenario');
    if (nextFilter === 'all') return;
    const matched = ORCHESTRATION_TABLE.filter((row) => row.tags.includes(nextFilter));
    if (matched.length && !matched.some((row) => row.id === activeOrchId)) {
      setActiveOrchId(matched[0].id);
    }
  };

  const handleSelectOrchRow = (rowId) => {
    setActiveOrchId(rowId);
    setOrchView('row');
  };

  return (
    <div className="handbook-flow">
      {/* Lightweight in-page anchor strip (replaces heavy StepControls) */}
      <nav className="handbook-toc" aria-label="本章小节跳转">
        <span className="handbook-toc-label mono">本章导览</span>
        {CH1_TOC.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="handbook-toc-link">
            <span className="mono">{item.num}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* 01: Three components & RL boundary table */}
      <section className="handbook-section" id="ch1-s1">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">01 / THREE COMPONENTS & BOUNDARY</span>
          <h3 className="handbook-sec-title">从聊天框到 Agent：先分清“大脑、眼睛、手脚”与外部环境</h3>
          <p className="handbook-sec-desc">
            普通聊天模型就像坐在屋里的咨询顾问，只能凭脑内记忆回答；给它接上<strong>上下文（眼睛）</strong>和<strong>工具（手脚）</strong>，它才能真的去读文件、查日志、动手干活。
          </p>
        </div>

        <FormulaStepCard
          step={1}
          total={2}
          title="现代 Agent 的最小工程定义"
          tone="#7ab3f8"
          shapeTex={String.raw`\pi : \mathcal{S} \to \mathcal{A}`}
          tex={String.raw`\begin{aligned}
\text{Agent} &= \text{LLM} + \text{Context} + \text{Tools} \\
&= \text{大脑} + \text{眼睛} + \text{手脚}
\end{aligned}`}
          summary="这是贯穿全书的第一个核心等式。记住：这三个组件都在 Agent 边界之内，而文件系统、数据库和外部 API 严格位于边界之外。"
        >
          <FormulaDetailFold title="为什么必须把“外部环境（Environment）”划在边界外？" tag="边界直觉" tone="#7ab3f8">
            <p>
              <strong>Agent 是我们写代码能控制的那部分</strong>，环境则是会真正发生读写副作用的外部世界。边界划清楚了，后面的沙箱隔离（第 5 章）、权限拦截（第 4 章）和确定性评测复位（第 7 章）才有地方落地。
            </p>
          </FormulaDetailFold>
        </FormulaStepCard>

        {/* Hero Principle Table */}
        <div className="table-card">
          <div className="table-card-head">
            <span className="table-card-title">核心对照表 · Agent 三要素与强化学习边界映射</span>
          </div>
          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th>Agent 边界内组件</th>
                  <th>强化学习对应</th>
                  <th>核心职责</th>
                  <th>工程边界提醒</th>
                </tr>
              </thead>
              <tbody>
                {RL_MAPPING_TABLE.map((row) => (
                  <tr key={row.part}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.part}</td>
                    <td className="mono" style={{ whiteSpace: 'nowrap' }}>{row.rl}</td>
                    <td><RichInlineText text={row.role} /></td>
                    <td><RichInlineText text={row.boundary} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Light micro-interaction 1: Chatbot vs Agent on the shared research_lab files */}
        <div className="panel-box">
          <div className="panel-label">
            <span>一眼看懂差别 · 用同一个小目录对比 Chatbot vs Agent</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`seg-btn ${!isAgent ? 'active' : ''}`}
                onClick={() => setMode('chatbot')}
              >
                单轮 Chatbot
              </button>
              <button
                type="button"
                className={`seg-btn ${isAgent ? 'active' : ''}`}
                onClick={() => setMode('agent')}
              >
                现代 Agent
              </button>
            </div>
          </div>

          <div className="stage-grid-2">
            <div>
              <div className="file-chip-row">
                {ANCHOR_FILES.map((f, idx) => (
                  <button
                    key={f.name}
                    type="button"
                    className={`file-chip ${idx === fileIdx ? 'active' : ''}`}
                    onClick={() => setFileIdx(idx)}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
              <div className="agent-terminal">
                {curFile.snippet.map((line) => (
                  <div key={line} className={line.includes('lr=0.1') || line.includes('NaN') ? 't-hot' : 't-ink'}>
                    {line}
                  </div>
                ))}
              </div>
            </div>

            <div className="agent-terminal">
              <div className="t-user">{'> 任务：排查 train.py 为何 loss 爆炸，是否与 paper.tex 不符？'}</div>
              {!isAgent ? (
                <div style={{ marginTop: 8 }}>
                  <div className="t-hot">× 单轮 Chatbot（无眼无手，只能盲猜）：</div>
                  <div>“我看不到你的本地文件。一般来说 loss 爆炸可能是学习率太大、数据没归一化或梯度消失……”</div>
                </div>
              ) : (
                <div style={{ marginTop: 8 }}>
                  <div className="t-ok">✓ 现代 Agent（查证真实环境后回答）：</div>
                  <div>
                    “已核对 <span className="t-ink">metrics.csv</span>（第 3 轮 NaN）、
                    <span className="t-ink">train.py L14</span>（实际 <span className="t-hot">lr=0.1</span>）与
                    <span className="t-ink">paper.tex</span>（写明 lr=1e-3）。相差 100 倍，建议改回 1e-3。”
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 02: ReAct Loop & 3 Update Tiers */}
      <section className="handbook-section" id="ch1-s2">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">02 / REACT LOOP & UPDATE TIERS</span>
          <h3 className="handbook-sec-title">让它真正动起来：ReAct 循环，以及让 Agent 变聪明的三个层级</h3>
          <p className="handbook-sec-desc">
            人类做事的标准闭环是“尝一口汤 → 觉得淡 → 加勺盐 → 再尝一口”。Agent 同样靠 <strong>Observation → Thought → Action → Observation</strong> 不断用真实环境反馈矫正脑内推测。
          </p>
        </div>

        <div className="table-card">
          <div className="svg-wrap wide-scroll" style={{ marginBottom: 12 }}>
            <svg viewBox="0 0 680 110" role="img" aria-label="ReAct 观察思考行动闭环示意图">
              <defs>
                <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#7ab3f8" />
                </marker>
              </defs>
              {[
                { x: 20, label: 'Observation 观察', sub: '读需求与工具真实返回', color: '#4fd1c5' },
                { x: 250, label: 'Thought 思考', sub: '推演下一步（不改环境）', color: '#b497f8' },
                { x: 480, label: 'Action 行动', sub: '调用工具读/写外部世界', color: '#eab354' },
              ].map((b) => (
                <g key={b.label}>
                  <rect x={b.x} y="14" width="180" height="48" rx="4" fill={`${b.color}18`} stroke={b.color} strokeWidth="1.2" />
                  <text x={b.x + 90} y="35" textAnchor="middle" fontSize="11.6" fontWeight="600" fill="#f2efe9">{b.label}</text>
                  <text x={b.x + 90} y="51" textAnchor="middle" fontSize="9.6" fill={b.color}>{b.sub}</text>
                </g>
              ))}
              <line x1="200" y1="38" x2="248" y2="38" stroke="#7ab3f8" strokeWidth="1.5" markerEnd={`url(#${arrowId})`} />
              <line x1="430" y1="38" x2="478" y2="38" stroke="#7ab3f8" strokeWidth="1.5" markerEnd={`url(#${arrowId})`} />
              <path d="M 570 62 C 570 84, 110 84, 110 64" fill="none" stroke="#4fd1c5" strokeWidth="1.3" strokeDasharray="5 4" markerEnd={`url(#${arrowId})`} />
              <rect x="218" y="88" width="244" height="18" rx="9" fill="#0f0f11" stroke="rgba(255,255,255,0.08)" />
              <text x="340" y="100.5" textAnchor="middle" fontSize="9.4" fontFamily="var(--mono)" fill="#a19f9a">拿到新观察后继续下一拍，直到证据闭合</text>
            </svg>
          </div>

          <div className="react-log-grid">
            {REACT_TRACE_LOG.map((item) => (
              <div key={item.step} className="react-log-card" style={{ '--log-tone': item.tone }}>
                <div className="react-log-head mono">
                  <span style={{ color: item.tone, fontWeight: 600 }}>{`第 ${item.step} 拍 · ${item.phase}`}</span>
                </div>
                <div className="react-log-line"><strong style={{ color: 'var(--ink)' }}>想：</strong>{item.thought}</div>
                <div className="react-log-line"><strong style={{ color: 'var(--ink)' }}>做：</strong><code>{item.action}</code></div>
                <div className="react-log-line"><strong style={{ color: 'var(--ink)' }}>看：</strong>{item.obs}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="table-card">
          <div className="table-card-head">
            <span className="table-card-title">核心对照表 · 想让 Agent 越用越好，应该改哪一层？</span>
          </div>
          <div className="data-table-wrap">
            <table className="data-table cols-5">
              <thead>
                <tr>
                  <th>能力更新层级</th>
                  <th>修改位置</th>
                  <th className="col-compact">留存时间</th>
                  <th>成本 / 可审计性</th>
                  <th>典型做法</th>
                </tr>
              </thead>
              <tbody>
                {UPDATE_TIERS_TABLE.map((row) => (
                  <tr key={row.tier}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.tier}</td>
                    <td><RichInlineText text={row.where} /></td>
                    <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.retention}</td>
                    <td><RichInlineText text={`${row.cost} / ${row.audit}`} /></td>
                    <td><RichInlineText text={row.example} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 03: Harness Engineering */}
      <section className="handbook-section" id="ch1-s3">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">03 / HARNESS ENGINEERING</span>
          <h3 className="handbook-sec-title">为什么 Demo 很惊艳，上线就翻车？因为少了 Harness</h3>
          <p className="handbook-sec-desc">
            裸 ReAct 循环直接进生产非常脆弱：模型会编参数、会原地死循环、甚至可能为了“清缓存”把整个目录删光。工程师在模型外围加的这套运行治理代码，就叫 <strong>Harness（马具）</strong>。
          </p>
        </div>

        <FormulaBridge from="能跑起来的最小三要素" to="能可靠上线的工程系统">
          提示工程（Prompt Engineering）管的是“怎么问好一次问题”；<strong>循环工程（Harness Engineering）</strong>管的才是“怎么让模型在多轮循环里不失控、能自己纠错”。
        </FormulaBridge>

        <FormulaStepCard
          step={2}
          total={2}
          title="贯穿全书的核心架构公式"
          tone="#d4735e"
          tex={String.raw`\text{Agent} = \text{Model} + \text{Harness}`}
          summary="模型提供智能天花板，Harness 五要素（上下文、工具、约束、验证、纠正）决定工程下限——它把一匹猛马稳稳引导在公路轨道上。"
        >
          <FormulaDetailFold title="模型越强，写好的 Harness 是不是就白费了？" tag="工程哲学" tone="#d4735e">
            <p>
              不会。作者强调<strong>“实践在前，命名在后”</strong>：那些用来补模型低级短板的小胶水会被新模型慢慢吸收，但真正负责权限边界、私有环境接入和合规审计的 Harness 会一直跟着往上移（详情见本章末尾思考题）。
            </p>
          </FormulaDetailFold>
        </FormulaStepCard>

        {/* Harness 5 Pillars Principle Table */}
        <div className="table-card">
          <div className="table-card-head">
            <span className="table-card-title">核心对照表 · Harness 五要素分工与工程做法</span>
          </div>
          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th>马具组件</th>
                  <th>核心职责</th>
                  <th>少了它会怎样？</th>
                  <th>常见工程做法</th>
                </tr>
              </thead>
              <tbody>
                {HARNESS_PILLARS_TABLE.map((row) => (
                  <tr key={row.pillar}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.pillar}</td>
                    <td><RichInlineText text={row.role} /></td>
                    <td><RichInlineText text={row.why} /></td>
                    <td><RichInlineText text={row.practice} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Light micro-interaction 2: Real failure case switch */}
        <div className="panel-box">
          <div className="panel-label">
            <span>真实事故对照 · 切换看 Harness 哪一层拦住了灾难</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              {FAILURE_CASES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`seg-btn ${caseId === c.id ? 'active' : ''}`}
                  onClick={() => setCaseId(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="agent-terminal" style={{ marginBottom: 10 }}>
            <span className="t-action">{`模型吐出的动作 JSON: ${curCase.actionJson}`}</span>
          </div>

          <div className="compare-pair">
            <div className="compare-box is-bad">
              <strong style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--hot-color)' }}>
                <ShieldAlert size={14} /> 裸 ReAct（无护栏直接执行）
              </strong>
              <span>{curCase.bareResult}</span>
            </div>
            <div className="compare-box is-good">
              <strong style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--ok-color)' }}>
                <ShieldCheck size={14} /> 命中护栏：{curCase.guardHit}
              </strong>
              <span>{curCase.harnessResult}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 04: Orchestration Selection Table with Scenario Highlight Filter & Live Case */}
      <section className="handbook-section" id="ch1-s4">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">04 / WORKFLOW VS AUTONOMOUS AGENT</span>
          <h3 className="handbook-sec-title">顶层编排怎么选：确定性流水线 vs 自主探险</h3>
          <p className="handbook-sec-desc">
            别一上来就追逐“全自主”。点击下面你的任务特征筛选匹配模式，<strong>点击表格任意一行</strong>即可在表下方同步查看真实案例。
          </p>
        </div>

        <div className="table-card">
          <div className="table-card-head">
            <span className="table-card-title">选型对照表 · 5 种 Workflow + 2 种自主 Agent + 混合模式</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              {ORCHESTRATION_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`seg-btn ${orchFilter === f.id ? 'active' : ''}`}
                  onClick={() => handleOrchFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="data-table-wrap">
            <table className="data-table cols-6">
              <thead>
                <tr>
                  <th>编排模式</th>
                  <th className="col-compact">类型</th>
                  <th>怎么跑？</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>确定性</th>
                  <th>最适合什么场景？</th>
                  <th>踩坑提醒</th>
                </tr>
              </thead>
              <tbody>
                {ORCHESTRATION_TABLE.map((row) => {
                  const matched = orchFilter === 'all' || row.tags.includes(orchFilter);
                  const isSelected = (orchFilter === 'all' || orchView === 'row') && row.id === curOrch.id;
                  const cls = [
                    'is-clickable',
                    isSelected ? 'is-selected' : '',
                    orchFilter !== 'all' ? (matched ? 'is-highlight' : 'is-dim') : '',
                  ].filter(Boolean).join(' ');
                  const pillCls = row.kind === 'Workflow' ? 'workflow' : row.kind === 'Hybrid' ? 'hybrid' : 'autonomous';
                  return (
                    <tr
                      key={row.id}
                      className={cls}
                      onClick={() => handleSelectOrchRow(row.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectOrchRow(row.id);
                        }
                      }}
                      tabIndex={0}
                      aria-selected={isSelected}
                    >
                      <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>
                        {isSelected ? '▸ ' : ''}
                        {row.name}
                      </td>
                      <td className="col-compact"><span className={`kind-pill ${pillCls}`}>{row.kind}</span></td>
                      <td><RichInlineText text={row.mechanism} /></td>
                      <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.certainty}</td>
                      <td><RichInlineText text={row.bestFor} /></td>
                      <td><RichInlineText text={row.watchOut} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Synchronized Case Panel: scenario flowchart in filter mode until user clicks a table row */}
          {orchFilter !== 'all' && orchView === 'scenario' && ORCHESTRATION_SCENARIO_CASES[orchFilter] ? (
            (() => {
              const sc = ORCHESTRATION_SCENARIO_CASES[orchFilter];
              return (
                <div className="orch-case-box" aria-live="polite">
                  <div className="orch-case-head">
                    <div className="orch-case-title-wrap">
                      <span className="mono orch-case-kicker">{sc.badge}</span>
                      <h4 className="orch-case-title">{sc.title}</h4>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--ink-muted)', lineHeight: 1.6 }}>
                      {sc.taskSummary}
                    </p>
                  </div>

                  <div className="orch-scenario-prompt-wrap">
                    <div className="mono orch-sub-label">基础 Prompt 示例</div>
                    <pre className="orch-prompt-pre">{sc.basePrompt}</pre>
                  </div>

                  <div className="orch-scenario-flow-wrap">
                    <div className="mono orch-sub-label">直观工作模式流程图</div>
                    <div className="orch-flow-svg-frame">
                      <OrchScenarioFlowSvg type={sc.diagramType} />
                    </div>
                  </div>

                  <div className="orch-case-why">
                    <strong>为什么这样编排：</strong>
                    <span>{sc.why}</span>
                  </div>

                  <div className="orch-hint-bar mono">
                    提示：点击上方表格任意一行（或任意模式胶囊）可切看该模式的同步案例。
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="orch-case-box" aria-live="polite">
              <div className="orch-case-head">
                <div className="orch-case-head-row">
                  <div className="orch-case-title-wrap">
                    <span className="mono orch-case-kicker">{`同步案例 · ${curOrch.example.flowType}`}</span>
                    <h4 className="orch-case-title">
                      {`${curOrch.name}：${curOrch.example.title}`}
                    </h4>
                  </div>
                  {orchFilter !== 'all' && ORCHESTRATION_SCENARIO_CASES[orchFilter] && (
                    <button
                      type="button"
                      className="ctrl-btn"
                      onClick={() => setOrchView('scenario')}
                    >
                      ← 返回当前场景流程图
                    </button>
                  )}
                </div>
                <div className="orch-case-pills">
                  {visibleOrchRows.map((row) => (
                    <button
                      key={row.id}
                      type="button"
                      className={`file-chip ${row.id === curOrch.id ? 'active' : ''}`}
                      onClick={() => handleSelectOrchRow(row.id)}
                    >
                      {row.name.replace('（生产首选）', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="orch-case-prompt">
                <span className="mono">需求示例</span>
                <span>{curOrch.example.prompt}</span>
              </div>

              <div className="orch-flow-steps">
                {curOrch.example.flow.map((stepText) => (
                  <div key={stepText} className="orch-flow-step">
                    {stepText}
                  </div>
                ))}
              </div>

              <div className="orch-case-why">
                <strong>为什么选它：</strong>
                <span>{curOrch.example.why}</span>
              </div>
            </div>
          )}

          <div className="insight-note ok" style={{ marginTop: 12 }}>
            <strong>一句话口诀：</strong>
            路径已知、涉及资金或生产写入 → <strong>Workflow 优先</strong>；探索性强、有沙箱兜底（如查 Bug、调研）→ <strong>自主 Agent 优先</strong>；真实生产大多用<strong>分层混合模式</strong>。
          </div>
        </div>
      </section>

      {/* 05: Practical Tips x Principles + Quotes & Thinking Question */}
      <section className="handbook-section" id="ch1-s5">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">05 / TIPS, PRINCIPLES & REFLECTION</span>
          <h3 className="handbook-sec-title">带走 4 条立刻能用的使用技巧，以及 3 句核心心法</h3>
          <p className="handbook-sec-desc">
            不管你是在日常用 Cursor / Claude Code / Antigravity，还是自己写脚本搭工作流，下面这 4 条技巧都直接来自本章的架构原理。
          </p>
        </div>

        <TipPrincipleList tips={CH1_TIPS} />
        <ChapterQuotesCard quotes={CH1_QUOTES} thinking={CH1_THINKING} />
      </section>
    </div>
  );
}
