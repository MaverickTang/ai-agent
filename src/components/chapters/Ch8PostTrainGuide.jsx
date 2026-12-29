import { useState } from 'react';
import {
  CH8_QUOTES,
  CH8_THINKING,
  CH8_TIPS,
  CH8_TOC,
  CREDIT_TABLE,
  DECISION_CASES,
  HACKING_COMPARE,
  HARDENING_CASES_TABLE,
  SFT_VS_RL_TABLE,
  TRAINING_STAGES_TABLE,
} from '../../data/ch8Data.js';
import TipPrincipleList from '../TipPrincipleList.jsx';
import ChapterQuotesCard from '../ChapterQuotesCard.jsx';
import RichInlineText from '../RichInlineText.jsx';

export default function Ch8PostTrainGuide() {
  const [painId, setPainId] = useState('prompt');
  const [hackMode, setHackMode] = useState('rlvp');

  const curPain = DECISION_CASES.find((d) => d.id === painId) || DECISION_CASES[0];
  const curHack = HACKING_COMPARE[hackMode];

  return (
    <div className="handbook-flow">
      <nav className="handbook-toc" aria-label="本章小节跳转">
        <span className="handbook-toc-label mono">本章导览</span>
        {CH8_TOC.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="handbook-toc-link">
            <span className="mono">{item.num}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* 01: 4 Stages Overview & Decision helper */}
      <section className="handbook-section" id="ch8-s1">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">01 / FOUR TRAINING STAGES</span>
          <h3 className="handbook-sec-title">从预训练到强化学习：别拿微调治 Prompt 的病</h3>
        </div>

        <div className="table-card">
          <div className="data-table-wrap">
            <table className="data-table cols-5">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>阶段</th>
                  <th className="col-compact" style={{ whiteSpace: 'nowrap' }}>大白话比喻</th>
                  <th>数据形态</th>
                  <th>改变了什么？</th>
                  <th>何时需要？</th>
                </tr>
              </thead>
              <tbody>
                {TRAINING_STAGES_TABLE.map((row) => (
                  <tr key={row.stage}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.stage}</td>
                    <td className="col-compact" style={{ whiteSpace: 'nowrap' }}>{row.metaphor}</td>
                    <td><RichInlineText text={row.data} /></td>
                    <td><RichInlineText text={row.gain} /></td>
                    <td><RichInlineText text={row.when} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-label">
            <span>选型小助手 · 选你当前的痛点，看最低成本该改哪一层</span>
          </div>
          <div className="sub-toolbar">
            {DECISION_CASES.map((d) => (
              <button
                key={d.id}
                type="button"
                className={`seg-btn ${painId === d.id ? 'active' : ''}`}
                onClick={() => setPainId(d.id)}
              >
                {d.pain}
              </button>
            ))}
          </div>
          <div className="insight-note ok">
            <strong>推荐做法：<RichInlineText text={curPain.rec} /></strong><br />
            <RichInlineText text={curPain.why} />
          </div>
        </div>
      </section>

      {/* 02: SFT vs RL */}
      <section className="handbook-section" id="ch8-s2">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">02 / SFT VS AGENTIC RL</span>
          <h3 className="handbook-sec-title">本质区别：SFT 是在背答案，RL 是在练解题</h3>
        </div>

        <div className="table-card">
          <div className="data-table-wrap">
            <table className="data-table cols-3">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>维度</th>
                  <th>SFT（监督微调）</th>
                  <th>Agentic RL（智能体强化学习）</th>
                </tr>
              </thead>
              <tbody>
                {SFT_VS_RL_TABLE.map((row) => (
                  <tr key={row.dim}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.dim}</td>
                    <td><RichInlineText text={row.sft} /></td>
                    <td><RichInlineText text={row.rl} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 03: Credit Assignment & Reward Hacking / RLVP */}
      <section className="handbook-section" id="ch8-s3">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">03 / CREDIT ASSIGNMENT & RLVP</span>
          <h3 className="handbook-sec-title">深水区两道坎：信用分配与 Reward Hacking 作弊</h3>
          <p className="handbook-sec-desc">
            用 <strong>RLVP（Reinforcement Learning with Verifiable Paths，可验证路径强化学习）</strong> 补齐执行过程校验，才能防住模型钻奖励漏洞。
          </p>
        </div>

        <div className="table-card">
          <div className="data-table-wrap">
            <table className="data-table cols-3">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>机制</th>
                  <th>怎么分配信号？</th>
                  <th>优势 / 局限</th>
                </tr>
              </thead>
              <tbody>
                {CREDIT_TABLE.map((row) => (
                  <tr key={row.type}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.type}</td>
                    <td><RichInlineText text={row.how} /></td>
                    <td><RichInlineText text={row.issue} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-label">
            <span>一点秒懂 · 篡改断言骗满分 vs RLVP 路径约束封堵</span>
            <div className="sub-toolbar" style={{ marginBottom: 0 }}>
              <button type="button" className={`seg-btn ${hackMode === 'hack' ? 'active' : ''}`} onClick={() => setHackMode('hack')}>
                ❌ 奖励漏洞作弊
              </button>
              <button type="button" className={`seg-btn ${hackMode === 'rlvp' ? 'active' : ''}`} onClick={() => setHackMode('rlvp')}>
                ✅ 开启 RLVP 防堵
              </button>
            </div>
          </div>
          <div className="agent-terminal" style={{ marginBottom: 10 }}>
            <div className="t-user">{curHack.goal}</div>
            <div className={hackMode === 'rlvp' ? 't-ok' : 't-hot'} style={{ marginTop: 6 }}><RichInlineText text={curHack.action} /></div>
          </div>
          <div className={`insight-note ${curHack.tone}`}><RichInlineText text={curHack.note} /></div>
        </div>
      </section>

      {/* 04: Fixing production maladies */}
      <section className="handbook-section" id="ch8-s4">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">04 / ROOT-CAUSING AGENT MALADIES</span>
          <h3 className="handbook-sec-title">后训练怎么从底层根治两个著名工程顽疾？</h3>
        </div>

        <div className="table-card">
          <div className="data-table-wrap">
            <table className="data-table cols-3">
              <thead>
                <tr>
                  <th style={{ whiteSpace: 'nowrap' }}>工程顽疾</th>
                  <th>根因</th>
                  <th>后训练根治解法</th>
                </tr>
              </thead>
              <tbody>
                {HARDENING_CASES_TABLE.map((row) => (
                  <tr key={row.issue}>
                    <td style={{ color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap' }}>{row.issue}</td>
                    <td><RichInlineText text={row.rootCause} /></td>
                    <td><RichInlineText text={row.fix} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 05: Tips & Quotes */}
      <section className="handbook-section" id="ch8-s5">
        <div className="handbook-sec-head">
          <span className="handbook-sec-kicker mono">05 / TIPS, PRINCIPLES & REFLECTION</span>
          <h3 className="handbook-sec-title">带走 4 条后训练选型技巧，以及 3 句核心心法</h3>
        </div>
        <TipPrincipleList tips={CH8_TIPS} />
        <ChapterQuotesCard quotes={CH8_QUOTES} thinking={CH8_THINKING} />
      </section>
    </div>
  );
}
