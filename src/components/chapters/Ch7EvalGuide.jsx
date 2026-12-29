import { useId, useState } from 'react';
import {
  ABLATION_TABLE,
  CH7_QUOTES,
  CH7_THINKING,
  CH7_TIPS,
  CH7_TOC,
  JUDGE_BIASES_TABLE,
  PASS_PRESETS,
  TRACE_FIELDS_TABLE,
  calcPassAtKApprox,
  calcPassPowK,
} from '../../data/ch7Data.js';
import { FormulaDetailFold, FormulaStepCard } from '../FormulaFlow.jsx';
import TipPrincipleList from '../TipPrincipleList.jsx';
import ChapterQuotesCard from '../ChapterQuotesCard.jsx';
import RichInlineText from '../RichInlineText.jsx';

export default function Ch7EvalGuide() {
  const [stepP, setStepP] = useState(0.8);
  const uid = useId().replace(/:/g, '');
  const aK = `ch7-k-${uid}`;
  const aH = `ch7-h-${uid}`;

  const kValues = [1, 3, 5, 10];
  const stepPct = Math.round(stepP * 100);
  const formatPassAtK = (val) => (val >= 99.995 ? '>99.99%' : `${val.toFixed(2)}%`);

  return (
    <div className="handbook-flow">
      <nav className="handbook-toc" aria-label="本章小节跳转">
        <span className="handbook-toc-label mono">本章导览</span>
        {CH7_TOC.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="handbook-toc-link">
            <span className="mono">{item.num}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* 01: Pass@k vs Pass^k */}
      <section className="handbook-section" id="ch7-s1">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">01 / PASS@K VS PASS^K</span>
          <h3 className="handbook-sec-title">戳破直觉的算术题：为什么 80% 成功率上线就翻车？</h3>
          <p className="handbook-sec-desc">
            统一用<strong>单次任务成功率 p</strong> 和<strong>独立执行次数 k</strong> 来算两本账：论文喜欢报 <strong>Pass@k</strong>（独立试 k 次至少成功 1 次，看上限）；但真实业务要求 <strong>Pass^k</strong>（连续 k 次独立执行全部成功，看下限）。同理，若一条流水线有 k 个独立串联步骤且每步成功率均为 p，端到端成功率同样服从 p^k 悬崖。
          </p>
        </div>

        <FormulaStepCard
          step={1}
          total={1}
          title="学术上限 vs 商用生死线"
          tone="#b497f8"
          tex={String.raw`\begin{aligned}
\text{Pass@}k &\approx 1 - (1 - p)^k \quad \text{（至少成功 1 次）} \\
\text{Pass}^k &= p^k \quad \text{（连续 } k \text{ 次全部成功）}
\end{aligned}`}
          summary="这是全书最值得算明白的一道乘法题：k 越大，每次微小的失败概率都会被指数级放大。"
        >
          <FormulaDetailFold title="为什么工业界常要求单次/单步可靠性达到 99%+？" tag="算账直觉" tone="#b497f8">
            <p>
              点击下面三档按钮或拖动滑块就能看见：当单次成功率 p 从 80% 提到 99%，连续 5 次全过（或 5 个独立串联步骤端到端通过）的可靠性会从惨淡的 <strong>32.8%</strong> 跃升到稳健的 <strong>95.1%</strong>。
            </p>
          </FormulaDetailFold>
        </FormulaStepCard>

        <div className="panel-box">
          <div className="panel-label">
            <span>一点秒懂 · 调节单次成功率 p 对比 Pass@k 与 Pass^k</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              {PASS_PRESETS.map((preset) => (
                <button
                  key={preset.p}
                  type="button"
                  className={`seg-btn ${Math.abs(stepP - preset.p) < 0.001 ? 'active' : ''}`}
                  onClick={() => setStepP(preset.p)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pass-slider-bar">
            <label htmlFor="ch7-p-slider" className="mono">
              {`单次成功率 p = ${stepPct}%`}
            </label>
            <input
              id="ch7-p-slider"
              type="range"
              min={50}
              max={99}
              step={1}
              value={stepPct}
              onChange={(e) => setStepP(Number(e.target.value) / 100)}
            />
          </div>

          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>独立执行次数 k</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>Pass@k（能力上限）</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>Pass^k（真实可用率）</th>
                  <th>体感解读</th>
                </tr>
              </thead>
              <tbody>
                {kValues.map((k) => {
                  const atK = calcPassAtKApprox(stepP, k) * 100;
                  const powK = calcPassPowK(stepP, k) * 100;
                  const feel = powK >= 90 ? '商用稳健' : powK >= 70 ? '勉强可用，偶有翻车' : '用户频繁报错，不可直接上线';
                  return (
                    <tr key={k} className={k === 5 ? 'is-highlight' : ''}>
                      <td className="mono col-compact" style={{ whiteSpace: 'nowrap', color: 'var(--ink)' }}>{`k = ${k}`}</td>
                      <td className="mono col-compact" style={{ color: 'var(--q-color)', whiteSpace: 'nowrap' }}>{formatPassAtK(atK)}</td>
                      <td className="mono col-compact" style={{ color: powK >= 90 ? 'var(--ok-color)' : powK >= 65 ? 'var(--v-color)' : 'var(--hot-color)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                        {`${powK.toFixed(1)}%`}
                      </td>
                      <td>{feel}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 02: LLM-as-a-Judge */}
      <section className="handbook-section" id="ch7-s2">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">02 / LLM-AS-A-JUDGE GOVERNANCE</span>
          <h3 className="handbook-sec-title">让大模型当考官批作业：必须提前治好四大偏见</h3>
        </div>

        <div className="table-card">
          <div className="data-table-wrap">
            <table className="data-table cols-3">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>典型偏见</th>
                  <th>翻车表现</th>
                  <th>工程治理措施</th>
                </tr>
              </thead>
              <tbody>
                {JUDGE_BIASES_TABLE.map((row) => (
                  <tr key={row.bias}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.bias}</td>
                    <td><RichInlineText text={row.symptom} /></td>
                    <td><RichInlineText text={row.fix} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 03: Prefix Replay */}
      <section className="handbook-section" id="ch7-s3">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">03 / PREFIX REPLAY REGRESSION</span>
          <h3 className="handbook-sec-title">轨迹前缀回归（Prefix Replay）：诊断长链路 Bug 的手术刀</h3>
          <p className="handbook-sec-desc">
            前 17 步全对、第 18 步传错参数时，<strong>别从第 1 步全量重跑</strong>——冻结黄金前缀直接从分歧点切开换新 Harness 重测，省下 90%+ 费用和时间。
          </p>
        </div>

        <div className="table-card">
          <div className="svg-wrap wide-scroll">
            <svg viewBox="0 0 720 144" role="img" aria-label="轨迹前缀回放：冻结前 17 步黄金前缀，在第 18 步分叉对照旧与新 Harness">
              <defs>
                <marker id={aH} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#d4735e" />
                </marker>
                <marker id={aK} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#63d48c" />
                </marker>
              </defs>

              {/* Golden prefix */}
              <rect x="16" y="42" width="234" height="58" rx="4" fill="rgba(79,209,197,0.1)" stroke="#4fd1c5" strokeWidth="1.4" />
              <text x="133" y="65" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#f2efe9">冻结黄金前缀（Step 1 → 17）</text>
              <text x="133" y="84" textAnchor="middle" fontSize="8.5" fontFamily="var(--mono)" fill="#4fd1c5">录像直接注入 · 0 重复算力开销</text>

              {/* Old fork */}
              <path d="M 250 62 L 298 34 L 318 34" fill="none" stroke="#d4735e" strokeWidth="1.4" markerEnd={`url(#${aH})`} />
              <rect x="320" y="14" width="212" height="40" rx="4" fill="rgba(212,115,94,0.12)" stroke="#d4735e" />
              <text x="426" y="38" textAnchor="middle" fontSize="9.4" fill="#d4735e">旧 Harness · Step 18 传错参 (FAIL)</text>

              {/* New fork */}
              <path d="M 250 82 L 298 106 L 318 106" fill="none" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${aK})`} />
              <rect x="320" y="86" width="212" height="40" rx="4" fill="rgba(99,212,140,0.12)" stroke="#63d48c" />
              <text x="426" y="110" textAnchor="middle" fontSize="9.4" fill="#f2efe9">新 Harness · Step 18&apos; 纠正 (PASS)</text>

              {/* Continue to success */}
              <line x1="532" y1="106" x2="564" y2="106" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${aK})`} />
              <rect x="566" y="86" width="138" height="40" rx="4" fill="rgba(99,212,140,0.16)" stroke="#63d48c" strokeWidth="1.4" />
              <text x="635" y="110" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#63d48c">Step 19→20 成功</text>
            </svg>
          </div>
        </div>
      </section>

      {/* 04: Ablation & Observability */}
      <section className="handbook-section" id="ch7-s4">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">04 / ABLATION & OBSERVABILITY</span>
          <h3 className="handbook-sec-title">消融实验照妖镜 + 全链路 Trace 体检单</h3>
        </div>

        <div className="stage-grid-2">
          <div className="table-card">
            <div className="table-card-head">
              <span className="table-card-title">消融实验示例（逐个特性开关验证）</span>
            </div>
            <div className="data-table-wrap">
              <table className="data-table cols-4">
                <thead>
                  <tr>
                    <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>实验组</th>
                    <th>变更</th>
                    <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>得分</th>
                    <th>结论</th>
                  </tr>
                </thead>
                <tbody>
                  {ABLATION_TABLE.map((row) => (
                    <tr key={row.run} className={row.run === 'Run 2' ? 'is-highlight' : ''}>
                      <td className="mono col-compact" style={{ whiteSpace: 'nowrap', color: 'var(--ink)' }}>{row.run}</td>
                      <td><RichInlineText text={row.flags} /></td>
                      <td className="mono col-compact" style={{ whiteSpace: 'nowrap' }}>{row.score}</td>
                      <td><RichInlineText text={row.verdict} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="table-card">
            <div className="table-card-head">
              <span className="table-card-title">全链路可观测必备字段（Trace）</span>
            </div>
            <div className="data-table-wrap">
              <table className="data-table cols-2">
                <thead>
                  <tr>
                    <th style={{ whiteSpace: 'nowrap' }}>字段</th>
                    <th>用途</th>
                  </tr>
                </thead>
                <tbody>
                  {TRACE_FIELDS_TABLE.map((row) => (
                    <tr key={row.field}>
                      <td className="mono" style={{ color: 'var(--kv-color)', whiteSpace: 'nowrap', fontSize: '0.73rem' }}>{row.field}</td>
                      <td><RichInlineText text={row.role} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 05: Tips & Quotes */}
      <section className="handbook-section" id="ch7-s5">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">05 / TIPS, PRINCIPLES & REFLECTION</span>
          <h3 className="handbook-sec-title">带走 4 条评估与排错技巧，以及 4 句核心心法</h3>
        </div>
        <TipPrincipleList tips={CH7_TIPS} />
        <ChapterQuotesCard quotes={CH7_QUOTES} thinking={CH7_THINKING} />
      </section>
    </div>
  );
}
