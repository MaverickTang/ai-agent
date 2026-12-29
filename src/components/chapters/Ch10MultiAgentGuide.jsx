import { useId, useState } from 'react';
import {
  CH10_QUOTES,
  CH10_THINKING,
  CH10_TIPS,
  CH10_TOC,
  CTX_SHARE_TABLE,
  FINALE_BLUEPRINTS,
  LEGITIMATE_REASONS,
  SIX_FAILURES_TABLE,
  TOPOLOGIES_TABLE,
} from '../../data/ch10Data.js';
import TipPrincipleList from '../TipPrincipleList.jsx';
import ChapterQuotesCard from '../ChapterQuotesCard.jsx';
import RichInlineText from '../RichInlineText.jsx';

export default function Ch10MultiAgentGuide() {
  const [failId, setFailId] = useState('surrender');
  const [blueprintId, setBlueprintId] = useState('academic');
  const uid = useId().replace(/:/g, '');
  const aQ = `ch10-q-${uid}`;

  const curFail = SIX_FAILURES_TABLE.find((f) => f.id === failId) || SIX_FAILURES_TABLE[0];
  const curBp = FINALE_BLUEPRINTS[blueprintId];

  return (
    <div className="handbook-flow">
      <nav className="handbook-toc" aria-label="本章小节跳转">
        <span className="handbook-toc-label mono">本章导览</span>
        {CH10_TOC.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="handbook-toc-link">
            <span className="mono">{item.num}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* 01: Demystify Multi-Agent */}
      <section className="handbook-section" id="ch10-s1">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">01 / WHEN MULTI-AGENT REALLY MATTERS</span>
          <h3 className="handbook-sec-title">先祛魅：90% 宣称需要多 Agent 的任务，单 Agent 配好工具就够</h3>
          <p className="handbook-sec-desc">盲目拆分角色只会让它们后台互相吹捧、延迟翻倍、账单暴涨。真正不可替代的只有这 3 个理由：</p>
        </div>

        <div className="stage-grid-3">
          {LEGITIMATE_REASONS.map((r) => (
            <div key={r.title} className="panel-box">
              <div className="panel-kicker mono">{r.title}</div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)', lineHeight: 1.64 }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02: Context sharing & 3 Topologies */}
      <section className="handbook-section" id="ch10-s2">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">02 / CONTEXT & THREE TOPOLOGIES</span>
          <h3 className="handbook-sec-title">共享 vs 隔离上下文，以及三大经典协作拓扑</h3>
        </div>

        <div className="table-card">
          <div className="svg-wrap wide-scroll" style={{ marginBottom: 12 }}>
            <svg viewBox="0 0 720 132" role="img" aria-label="三大经典多 Agent 协作拓扑：对等 P2P、分级主管 Supervisor 与共享文件系统黑板">
              <defs>
                <marker id={aQ} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#7ab3f8" />
                </marker>
              </defs>

              {/* 1. P2P */}
              <rect x="12" y="12" width="218" height="108" rx="4" fill="#101015" stroke="rgba(122,179,248,0.4)" />
              <text x="121" y="31" textAnchor="middle" fontSize="9.6" fontFamily="var(--mono)" fill="#7ab3f8">1. 对等协作 (P2P)</text>
              <rect x="26" y="54" width="76" height="36" rx="4" fill="rgba(122,179,248,0.14)" stroke="#7ab3f8" />
              <text x="64" y="76" textAnchor="middle" fontSize="9.2" fill="#f2efe9">提议者</text>
              <rect x="140" y="54" width="76" height="36" rx="4" fill="rgba(212,115,94,0.14)" stroke="#d4735e" />
              <text x="178" y="76" textAnchor="middle" fontSize="9.2" fill="#f2efe9">审核者</text>
              <line x1="102" y1="67" x2="138" y2="67" stroke="#7ab3f8" strokeWidth="1.3" markerEnd={`url(#${aQ})`} />
              <line x1="140" y1="77" x2="104" y2="77" stroke="#7ab3f8" strokeWidth="1.3" markerEnd={`url(#${aQ})`} />
              <text x="121" y="108" textAnchor="middle" fontSize="8" fill="#8c8a85">限 ≤3 轮防无休止互掐</text>

              {/* 2. Supervisor */}
              <rect x="251" y="12" width="218" height="108" rx="4" fill="#101015" stroke="rgba(234,179,84,0.4)" />
              <text x="360" y="31" textAnchor="middle" fontSize="9.6" fontFamily="var(--mono)" fill="#eab354">2. 分级主管 (Supervisor)</text>
              <rect x="310" y="40" width="100" height="24" rx="3" fill="rgba(234,179,84,0.16)" stroke="#eab354" />
              <text x="360" y="56" textAnchor="middle" fontSize="8.8" fill="#f2efe9">主管 Agent</text>
              <rect x="266" y="82" width="54" height="24" rx="3" fill="#17171d" stroke="#8c8a85" />
              <text x="293" y="98" textAnchor="middle" fontSize="8.1" fill="#f2efe9">调研</text>
              <rect x="333" y="82" width="54" height="24" rx="3" fill="#17171d" stroke="#8c8a85" />
              <text x="360" y="98" textAnchor="middle" fontSize="8.1" fill="#f2efe9">实验</text>
              <rect x="400" y="82" width="54" height="24" rx="3" fill="#17171d" stroke="#8c8a85" />
              <text x="427" y="98" textAnchor="middle" fontSize="8.1" fill="#f2efe9">写作</text>
              <line x1="335" y1="64" x2="293" y2="81" stroke="#eab354" strokeWidth="1.2" />
              <line x1="360" y1="64" x2="360" y2="81" stroke="#eab354" strokeWidth="1.2" />
              <line x1="385" y1="64" x2="427" y2="81" stroke="#eab354" strokeWidth="1.2" />

              {/* 3. Blackboard */}
              <rect x="490" y="12" width="218" height="108" rx="4" fill="#101015" stroke="rgba(99,212,140,0.4)" />
              <text x="599" y="31" textAnchor="middle" fontSize="9.6" fontFamily="var(--mono)" fill="#63d48c">3. 黑板模式 (推荐)</text>
              <rect x="506" y="42" width="52" height="22" rx="3" fill="#17171d" stroke="#8c8a85" />
              <text x="532" y="56.5" textAnchor="middle" fontSize="8" fill="#f2efe9">Agent 1</text>
              <rect x="573" y="42" width="52" height="22" rx="3" fill="#17171d" stroke="#8c8a85" />
              <text x="599" y="56.5" textAnchor="middle" fontSize="8" fill="#f2efe9">Agent 2</text>
              <rect x="640" y="42" width="52" height="22" rx="3" fill="#17171d" stroke="#8c8a85" />
              <text x="666" y="56.5" textAnchor="middle" fontSize="8" fill="#f2efe9">Agent 3</text>
              <rect x="520" y="82" width="158" height="26" rx="4" fill="rgba(99,212,140,0.14)" stroke="#63d48c" />
              <text x="599" y="99" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="#63d48c">共享文件系统 (唯一真相)</text>
              <line x1="532" y1="64" x2="560" y2="81" stroke="#63d48c" strokeWidth="1.2" />
              <line x1="599" y1="64" x2="599" y2="81" stroke="#63d48c" strokeWidth="1.2" />
              <line x1="666" y1="64" x2="638" y2="81" stroke="#63d48c" strokeWidth="1.2" />
            </svg>
          </div>

          <div className="data-table-wrap" style={{ marginBottom: 12 }}>
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>上下文策略</th>
                  <th>运行原理</th>
                  <th>优势</th>
                  <th>明显缺陷</th>
                </tr>
              </thead>
              <tbody>
                {CTX_SHARE_TABLE.map((row) => (
                  <tr key={row.mode}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.mode}</td>
                    <td><RichInlineText text={row.how} /></td>
                    <td><RichInlineText text={row.pros} /></td>
                    <td><RichInlineText text={row.cons} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>协作拓扑</th>
                  <th>连接形状</th>
                  <th>最适场景</th>
                  <th>必备护栏</th>
                </tr>
              </thead>
              <tbody>
                {TOPOLOGIES_TABLE.map((row) => (
                  <tr key={row.topo}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.topo}</td>
                    <td><RichInlineText text={row.shape} /></td>
                    <td><RichInlineText text={row.bestFor} /></td>
                    <td><RichInlineText text={row.guard} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 03: 6 Failure Modes */}
      <section className="handbook-section" id="ch10-s3">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">03 / SIX FAILURE MODES</span>
          <h3 className="handbook-sec-title">工业排雷表：多 Agent 最容易栽进的 6 个大坑</h3>
          <p className="handbook-sec-desc">点击表格任意一行，下方同步展开该失败模式的真实翻车现场。</p>
        </div>

        <div className="table-card">
          <div className="data-table-wrap">
            <table className="data-table cols-3">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>失败模式</th>
                  <th>典型症状</th>
                  <th>工程防范解法</th>
                </tr>
              </thead>
              <tbody>
                {SIX_FAILURES_TABLE.map((row) => {
                  const sel = row.id === curFail.id;
                  return (
                    <tr
                      key={row.id}
                      className={`is-clickable ${sel ? 'is-selected' : ''}`}
                      onClick={() => setFailId(row.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setFailId(row.id);
                        }
                      }}
                      tabIndex={0}
                      aria-selected={sel}
                    >
                      <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>
                        {sel ? '▸ ' : ''}
                        {row.name}
                      </td>
                      <td><RichInlineText text={row.symptom} /></td>
                      <td><RichInlineText text={row.fix} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="compare-pair" style={{ marginTop: 12 }}>
            <div className="compare-box is-bad">
              <strong>翻车现场 · {curFail.name}</strong>
              <span><RichInlineText text={curFail.scene} /></span>
            </div>
            <div className="compare-box is-good">
              <strong>可落地的守卫配置 / 规则</strong>
              <span><RichInlineText text={curFail.guardSnippet} /></span>
            </div>
          </div>
        </div>
      </section>

      {/* 04: Finale Blueprints */}
      <section className="handbook-section" id="ch10-s4">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">04 / GRAND FINALE · END-TO-END BLUEPRINTS</span>
          <h3 className="handbook-sec-title">全书终章总装：把 10 章知识拼进你的两大真实工作流</h3>
        </div>

        <div className="panel-box">
          <div className="sub-toolbar">
            <button
              type="button"
              className={`seg-btn ${blueprintId === 'academic' ? 'active' : ''}`}
              onClick={() => setBlueprintId('academic')}
            >
              蓝图 A：学术研究全流程
            </button>
            <button
              type="button"
              className={`seg-btn ${blueprintId === 'pkm' ? 'active' : ''}`}
              onClick={() => setBlueprintId('pkm')}
            >
              蓝图 B：个人自进化知识库
            </button>
          </div>

          <p style={{ margin: '0 0 12px', fontSize: '0.86rem', color: 'var(--ink-muted)' }}><RichInlineText text={curBp.summary} /></p>

          <div className="data-table-wrap">
            <table className="data-table cols-3">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>阶段 / 层级</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>对应章节</th>
                  <th>怎么落地执行？</th>
                </tr>
              </thead>
              <tbody>
                {curBp.stages.map((st) => (
                  <tr key={st.stage}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{st.stage}</td>
                    <td className="mono col-compact" style={{ color: 'var(--k-color)', whiteSpace: 'nowrap' }}>{st.chapters}</td>
                    <td><RichInlineText text={st.detail} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 05: Tips & Quotes */}
      <section className="handbook-section" id="ch10-s5">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">05 / TIPS, PRINCIPLES & REFLECTION</span>
          <h3 className="handbook-sec-title">带走 4 条多 Agent 实战技巧，以及 4 句核心心法</h3>
        </div>
        <TipPrincipleList tips={CH10_TIPS} />
        <ChapterQuotesCard quotes={CH10_QUOTES} thinking={CH10_THINKING} />
      </section>
    </div>
  );
}
