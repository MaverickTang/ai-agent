import { useId, useState } from 'react';
import {
  API_VS_CODE_TABLE,
  CH5_QUOTES,
  CH5_THINKING,
  CH5_TIPS,
  CH5_TOC,
  EDIT_DIFF_SAMPLES,
  EDIT_MODES_TABLE,
  META_CAPABILITIES_TABLE,
} from '../../data/ch5Data.js';
import TipPrincipleList from '../TipPrincipleList.jsx';
import ChapterQuotesCard from '../ChapterQuotesCard.jsx';
import RichInlineText from '../RichInlineText.jsx';

export default function Ch5CodingGuide() {
  const [editMode, setEditMode] = useState('replace');
  const uid = useId().replace(/:/g, '');
  const aQ = `ch5-q-${uid}`;
  const aK = `ch5-k-${uid}`;
  const aH = `ch5-h-${uid}`;

  const curDiff = EDIT_DIFF_SAMPLES[editMode];

  return (
    <div className="handbook-flow">
      <nav className="handbook-toc" aria-label="本章小节跳转">
        <span className="handbook-toc-label mono">本章导览</span>
        {CH5_TOC.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="handbook-toc-link">
            <span className="mono">{item.num}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* 01: Code as universal API */}
      <section className="handbook-section" id="ch5-s1">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">01 / CODE AS UNIVERSAL API</span>
          <h3 className="handbook-sec-title">为什么最强的通用 Agent，内核全都是 Coding Agent？</h3>
          <p className="handbook-sec-desc">
            与其给每个细碎需求单独开发 REST 插件，不如给 Agent 一个受限的 Python/Bash 解释器和文件目录——<strong>代码是表达复杂逻辑的终极通用语言</strong>。
          </p>
        </div>

        <div className="table-card">
          <div className="table-card-head">
            <span className="table-card-title">核心对照表 · 堆砌专用 API vs 代码 + 文件系统</span>
          </div>
          <div className="data-table-wrap">
            <table className="data-table cols-3">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>对比维度</th>
                  <th>专用 API 集合</th>
                  <th>代码 + 文件系统范式</th>
                </tr>
              </thead>
              <tbody>
                {API_VS_CODE_TABLE.map((row) => (
                  <tr key={row.dim}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.dim}</td>
                    <td><RichInlineText text={row.api} /></td>
                    <td><RichInlineText text={row.code} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 02: 3 Editing paradigms */}
      <section className="handbook-section" id="ch5-s2">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">02 / FILE EDITING PARADIGMS</span>
          <h3 className="handbook-sec-title">改文件三大流派：为什么“精确块替换”是唯一稳解？</h3>
        </div>

        <div className="table-card">
          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>编辑流派</th>
                  <th>做法</th>
                  <th>典型翻车风险</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>工程建议</th>
                </tr>
              </thead>
              <tbody>
                {EDIT_MODES_TABLE.map((row) => (
                  <tr key={row.mode}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.mode}</td>
                    <td><RichInlineText text={row.how} /></td>
                    <td><RichInlineText text={row.risk} /></td>
                    <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.verdict}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-label">
            <span>直观对比 · 同样把 train.py 的 lr=0.1 改成 1e-3</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              {Object.entries(EDIT_DIFF_SAMPLES).map(([k, v]) => (
                <button
                  key={k}
                  type="button"
                  className={`seg-btn ${editMode === k ? 'active' : ''}`}
                  onClick={() => setEditMode(k)}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>
          <pre className="orch-prompt-pre">{curDiff.code}</pre>
          <div className={`insight-note ${curDiff.tone}`}>{curDiff.summary}</div>
        </div>
      </section>

      {/* 03: Test-driven self-correction loop */}
      <section className="handbook-section" id="ch5-s3">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">03 / TEST-DRIVEN SELF-CORRECTION</span>
          <h3 className="handbook-sec-title">测试驱动的自愈闭环：别把报错扔给用户，自己修绿再交卷</h3>
        </div>

        <div className="table-card">
          <div className="svg-wrap wide-scroll">
            <svg viewBox="0 0 720 166" role="img" aria-label="Coding Agent 测试驱动自愈闭环流程图">
              <defs>
                <marker id={aQ} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#7ab3f8" />
                </marker>
                <marker id={aK} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#63d48c" />
                </marker>
                <marker id={aH} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#d4735e" />
                </marker>
              </defs>

              {[
                { x: 14, w: 122, t: '1. 探索定位', s: 'grep / find 调用链', c: '#4fd1c5' },
                { x: 162, w: 126, t: '2. 精确块编辑', s: 'old_str → new_str', c: '#7ab3f8' },
                { x: 314, w: 132, t: '3. 自动验证', s: 'Linter / pytest', c: '#eab354' },
                { x: 472, w: 102, t: '全部通过?', s: '检查退出码', c: '#b497f8' },
                { x: 600, w: 106, t: '4. 绿灯交付', s: '附变更摘要', c: '#63d48c' },
              ].map((b) => (
                <g key={b.t}>
                  <rect x={b.x} y="30" width={b.w} height="56" rx="4" fill={`${b.c}18`} stroke={b.c} strokeWidth="1.2" />
                  <text x={b.x + b.w / 2} y="53" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2efe9">{b.t}</text>
                  <text x={b.x + b.w / 2} y="71" textAnchor="middle" fontSize="8.3" fontFamily="var(--mono)" fill={b.c}>{b.s}</text>
                </g>
              ))}

              <line x1="136" y1="58" x2="160" y2="58" stroke="#7ab3f8" strokeWidth="1.5" markerEnd={`url(#${aQ})`} />
              <line x1="288" y1="58" x2="312" y2="58" stroke="#7ab3f8" strokeWidth="1.5" markerEnd={`url(#${aQ})`} />
              <line x1="446" y1="58" x2="470" y2="58" stroke="#7ab3f8" strokeWidth="1.5" markerEnd={`url(#${aQ})`} />
              <line x1="574" y1="58" x2="598" y2="58" stroke="#63d48c" strokeWidth="1.6" markerEnd={`url(#${aK})`} />
              <text x="586" y="49" textAnchor="middle" fontSize="8.2" fill="#63d48c">是</text>

              {/* Retry loop */}
              <path d="M 523 86 L 523 132 L 225 132 L 225 88" fill="none" stroke="#d4735e" strokeWidth="1.5" strokeDasharray="5 4" markerEnd={`url(#${aH})`} />
              <rect x="262" y="122" width="224" height="20" rx="10" fill="#0f0f11" stroke="rgba(212,115,94,0.45)" />
              <text x="374" y="135.5" textAnchor="middle" fontSize="8.6" fill="#d4735e">报错 → 捕获 Traceback 回填上下文自愈修复</text>
            </svg>
          </div>
        </div>
      </section>

      {/* 04: 6 Meta-capabilities */}
      <section className="handbook-section" id="ch5-s4">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">04 / SIX META-CAPABILITIES</span>
          <h3 className="handbook-sec-title">不止写软件：代码赋予 Agent 的六大元能力</h3>
          <p className="handbook-sec-desc">
            一旦学会“遇到难题自己写脚本”，Agent 就从单纯的<strong>工具使用者</strong>蜕变成<strong>工具制造者（Bootstrap 自举）</strong>。
          </p>
        </div>

        <div className="stage-grid-3">
          {META_CAPABILITIES_TABLE.map((item) => (
            <div key={item.cap} className="panel-box">
              <div className="panel-kicker mono">{item.cap}</div>
              <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--ink-muted)', lineHeight: 1.62 }}>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 05: Tips & Quotes */}
      <section className="handbook-section" id="ch5-s5">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">05 / TIPS, PRINCIPLES & REFLECTION</span>
          <h3 className="handbook-sec-title">带走 4 条 Coding Agent 实战技巧，以及 3 句核心心法</h3>
        </div>
        <TipPrincipleList tips={CH5_TIPS} />
        <ChapterQuotesCard quotes={CH5_QUOTES} thinking={CH5_THINKING} />
      </section>
    </div>
  );
}
