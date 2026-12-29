import { useId, useState } from 'react';
import {
  CH6_QUOTES,
  CH6_THINKING,
  CH6_TIPS,
  CH6_TOC,
  DUAL_SYSTEM_TABLE,
  EMBODIED_LAYERS_TABLE,
  SYNC_VS_ASYNC_TABLE,
  VOICE_PARADIGMS_TABLE,
} from '../../data/ch6Data.js';
import TipPrincipleList from '../TipPrincipleList.jsx';
import ChapterQuotesCard from '../ChapterQuotesCard.jsx';
import RichInlineText from '../RichInlineText.jsx';

export default function Ch6InteractionGuide() {
  const [somOn, setSomOn] = useState(true);
  const uid = useId().replace(/:/g, '');
  const aK = `ch6-k-${uid}`;

  return (
    <div className="handbook-flow">
      <nav className="handbook-toc" aria-label="本章小节跳转">
        <span className="handbook-toc-label mono">本章导览</span>
        {CH6_TOC.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="handbook-toc-link">
            <span className="mono">{item.num}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* 01: Async Event-Driven */}
      <section className="handbook-section" id="ch6-s1">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">01 / ASYNC EVENT-DRIVEN</span>
          <h3 className="handbook-sec-title">突破时间枷锁：从同步傻等到异步事件唤醒</h3>
          <p className="handbook-sec-desc">
            现实里的模型训练、长程调研和审稿邮件往往耗时几小时。把 Agent 改造成“<strong>落盘休眠 + 事件唤醒</strong>”的状态机，才扛得住时延和断网。
          </p>
        </div>

        <div className="table-card">
          <div className="svg-wrap wide-scroll" style={{ marginBottom: 12 }}>
            <svg viewBox="0 0 720 112" role="img" aria-label="异步事件驱动架构：事件源、消息队列与检查点、按需唤醒 Worker">
              <defs>
                <marker id={aK} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#4fd1c5" />
                </marker>
              </defs>
              {[
                { x: 14, w: 158, t: '外部事件源', s: 'Cron / Webhook / 训练完', c: '#eab354' },
                { x: 204, w: 154, t: '持久化消息队列', s: 'Redis / SQLite 缓冲', c: '#7ab3f8' },
                { x: 390, w: 152, t: '唤醒 Agent Worker', s: '加载 Checkpoint 现场', c: '#4fd1c5' },
                { x: 574, w: 132, t: '处理完毕再休眠', s: '零闲置算力占用', c: '#63d48c' },
              ].map((b, i) => (
                <g key={b.t}>
                  <rect x={b.x} y="24" width={b.w} height="56" rx="4" fill={`${b.c}18`} stroke={b.c} />
                  <text x={b.x + b.w / 2} y="48" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2efe9">{b.t}</text>
                  <text x={b.x + b.w / 2} y="66" textAnchor="middle" fontSize="8.3" fill={b.c}>{b.s}</text>
                  {i < 3 && <line x1={b.x + b.w} y1="52" x2={b.x + b.w + 30} y2="52" stroke="#4fd1c5" strokeWidth="1.5" markerEnd={`url(#${aK})`} />}
                </g>
              ))}
              <text x="360" y="100" textAnchor="middle" fontSize="8.6" fontFamily="var(--mono)" fill="#8c8a85">
                中间等待 2 小时不占任何显存连接 · 回调抵达瞬间恢复上下文接续推进
              </text>
            </svg>
          </div>

          <div className="data-table-wrap">
            <table className="data-table cols-3">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>对比维度</th>
                  <th>同步阻塞（打电话干等）</th>
                  <th>异步事件驱动（留号通知）</th>
                </tr>
              </thead>
              <tbody>
                {SYNC_VS_ASYNC_TABLE.map((row) => (
                  <tr key={row.dim}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.dim}</td>
                    <td><RichInlineText text={row.sync} /></td>
                    <td><RichInlineText text={row.async} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 02: Full-duplex voice & System 1/2 */}
      <section className="handbook-section" id="ch6-s2">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">02 / FULL-DUPLEX VOICE & DUAL SYSTEM</span>
          <h3 className="handbook-sec-title">语音交互三代演进：快慢思考分离才能既敏捷又深思</h3>
          <p className="handbook-sec-desc">
            传统级联管道依次串起 <strong>ASR（Automatic Speech Recognition，自动语音识别）</strong>、大模型与 <strong>TTS（Text-to-Speech，文本转语音）</strong>；要做到随时插话打断，还得靠 <strong>VAD（Voice Activity Detection，语音活动检测）</strong> 实时判定用户何时开口。
          </p>
        </div>

        <div className="table-card">
          <div className="table-card-head">
            <span className="table-card-title">核心对照表 · 三种语音交互范式</span>
          </div>
          <div className="data-table-wrap">
            <table className="data-table cols-5">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>交互范式</th>
                  <th>技术管道</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>典型延迟</th>
                  <th>优点</th>
                  <th>局限</th>
                </tr>
              </thead>
              <tbody>
                {VOICE_PARADIGMS_TABLE.map((row) => (
                  <tr key={row.paradigm}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.paradigm}</td>
                    <td className="mono" style={{ fontSize: '0.74rem' }}>{row.pipeline}</td>
                    <td className="mono col-compact" style={{ whiteSpace: 'nowrap', color: 'var(--kv-color)' }}>{row.latency}</td>
                    <td><RichInlineText text={row.pros} /></td>
                    <td><RichInlineText text={row.cons} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="stage-grid-2">
          {DUAL_SYSTEM_TABLE.map((d) => (
            <div key={d.sys} className="panel-box">
              <div className="panel-label">
                <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{d.sys}</span>
                <span className="mono" style={{ color: 'var(--accent)' }}>{d.speed}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)', lineHeight: 1.64 }}>{d.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03: Computer Use & SoM */}
      <section className="handbook-section" id="ch6-s3">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">03 / COMPUTER USE & SET-OF-MARKS</span>
          <h3 className="handbook-sec-title">软件没有 API 怎么办？先画编号框（SoM）再让模型点</h3>
          <p className="handbook-sec-desc">
            直接看 4K 截图猜绝对像素坐标极易偏移点空；切换下面两种模式，看 <strong>Set-of-Marks</strong> 如何把定位变成极稳的“报号选择题”。
          </p>
        </div>

        <div className="panel-box">
          <div className="panel-label">
            <span>一点秒懂 · 裸猜像素坐标 vs Set-of-Marks 标号框</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              <button type="button" className={`seg-btn ${!somOn ? 'active' : ''}`} onClick={() => setSomOn(false)}>
                ❌ 裸猜像素 (x, y)
              </button>
              <button type="button" className={`seg-btn ${somOn ? 'active' : ''}`} onClick={() => setSomOn(true)}>
                ✅ Set-of-Marks 标号
              </button>
            </div>
          </div>

          <div className="svg-wrap wide-scroll">
            <svg viewBox="0 0 680 156" role="img" aria-label="Computer Use 界面截图：裸猜像素点空 vs SoM 编号框精准命中">
              {/* Mock app window */}
              <rect x="20" y="14" width="420" height="126" rx="4" fill="#121216" stroke="rgba(255,255,255,0.22)" />
              <rect x="20" y="14" width="420" height="24" rx="4" fill="#1b1b22" />
              <text x="34" y="30" fontSize="9.2" fontFamily="var(--mono)" fill="#a19f9a">高校内网古籍检索系统（无 API）</text>

              {/* Mock search input */}
              <rect x="44" y="58" width="210" height="28" rx="3" fill="#0b0b0e" stroke="rgba(255,255,255,0.2)" />
              <text x="54" y="76" fontSize="9" fill="#8c8a85">输入检索词...</text>

              {/* Mock button 2: Search */}
              <rect x="266" y="58" width="70" height="28" rx="3" fill="rgba(122,179,248,0.18)" stroke="#7ab3f8" />
              <text x="301" y="76" textAnchor="middle" fontSize="9.5" fill="#f2efe9">检索</text>

              {/* Mock button 3: Export PDF */}
              <rect x="348" y="58" width="74" height="28" rx="3" fill="rgba(99,212,140,0.16)" stroke="#63d48c" />
              <text x="385" y="76" textAnchor="middle" fontSize="9.2" fill="#f2efe9">导出 PDF</text>

              {/* Mock table row */}
              <rect x="44" y="98" width="378" height="24" rx="2" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" />
              <text x="54" y="114" fontSize="8.6" fill="#a19f9a">结果 1：2025_Agent_Systems_Survey.pdf</text>

              {somOn ? (
                <g>
                  <rect x="42" y="56" width="214" height="32" fill="none" stroke="#eab354" strokeWidth="1.4" strokeDasharray="3 2" />
                  <rect x="42" y="42" width="22" height="14" rx="2" fill="#eab354" />
                  <text x="53" y="52.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0b0b0c">1</text>

                  <rect x="264" y="56" width="74" height="32" fill="none" stroke="#eab354" strokeWidth="1.4" strokeDasharray="3 2" />
                  <rect x="264" y="42" width="22" height="14" rx="2" fill="#eab354" />
                  <text x="275" y="52.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0b0b0c">2</text>

                  <rect x="346" y="56" width="78" height="32" fill="none" stroke="#63d48c" strokeWidth="2" />
                  <rect x="346" y="42" width="22" height="14" rx="2" fill="#63d48c" />
                  <text x="357" y="52.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0b0b0c">3</text>
                </g>
              ) : (
                <g>
                  <circle cx="385" cy="49" r="5.5" fill="rgba(212,115,94,0.35)" stroke="#d4735e" strokeWidth="1.8" />
                  <text x="373" y="52" textAnchor="end" fontSize="8.4" fill="#d4735e">点击偏到空白处!</text>
                </g>
              )}

              {/* Right explanation */}
              <rect x="462" y="24" width="202" height="106" rx="4" fill="#0f0f12" stroke={somOn ? '#63d48c' : '#d4735e'} />
              <text x="478" y="48" fontSize="9.8" fontWeight="600" fill={somOn ? '#63d48c' : '#d4735e'}>
                {somOn ? '✓ 模型输出：click([3])' : '× 模型输出：click(812, 342)'}
              </text>
              <text x="478" y="70" fontSize="8.8" fill="#a19f9a">
                {somOn ? '把“数千像素定位题”' : '1080P/4K 分辨率一变'}
              </text>
              <text x="478" y="87" fontSize="8.8" fill="#a19f9a">
                {somOn ? '变成“看编号选控件”，' : '绝对坐标就会漂移，'}
              </text>
              <text x="478" y="104" fontSize="8.8" fill="#a19f9a">
                {somOn ? '跨分辨率稳稳命中。' : '点空或误点旁边按钮。'}
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* 04: Embodied AI / VLA */}
      <section className="handbook-section" id="ch6-s4">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">04 / EMBODIED AI & VLA</span>
          <h3 className="handbook-sec-title">走出屏幕：具身智能三层控制与 Sim-to-Real（仿真到真机迁移）</h3>
          <p className="handbook-sec-desc">
            真实物理世界试错成本极高，机器人通常在物理仿真器（Isaac Sim / MuJoCo）里大规模练好并做<strong>领域随机化（Domain Randomization，在仿真中随机扰动摩擦、光照与物理参数以增强真机泛化）</strong>，再按三层频率分工落地真机。
          </p>
        </div>

        <div className="table-card">
          <div className="data-table-wrap">
            <table className="data-table cols-4">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>控制层级</th>
                  <th>核心组件</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>运行频率</th>
                  <th>职责</th>
                </tr>
              </thead>
              <tbody>
                {EMBODIED_LAYERS_TABLE.map((row) => (
                  <tr key={row.layer}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.layer}</td>
                    <td className="mono" style={{ fontSize: '0.75rem' }}>{row.model}</td>
                    <td className="mono col-compact" style={{ color: 'var(--v-color)', whiteSpace: 'nowrap' }}>{row.freq}</td>
                    <td><RichInlineText text={row.job} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 05: Tips & Quotes */}
      <section className="handbook-section" id="ch6-s5">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">05 / TIPS, PRINCIPLES & REFLECTION</span>
          <h3 className="handbook-sec-title">带走 4 条交互扩展实战技巧，以及 3 句核心心法</h3>
        </div>
        <TipPrincipleList tips={CH6_TIPS} />
        <ChapterQuotesCard quotes={CH6_QUOTES} thinking={CH6_THINKING} />
      </section>
    </div>
  );
}
