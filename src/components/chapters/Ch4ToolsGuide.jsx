import { useId, useState } from 'react';
import {
  CH4_QUOTES,
  CH4_THINKING,
  CH4_TIPS,
  CH4_TOC,
  DOCSTRING_COMPARE,
  MCP_PRIMITIVES_TABLE,
  PERMISSION_LEVELS_TABLE,
  TOOL_CATEGORIES_TABLE,
  TOOL_EXPLOSION_COMPARE,
  TOOL_FORMS_TABLE,
} from '../../data/ch4Data.js';
import { FormulaDetailFold, FormulaStepCard } from '../FormulaFlow.jsx';
import TipPrincipleList from '../TipPrincipleList.jsx';
import ChapterQuotesCard from '../ChapterQuotesCard.jsx';
import RichInlineText from '../RichInlineText.jsx';

export default function Ch4ToolsGuide() {
  const [docMode, setDocMode] = useState('good');
  const [expMode, setExpMode] = useState('router');
  const uid = useId().replace(/:/g, '');
  const aQ = `ch4-q-${uid}`;
  const aK = `ch4-k-${uid}`;
  const aV = `ch4-v-${uid}`;

  const curDoc = DOCSTRING_COMPARE[docMode];
  const curExp = TOOL_EXPLOSION_COMPARE[expMode];

  return (
    <div className="handbook-flow">
      <nav className="handbook-toc" aria-label="本章小节跳转">
        <span className="handbook-toc-label mono">本章导览</span>
        {CH4_TOC.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="handbook-toc-link">
            <span className="mono">{item.num}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* 01: Calling truth & 3 categories */}
      <section className="handbook-section" id="ch4-s1">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">01 / TOOL CALLING & TAXONOMY</span>
          <h3 className="handbook-sec-title">破除误区：大模型不会亲自运行函数，它只负责吐 JSON</h3>
          <p className="handbook-sec-desc">
            真正联网、读文件、跑代码的是外面的宿主程序（Harness）；按副作用把工具分清三类，才能一眼定好权限边界。
          </p>
        </div>

        <div className="table-card">
          <div className="svg-wrap wide-scroll" style={{ marginBottom: 12 }}>
            <svg viewBox="0 0 700 88" role="img" aria-label="工具调用四步真相：模型吐 JSON，宿主执行，回填 tool 消息">
              <defs>
                <marker id={aQ} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#7ab3f8" />
                </marker>
              </defs>
              {[
                { x: 14, w: 148, t: '1. 模型输出 JSON', s: '{"tool":"read_file"}', c: '#7ab3f8' },
                { x: 192, w: 148, t: '2. 宿主拦截校验', s: '白名单 / 参数类型', c: '#eab354' },
                { x: 370, w: 148, t: '3. 本地/沙箱执行', s: '真实读写或联网', c: '#d4735e' },
                { x: 548, w: 138, t: '4. 结果塞回 tool', s: '模型读后继续想', c: '#63d48c' },
              ].map((b, i) => (
                <g key={b.t}>
                  <rect x={b.x} y="16" width={b.w} height="52" rx="4" fill={`${b.c}18`} stroke={b.c} />
                  <text x={b.x + b.w / 2} y="38" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2efe9">{b.t}</text>
                  <text x={b.x + b.w / 2} y="55" textAnchor="middle" fontSize="8.3" fontFamily="var(--mono)" fill={b.c}>{b.s}</text>
                  {i < 3 && <line x1={b.x + b.w} y1="42" x2={b.x + b.w + 28} y2="42" stroke="#7ab3f8" strokeWidth="1.4" markerEnd={`url(#${aQ})`} />}
                </g>
              ))}
            </svg>
          </div>

          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>工具分类</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>环境副作用</th>
                  <th>典型例子</th>
                  <th>推荐治理策略</th>
                </tr>
              </thead>
              <tbody>
                {TOOL_CATEGORIES_TABLE.map((row) => (
                  <tr key={row.cat}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.cat}</td>
                    <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.effect}</td>
                    <td className="mono" style={{ fontSize: '0.74rem' }}>{row.examples}</td>
                    <td><RichInlineText text={row.policy} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 02: 3 Forms & Docstring compare */}
      <section className="handbook-section" id="ch4-s2">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">02 / TOOL FORMS & DOCSTRINGS</span>
          <h3 className="handbook-sec-title">能力表达三形态，以及给模型看的工具说明书怎么写</h3>
          <p className="handbook-sec-desc">
            专用工具稳但碎，通用脚本强但危险，Skill 正好折中；无论哪种形态，描述文案都是写给大模型理解的工程契约。
          </p>
        </div>

        <div className="table-card">
          <div className="data-table-wrap">
            <table className="data-table cols-5">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>表达形态</th>
                  <th>怎么组织？</th>
                  <th>优势</th>
                  <th>代价 / 注意</th>
                  <th>最适合</th>
                </tr>
              </thead>
              <tbody>
                {TOOL_FORMS_TABLE.map((row) => (
                  <tr key={row.form}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.form}</td>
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

        <div className="panel-box">
          <div className="panel-label">
            <span>一点秒懂 · 劣质 vs 生产级 Tool Docstring</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              <button type="button" className={`seg-btn ${docMode === 'bad' ? 'active' : ''}`} onClick={() => setDocMode('bad')}>
                ❌ 含糊版
              </button>
              <button type="button" className={`seg-btn ${docMode === 'good' ? 'active' : ''}`} onClick={() => setDocMode('good')}>
                ✅ 契约版
              </button>
            </div>
          </div>
          <pre className="orch-prompt-pre">{curDoc.code}</pre>
          <div className={`insight-note ${docMode === 'good' ? 'ok' : 'hot'}`}>{curDoc.note}</div>
        </div>
      </section>

      {/* 03: MCP Protocol */}
      <section className="handbook-section" id="ch4-s3">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">03 / MODEL CONTEXT PROTOCOL (MCP)</span>
          <h3 className="handbook-sec-title">MCP 协议：智能体世界的 Type-C 统一插口</h3>
          <p className="handbook-sec-desc">
            过去每个 AI 客户端接 Notion / Zotero 都要单独写插件；MCP 用标准 JSON-RPC 协议把宿主与工具彻底解耦。
          </p>
        </div>

        <FormulaStepCard
          step={1}
          total={1}
          title="MCP 的生态解耦收益"
          tone="#4fd1c5"
          tex={String.raw`M \times N \;\longrightarrow\; M + N`}
          summary="M 个 AI 客户端接入 N 个外部工具，只需各自实现 1 次标准接口，不用再写 M×N 套互不兼容的专用驱动。"
        >
          <FormulaDetailFold title="Host、Client、Server 三个词分别指谁？" tag="架构拆解" tone="#4fd1c5">
            <p>
              <strong>Host</strong> 是你打开的宿主应用（如 IDE 或桌面端）；<strong>Client</strong> 是内置在 Agent 里的通信小模块；<strong>Server</strong> 是独立运行的轻量进程（如 Zotero MCP Server），向外暴露 Resources、Prompts 和 Tools。
            </p>
          </FormulaDetailFold>
        </FormulaStepCard>

        <div className="table-card">
          <div className="svg-wrap wide-scroll" style={{ marginBottom: 12 }}>
            <svg viewBox="0 0 700 124" role="img" aria-label="MCP Host Client Server 解耦架构示意图">
              <defs>
                <marker id={aK} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#63d48c" />
                </marker>
              </defs>

              {/* Left: M x N tangle */}
              <rect x="12" y="14" width="212" height="96" rx="4" fill="rgba(212,115,94,0.06)" stroke="#d4735e" strokeDasharray="4 3" />
              <text x="118" y="32" textAnchor="middle" fontSize="9.4" fontFamily="var(--mono)" fill="#d4735e">过去：M × N 专有胶水</text>
              <rect x="26" y="44" width="60" height="22" rx="3" fill="#141418" stroke="#8c8a85" />
              <text x="56" y="59" textAnchor="middle" fontSize="8.5" fill="#f2efe9">IDE</text>
              <rect x="26" y="74" width="60" height="22" rx="3" fill="#141418" stroke="#8c8a85" />
              <text x="56" y="89" textAnchor="middle" fontSize="8.5" fill="#f2efe9">桌面端</text>
              <rect x="150" y="44" width="60" height="22" rx="3" fill="#141418" stroke="#8c8a85" />
              <text x="180" y="59" textAnchor="middle" fontSize="8.5" fill="#f2efe9">Zotero</text>
              <rect x="150" y="74" width="60" height="22" rx="3" fill="#141418" stroke="#8c8a85" />
              <text x="180" y="89" textAnchor="middle" fontSize="8.5" fill="#f2efe9">GitHub</text>
              <line x1="86" y1="55" x2="150" y2="55" stroke="#d4735e" strokeWidth="1" />
              <line x1="86" y1="55" x2="150" y2="85" stroke="#d4735e" strokeWidth="1" />
              <line x1="86" y1="85" x2="150" y2="55" stroke="#d4735e" strokeWidth="1" />
              <line x1="86" y1="85" x2="150" y2="85" stroke="#d4735e" strokeWidth="1" />

              {/* Right: M + N MCP */}
              <rect x="252" y="14" width="436" height="96" rx="4" fill="rgba(99,212,140,0.05)" stroke="#63d48c" />
              <text x="470" y="32" textAnchor="middle" fontSize="9.4" fontFamily="var(--mono)" fill="#63d48c">现在：MCP 统一协议（M + N）</text>

              <rect x="270" y="48" width="110" height="44" rx="4" fill="#141418" stroke="#7ab3f8" />
              <text x="325" y="67" textAnchor="middle" fontSize="9.6" fontWeight="600" fill="#f2efe9">MCP Host</text>
              <text x="325" y="83" textAnchor="middle" fontSize="8.1" fill="#7ab3f8">内含 Client</text>

              <line x1="380" y1="70" x2="414" y2="70" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${aK})`} />

              <rect x="416" y="48" width="118" height="44" rx="4" fill="rgba(79,209,197,0.14)" stroke="#4fd1c5" />
              <text x="475" y="67" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="#f2efe9">JSON-RPC</text>
              <text x="475" y="83" textAnchor="middle" fontSize="8.1" fontFamily="var(--mono)" fill="#4fd1c5">Type-C 标准</text>

              <line x1="534" y1="70" x2="564" y2="70" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${aK})`} />

              <rect x="566" y="42" width="108" height="26" rx="3" fill="#141418" stroke="#52d1a0" />
              <text x="620" y="59" textAnchor="middle" fontSize="8.6" fill="#f2efe9">Zotero Server</text>
              <rect x="566" y="74" width="108" height="26" rx="3" fill="#141418" stroke="#52d1a0" />
              <text x="620" y="91" textAnchor="middle" fontSize="8.6" fill="#f2efe9">GitHub Server</text>
            </svg>
          </div>

          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>MCP 原语</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>性质</th>
                  <th>典型例子</th>
                  <th>价值</th>
                </tr>
              </thead>
              <tbody>
                {MCP_PRIMITIVES_TABLE.map((row) => (
                  <tr key={row.primitive}>
                    <td className="mono" style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.primitive}</td>
                    <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.nature}</td>
                    <td><RichInlineText text={row.examples} /></td>
                    <td><RichInlineText text={row.benefit} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 04: Tool Explosion */}
      <section className="handbook-section" id="ch4-s4">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">04 / SOLVING TOOL EXPLOSION</span>
          <h3 className="handbook-sec-title">工具爆炸怎么办：别把 500 个按钮全铺给模型</h3>
          <p className="handbook-sec-desc">
            平时只暴露 3～5 个高频工具；面对上百个 API 时，切换下面两种工业界最常用的破局流程：
          </p>
        </div>

        <div className="panel-box">
          <div className="panel-label">
            <span>破局流程图切换</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              <button type="button" className={`seg-btn ${expMode === 'router' ? 'active' : ''}`} onClick={() => setExpMode('router')}>
                两阶段 Tool Router
              </button>
              <button type="button" className={`seg-btn ${expMode === 'discovery' ? 'active' : ''}`} onClick={() => setExpMode('discovery')}>
                动态主动发现
              </button>
            </div>
          </div>

          <div className="svg-wrap wide-scroll" style={{ marginBottom: 10 }}>
            <svg viewBox="0 0 700 96" role="img" aria-label={curExp.label}>
              <defs>
                <marker id={aV} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#eab354" />
                </marker>
              </defs>
              {(expMode === 'router'
                ? [
                    { x: 16, w: 132, t: '用户复杂需求', s: '进入统一入口', c: '#7ab3f8' },
                    { x: 184, w: 152, t: '轻量 Router', s: '只看工具一句话清单', c: '#eab354' },
                    { x: 372, w: 140, t: '筛出 2~3 个', s: '加载完整 Schema', c: '#4fd1c5' },
                    { x: 548, w: 136, t: '主力 Agent 执行', s: '视野清爽不犯晕', c: '#63d48c' },
                  ]
                : [
                    { x: 16, w: 146, t: '主力 Agent 启动', s: '仅带 search_tools', c: '#7ab3f8' },
                    { x: 198, w: 142, t: '搜目标工具', s: 'search("PDF 解析")', c: '#eab354' },
                    { x: 376, w: 148, t: '挂载到上下文尾部', s: '不破坏头部 KV 缓存', c: '#4fd1c5' },
                    { x: 560, w: 124, t: '调用目标工具', s: '支持万级长尾库', c: '#63d48c' },
                  ]
              ).map((b, i) => (
                <g key={b.t}>
                  <rect x={b.x} y="18" width={b.w} height="56" rx="4" fill={`${b.c}18`} stroke={b.c} />
                  <text x={b.x + b.w / 2} y="42" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2efe9">{b.t}</text>
                  <text x={b.x + b.w / 2} y="60" textAnchor="middle" fontSize="8.3" fill={b.c}>{b.s}</text>
                  {i < 3 && (
                    <line
                      x1={b.x + b.w}
                      y1="46"
                      x2={b.x + b.w + 34}
                      y2="46"
                      stroke="#eab354"
                      strokeWidth="1.4"
                      markerEnd={`url(#${aV})`}
                    />
                  )}
                </g>
              ))}
            </svg>
          </div>

          <div className="insight-note">
            <strong>{curExp.label}：</strong><RichInlineText text={curExp.summary} /><br />
            <strong style={{ color: 'var(--ok-color)' }}>优点：</strong><RichInlineText text={curExp.pros} />
            <strong style={{ color: 'var(--hot-color)', marginLeft: 10 }}>注意：</strong><RichInlineText text={curExp.cons} />
          </div>
        </div>
      </section>

      {/* 05: Permission Matrix & Sandbox */}
      <section className="handbook-section" id="ch4-s5">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">05 / SANDBOX & HUMAN-IN-THE-LOOP</span>
          <h3 className="handbook-sec-title">四级权限红线：什么时候放手，什么时候必须等人点头</h3>
        </div>

        <div className="table-card">
          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>权限级别</th>
                  <th>包含动作</th>
                  <th>隔离 / 约束方式</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>人工确认</th>
                </tr>
              </thead>
              <tbody>
                {PERMISSION_LEVELS_TABLE.map((row) => (
                  <tr key={row.level}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.level}</td>
                    <td><RichInlineText text={row.actions} /></td>
                    <td><RichInlineText text={row.control} /></td>
                    <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.confirm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 06: Tips & Quotes */}
      <section className="handbook-section" id="ch4-s6">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">06 / TIPS, PRINCIPLES & REFLECTION</span>
          <h3 className="handbook-sec-title">带走 4 条工具设计实战技巧，以及 3 句核心心法</h3>
        </div>
        <TipPrincipleList tips={CH4_TIPS} />
        <ChapterQuotesCard quotes={CH4_QUOTES} thinking={CH4_THINKING} />
      </section>
    </div>
  );
}
