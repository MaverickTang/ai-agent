import { useId, useState } from 'react';
import {
  CH9_QUOTES,
  CH9_THINKING,
  CH9_TIPS,
  CH9_TOC,
  EVOLUTION_LEVELS_TABLE,
  LESSON_ROUTING_CASES,
  SIGNAL_SOURCES,
  SLEEP_CODE_SAMPLE,
  SLEEP_PHASES_TABLE,
} from '../../data/ch9Data.js';
import { FormulaDetailFold, FormulaStepCard } from '../FormulaFlow.jsx';
import TipPrincipleList from '../TipPrincipleList.jsx';
import ChapterQuotesCard from '../ChapterQuotesCard.jsx';
import RichInlineText from '../RichInlineText.jsx';

export default function Ch9EvolutionGuide() {
  const [lessonId, setLessonId] = useState('l3');
  const uid = useId().replace(/:/g, '');
  const aK = `ch9-k-${uid}`;
  const aH = `ch9-h-${uid}`;

  const curLesson = LESSON_ROUTING_CASES.find((l) => l.id === lessonId) || LESSON_ROUTING_CASES[0];

  return (
    <div className="handbook-flow">
      <nav className="handbook-toc" aria-label="本章小节跳转">
        <span className="handbook-toc-label mono">本章导览</span>
        {CH9_TOC.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="handbook-toc-link">
            <span className="mono">{item.num}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* 01: Signal sources */}
      <section className="handbook-section" id="ch9-s1">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">01 / LEARNING SIGNALS</span>
          <h3 className="handbook-sec-title">好系统不是永不犯错，而是不在同一个坑里摔两次</h3>
          <p className="handbook-sec-desc">持续进化不靠凭空脑补，而是从真实运行轨迹里捕获三类高价值反馈信号：</p>
        </div>

        <div className="stage-grid-3">
          {SIGNAL_SOURCES.map((s) => (
            <div key={s.src} className="panel-box">
              <div className="panel-kicker mono">{s.src}</div>
              <p style={{ margin: '0 0 6px', fontSize: '0.82rem', color: 'var(--ink)' }}>{s.example}</p>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--ink-muted)', lineHeight: 1.58 }}>{s.action}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02: 4-tier Evolution Ladder */}
      <section className="handbook-section" id="ch9-s2">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">02 / FOUR EVOLUTION PATHS</span>
          <h3 className="handbook-sec-title">核心决策表：一次教训该沉淀到哪一级？</h3>
        </div>

        <FormulaStepCard
          step={1}
          total={1}
          title="经验沉淀四级递进法则（越靠左越轻、越稳）"
          tone="#52d1a0"
          tex={String.raw`\begin{gathered}
\text{知识 (Markdown)} \to \text{指令 (Skill)} \\
\to \text{程序 (Code)} \\
\to \text{参数 (Weights)}
\end{gathered}`}
          summary="绝大部分问题停在前三级就能又快又稳地根治；只有极高频且说不清的直觉，才值得升阶到微调参数。"
        >
          <FormulaDetailFold title="为什么说“能写成程序就别用自然语言求模型”？" tag="工程原则" tone="#52d1a0">
            <p>
              比如核对 LaTeX 引用是否在 <code>refs.bib</code> 里，写成 10 行 Python 检查器只需 5 毫秒、零 Token 费用且 100% 稳定；写进 Prompt 叮嘱模型反而每次都要烧 Token 还可能漏看。
            </p>
          </FormulaDetailFold>
        </FormulaStepCard>

        <div className="table-card">
          <div className="table-card-head">
            <span className="table-card-title">点选下面一条真实教训，自动高亮它最该落盘的层级</span>
          </div>
          <div className="sub-toolbar">
            {LESSON_ROUTING_CASES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`seg-btn ${lessonId === c.id ? 'active' : ''}`}
                onClick={() => setLessonId(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="data-table-wrap">
            <table className="data-table cols-5">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>演化层级</th>
                  <th>表现形态</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>生效速度</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>回滚难度</th>
                  <th>最适合存什么？</th>
                </tr>
              </thead>
              <tbody>
                {EVOLUTION_LEVELS_TABLE.map((row) => (
                  <tr key={row.id} className={curLesson.target === row.id ? 'is-highlight' : ''}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>
                      {curLesson.target === row.id ? '★ ' : ''}
                      {row.level}
                    </td>
                    <td><RichInlineText text={row.form} /></td>
                    <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.speed}</td>
                    <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.rollback}</td>
                    <td><RichInlineText text={row.bestFor} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="insight-note ok"><strong>推荐归宿：</strong><RichInlineText text={curLesson.reason} /></div>
        </div>
      </section>

      {/* 03: Benchmark Guard */}
      <section className="handbook-section" id="ch9-s3">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">03 / BENCHMARK GUARD</span>
          <h3 className="handbook-sec-title">防越学越偏：新规则合并前必须过“回归守门员”</h3>
        </div>

        <div className="table-card">
          <div className="svg-wrap wide-scroll">
            <svg viewBox="0 0 720 120" role="img" aria-label="自进化安全守门流程图：候选规则进影子沙箱，经黄金回归集验证通过才合并">
              <defs>
                <marker id={aK} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#63d48c" />
                </marker>
                <marker id={aH} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#d4735e" />
                </marker>
              </defs>
              {[
                { x: 14, w: 140, t: '候选经验/新规则', s: '从失败轨迹提炼', c: '#eab354' },
                { x: 184, w: 148, t: '影子分支测试', s: '不碰生产主干', c: '#7ab3f8' },
                { x: 362, w: 162, t: '黄金回归集 (Guard)', s: '历史基准全部重跑', c: '#b497f8' },
                { x: 556, w: 150, t: '带版本号合并', s: '随时可 Git 回滚', c: '#63d48c' },
              ].map((b, i) => (
                <g key={b.t}>
                  <rect x={b.x} y="20" width={b.w} height="54" rx="4" fill={`${b.c}18`} stroke={b.c} />
                  <text x={b.x + b.w / 2} y="43" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2efe9">{b.t}</text>
                  <text x={b.x + b.w / 2} y="61" textAnchor="middle" fontSize="8.4" fill={b.c}>{b.s}</text>
                  {i < 3 && <line x1={b.x + b.w} y1="47" x2={b.x + b.w + 28} y2="47" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${aK})`} />}
                </g>
              ))}
              <path d="M 443 74 L 443 99 L 258 99 L 258 76" fill="none" stroke="#d4735e" strokeWidth="1.3" strokeDasharray="4 3" markerEnd={`url(#${aH})`} />
              <text x="350" y="113" textAnchor="middle" fontSize="8.4" fill="#d4735e">若搞崩任一老任务 → 自动拦回丢弃</text>
            </svg>
          </div>
        </div>
      </section>

      {/* 04: Sleep Learning */}
      <section className="handbook-section" id="ch9-s4">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">04 / SLEEP LEARNING</span>
          <h3 className="handbook-sec-title">生物学启发：昼夜双相位“睡眠学习”</h3>
          <p className="handbook-sec-desc">白天边干活边重构大脑容易过载；把记录与整流拆开，系统才能越用越轻盈。</p>
        </div>

        <div className="stage-grid-2">
          <div className="table-card">
            <div className="data-table-wrap">
              <table className="data-table cols-3">
                <thead>
                  <tr>
                    <th style={{ whiteSpace: 'nowrap' }}>相位</th>
                    <th>目标</th>
                    <th>具体动作</th>
                  </tr>
                </thead>
                <tbody>
                  {SLEEP_PHASES_TABLE.map((row) => (
                    <tr key={row.phase}>
                      <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.phase}</td>
                      <td><RichInlineText text={row.goal} /></td>
                      <td><RichInlineText text={row.ops} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="table-card">
            <div className="orch-sub-label mono">夜间离线整理任务参考骨架</div>
            <pre className="orch-prompt-pre">{SLEEP_CODE_SAMPLE}</pre>
          </div>
        </div>
      </section>

      {/* 05: Tips & Quotes */}
      <section className="handbook-section" id="ch9-s5">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">05 / TIPS, PRINCIPLES & REFLECTION</span>
          <h3 className="handbook-sec-title">带走 4 条持续进化技巧，以及 3 句核心心法</h3>
        </div>
        <TipPrincipleList tips={CH9_TIPS} />
        <ChapterQuotesCard quotes={CH9_QUOTES} thinking={CH9_THINKING} />
      </section>
    </div>
  );
}
