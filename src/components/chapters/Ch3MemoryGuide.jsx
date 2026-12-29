import { useId, useState } from 'react';
import {
  CH3_QUOTES,
  CH3_THINKING,
  CH3_TIPS,
  CH3_TOC,
  CHUNK_COMPARE,
  FS_TREE_SAMPLE,
  FS_VS_VECTOR_TABLE,
  MEMORY_FORMS_TABLE,
  MEMORY_TIERS,
  RETRIEVAL_COMPARE_TABLE,
  RRF_DOCS,
  RRF_QUERIES,
  calcRrfScore,
} from '../../data/ch3Data.js';
import { FormulaDetailFold, FormulaStepCard } from '../FormulaFlow.jsx';
import TipPrincipleList from '../TipPrincipleList.jsx';
import ChapterQuotesCard from '../ChapterQuotesCard.jsx';
import RichInlineText from '../RichInlineText.jsx';

export default function Ch3MemoryGuide() {
  const [queryId, setQueryId] = useState('exact');
  const [chunkMode, setChunkMode] = useState('good');
  const uid = useId().replace(/:/g, '');
  const aDim = `ch3-d-${uid}`;
  const aOk = `ch3-k-${uid}`;
  const aV = `ch3-v-${uid}`;

  const curQuery = RRF_QUERIES.find((q) => q.id === queryId) || RRF_QUERIES[0];
  const rankedDocs = RRF_DOCS.map((doc) => {
    const r = doc.ranks[queryId];
    return {
      ...doc,
      bm25: r.bm25,
      dense: r.dense,
      rrf: calcRrfScore(r.bm25, r.dense, 60),
    };
  }).sort((a, b) => b.rrf - a.rrf);

  const curChunk = CHUNK_COMPARE[chunkMode];

  return (
    <div className="handbook-flow">
      <nav className="handbook-toc" aria-label="本章小节跳转">
        <span className="handbook-toc-label mono">本章导览</span>
        {CH3_TOC.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="handbook-toc-link">
            <span className="mono">{item.num}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* 01: Memory tiers & 4 storage forms */}
      <section className="handbook-section" id="ch3-s1">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">01 / MEMORY TIERS & FORMS</span>
          <h3 className="handbook-sec-title">记忆不只是存聊天记录：三层能力与四种存储形态</h3>
          <p className="handbook-sec-desc">
            上下文是短期工作台，记忆与知识库才是长期硬盘。评价一个记忆系统好不好，看<strong>事实召回、跨会话推断、偏好自适应</strong>三层；而落盘时不一定非得用自然语言。
          </p>
        </div>

        <div className="stage-grid-3">
          {MEMORY_TIERS.map((m) => (
            <div key={m.tier} className="panel-box">
              <div className="panel-kicker mono">{m.tier}</div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}>{m.desc}</p>
            </div>
          ))}
        </div>

        <div className="table-card">
          <div className="table-card-head">
            <span className="table-card-title">核心对照表 · 长期记忆的四种存储形态</span>
          </div>
          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>存储形态</th>
                  <th>长什么样？</th>
                  <th>最适合存什么？</th>
                  <th>局限提醒</th>
                </tr>
              </thead>
              <tbody>
                {MEMORY_FORMS_TABLE.map((row) => (
                  <tr key={row.form}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.form}</td>
                    <td className="mono" style={{ fontSize: '0.75rem' }}>{row.format}</td>
                    <td><RichInlineText text={row.bestFor} /></td>
                    <td><RichInlineText text={row.limit} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 02: Hybrid Search & RRF */}
      <section className="handbook-section" id="ch3-s2">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">02 / HYBRID SEARCH & RRF</span>
          <h3 className="handbook-sec-title">为什么有了向量检索，还离不开老派的 BM25？</h3>
          <p className="handbook-sec-desc">
            向量擅长懂“意思差不多”，但遇上冷门变量名、报错码和引用键就经常漂移；把 BM25 关键词排榜和向量排榜用 RRF 合起来，才是工业标配。
          </p>
        </div>

        <div className="table-card">
          <div className="table-card-head">
            <span className="table-card-title">核心对照表 · 稠密向量 vs 稀疏 BM25 vs 混合检索</span>
          </div>
          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>检索方式</th>
                  <th>核心原理</th>
                  <th>最擅长</th>
                  <th>明显短板</th>
                </tr>
              </thead>
              <tbody>
                {RETRIEVAL_COMPARE_TABLE.map((row) => (
                  <tr key={row.method}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.method}</td>
                    <td><RichInlineText text={row.mechanism} /></td>
                    <td><RichInlineText text={row.strength} /></td>
                    <td><RichInlineText text={row.weakness} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <FormulaStepCard
          step={1}
          total={1}
          title="倒数排名融合（RRF）：不依赖两路打分尺度对齐"
          tone="#4fd1c5"
          shapeTex={String.raw`k = 60`}
          tex={String.raw`\begin{aligned}
\text{RRF}(d) &= \sum_{m \in M} \frac{1}{k + r_m(d)} \\
&= \frac{1}{k + r_{\text{BM25}}(d)} + \frac{1}{k + r_{\text{Dense}}(d)}
\end{aligned}`}
          summary="只看文档在两份榜单里的名次 rₘ(d)，名次越靠前倒数越大。这样既不怕 BM25 和余弦相似度量纲不同，又能稳稳奖励“两边都靠前”的结果。"
        >
          <FormulaDetailFold title="为什么通常取常数 k = 60？" tag="直觉说明" tone="#4fd1c5">
            <p>
              分母加 60 能让排名变化更平滑：第 1 名不会以压倒性分差完全碾死其他结果，从而保证“BM25 第 1 + 向量第 3”能稳健胜过“向量第 1 + BM25 垫底”的偏差文档。
            </p>
          </FormulaDetailFold>
        </FormulaStepCard>

        {/* Light micro-interaction: Real RRF ranking switch */}
        <div className="panel-box">
          <div className="panel-label">
            <span>一点秒懂 · 切换 3 类查询看 BM25 / Dense / RRF 实时排序</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              {RRF_QUERIES.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  className={`seg-btn ${queryId === q.id ? 'active' : ''}`}
                  onClick={() => setQueryId(q.id)}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          <div className="data-table-wrap">
            <table className="data-table cols-6">
              <thead>
                <tr>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>RRF 名次</th>
                  <th style={{ whiteSpace: 'nowrap' }}>文档</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>BM25 榜</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>Dense 榜</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>RRF 总分</th>
                  <th>命中片段预览</th>
                </tr>
              </thead>
              <tbody>
                {rankedDocs.map((doc, idx) => (
                  <tr key={doc.id} className={idx === 0 ? 'is-highlight' : ''}>
                    <td className="mono col-compact" style={{ color: idx === 0 ? 'var(--ok-color)' : 'var(--ink-subtle)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                      {idx === 0 ? '★ #1' : `#${idx + 1}`}
                    </td>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{doc.title}</td>
                    <td className="mono col-compact" style={{ whiteSpace: 'nowrap' }}>{`#${doc.bm25}`}</td>
                    <td className="mono col-compact" style={{ whiteSpace: 'nowrap' }}>{`#${doc.dense}`}</td>
                    <td className="mono col-compact" style={{ color: 'var(--kv-color)', whiteSpace: 'nowrap' }}>{doc.rrf.toFixed(5)}</td>
                    <td><RichInlineText text={doc.snippet} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="insight-note ok">{curQuery.takeaway}</div>
        </div>
      </section>

      {/* 03: Chunking & Contextual Retrieval */}
      <section className="handbook-section" id="ch3-s3">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">03 / CHUNKING & CONTEXTUAL RETRIEVAL</span>
          <h3 className="handbook-sec-title">切片切碎了，神仙也搜不准：补上 1 行来源前缀</h3>
          <p className="handbook-sec-desc">
            按固定字数硬切会把“因此该设置下提升了 4.2%”这种句子切成无头孤岛；优先按 Markdown 标题边界切，再自动贴 1 行来源背景前缀。
          </p>
        </div>

        <div className="panel-box">
          <div className="panel-label">
            <span>切片前后对比 · Contextual Retrieval</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              <button type="button" className={`seg-btn ${chunkMode === 'bad' ? 'active' : ''}`} onClick={() => setChunkMode('bad')}>
                ❌ 固定字数硬切
              </button>
              <button type="button" className={`seg-btn ${chunkMode === 'good' ? 'active' : ''}`} onClick={() => setChunkMode('good')}>
                ✅ 标题切块 + 前缀
              </button>
            </div>
          </div>
          <pre className="orch-prompt-pre">{curChunk.text}</pre>
          <div className={`insight-note ${chunkMode === 'good' ? 'ok' : 'hot'}`}><RichInlineText text={curChunk.note} /></div>
        </div>
      </section>

      {/* 04: File System Paradigm & Agentic RAG */}
      <section className="handbook-section" id="ch3-s4">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">04 / FILE SYSTEM PARADIGM & AGENTIC RAG</span>
          <h3 className="handbook-sec-title">超越黑盒向量库：文件系统范式 + 智能体化 RAG</h3>
          <p className="handbook-sec-desc">
            对个人知识库和科研文献库而言，<strong>文件夹 + Markdown + Git</strong> 是最透明、最可维护的知识组织方式；而把检索变成可多轮重试的工具，才能告别“搜偏硬答”。
          </p>
        </div>

        <div className="stage-grid-2">
          <div className="table-card">
            <div className="table-card-head">
              <span className="table-card-title">黑盒向量库 vs 文件系统范式</span>
            </div>
            <div className="data-table-wrap">
              <table className="data-table cols-3">
                <thead>
                  <tr>
                    <th style={{ whiteSpace: 'nowrap' }}>对比维度</th>
                    <th>黑盒向量库</th>
                    <th>文件系统范式</th>
                  </tr>
                </thead>
                <tbody>
                  {FS_VS_VECTOR_TABLE.map((row) => (
                    <tr key={row.dim}>
                      <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.dim}</td>
                      <td><RichInlineText text={row.vector} /></td>
                      <td><RichInlineText text={row.fs} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="table-card">
            <div className="orch-sub-label mono">推荐目录结构（人和 Agent 共读共改）</div>
            <pre className="orch-prompt-pre">{FS_TREE_SAMPLE}</pre>
          </div>
        </div>

        <div className="table-card">
          <div className="orch-sub-label mono" style={{ marginBottom: 8 }}>流程对比 · 传统被动 RAG vs 智能体化 Agentic RAG</div>
          <div className="svg-wrap wide-scroll">
            <svg viewBox="0 0 720 176" role="img" aria-label="传统被动 RAG 与智能体化 Agentic RAG 决策流对比">
              <defs>
                <marker id={aDim} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#d4735e" />
                </marker>
                <marker id={aOk} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#63d48c" />
                </marker>
                <marker id={aV} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#eab354" />
                </marker>
              </defs>

              {/* Row 1: Naive RAG */}
              <text x="16" y="24" fontSize="9.5" fontFamily="var(--mono)" fontWeight="600" fill="#d4735e">传统被动 RAG（搜偏也硬答）</text>
              {[
                { x: 16, w: 120, t: '用户提问' },
                { x: 172, w: 148, t: '外部脚本搜 Top-3' },
                { x: 356, w: 148, t: '硬塞进固定 Prompt' },
                { x: 540, w: 164, t: '一次性生成（易幻觉）' },
              ].map((b, i) => (
                <g key={b.t}>
                  <rect x={b.x} y="34" width={b.w} height="36" rx="4" fill="rgba(212,115,94,0.09)" stroke="#d4735e" />
                  <text x={b.x + b.w / 2} y="56" textAnchor="middle" fontSize="9.8" fill="#f2efe9">{b.t}</text>
                  {i < 3 && <line x1={b.x + b.w} y1="52" x2={b.x + b.w + 34} y2="52" stroke="#d4735e" strokeWidth="1.4" markerEnd={`url(#${aDim})`} />}
                </g>
              ))}

              {/* Row 2: Agentic RAG */}
              <text x="16" y="102" fontSize="9.5" fontFamily="var(--mono)" fontWeight="600" fill="#63d48c">智能体化 Agentic RAG（自己掌舵取证）</text>
              {[
                { x: 16, w: 108, t: '复杂问题', c: '#7ab3f8' },
                { x: 152, w: 118, t: '拆解 + 查库', c: '#4fd1c5' },
                { x: 298, w: 126, t: '评估：证据够吗?', c: '#eab354' },
                { x: 452, w: 118, t: '改写词再查', c: '#b497f8' },
                { x: 598, w: 106, t: '有据作答', c: '#63d48c' },
              ].map((b) => (
                <g key={b.t}>
                  <rect x={b.x} y="112" width={b.w} height="36" rx="4" fill={`${b.c}1a`} stroke={b.c} />
                  <text x={b.x + b.w / 2} y="134" textAnchor="middle" fontSize="9.6" fill="#f2efe9">{b.t}</text>
                </g>
              ))}
              <line x1="124" y1="130" x2="150" y2="130" stroke="#63d48c" strokeWidth="1.4" markerEnd={`url(#${aOk})`} />
              <line x1="270" y1="130" x2="296" y2="130" stroke="#63d48c" strokeWidth="1.4" markerEnd={`url(#${aOk})`} />
              <line x1="424" y1="130" x2="450" y2="130" stroke="#eab354" strokeWidth="1.3" markerEnd={`url(#${aV})`} />
              <text x="437" y="123" textAnchor="middle" fontSize="7.6" fill="#eab354">不够</text>
              <path d="M 511 148 C 511 168, 211 168, 211 150" fill="none" stroke="#eab354" strokeWidth="1.2" strokeDasharray="4 3" markerEnd={`url(#${aV})`} />
              <path d="M 361 112 L 361 98 L 651 98 L 651 110" fill="none" stroke="#63d48c" strokeWidth="1.3" markerEnd={`url(#${aOk})`} />
              <text x="515" y="93" textAnchor="middle" fontSize="7.8" fill="#63d48c">证据充足</text>
            </svg>
          </div>
        </div>
      </section>

      {/* 05: Tips & Quotes */}
      <section className="handbook-section" id="ch3-s5">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">05 / TIPS, PRINCIPLES & REFLECTION</span>
          <h3 className="handbook-sec-title">带走 4 条知识库实战技巧，以及 3 句核心心法</h3>
        </div>
        <TipPrincipleList tips={CH3_TIPS} />
        <ChapterQuotesCard quotes={CH3_QUOTES} thinking={CH3_THINKING} />
      </section>
    </div>
  );
}
