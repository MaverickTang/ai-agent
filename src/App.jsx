import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookMarked, CheckCircle2, ExternalLink, Map } from 'lucide-react';
import { AGENT_ACTS, CHAPTERS, CHAPTER_MAP, HERO_CONTENT, SITE_META } from './data/siteContent.js';
import { GlobalPipelineMap } from './components/PipelineMap.jsx';
import ChapterQuiz from './components/ChapterQuiz.jsx';
import GlossaryModal from './components/GlossaryModal.jsx';
import PracticeBridgeCard from './components/PracticeBridgeCard.jsx';
import RichInlineText from './components/RichInlineText.jsx';
import Ch1ArchGuide from './components/chapters/Ch1ArchGuide.jsx';
import Ch2ContextGuide from './components/chapters/Ch2ContextGuide.jsx';
import Ch3MemoryGuide from './components/chapters/Ch3MemoryGuide.jsx';
import Ch4ToolsGuide from './components/chapters/Ch4ToolsGuide.jsx';
import Ch5CodingGuide from './components/chapters/Ch5CodingGuide.jsx';
import Ch6InteractionGuide from './components/chapters/Ch6InteractionGuide.jsx';
import Ch7EvalGuide from './components/chapters/Ch7EvalGuide.jsx';
import Ch8PostTrainGuide from './components/chapters/Ch8PostTrainGuide.jsx';
import Ch9EvolutionGuide from './components/chapters/Ch9EvolutionGuide.jsx';
import Ch10MultiAgentGuide from './components/chapters/Ch10MultiAgentGuide.jsx';

const COMPLETED_STORAGE_KEY = 'ai-agent-completed-v1';

function readCompleted() {
  try {
    const raw = window.localStorage.getItem(COMPLETED_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function parseHash(rawHash) {
  const clean = (rawHash || '').replace(/^#/, '');
  const match = clean.match(/^(ch\d+)(?:-s\d+)?$/);
  if (match && CHAPTER_MAP[match[1]]) {
    return { chId: match[1], fullHash: clean };
  }
  return { chId: null, fullHash: '' };
}

function readInitialChapter() {
  try {
    const { chId } = parseHash(window.location.hash);
    if (chId) return chId;
  } catch {
    // ignore
  }
  return 'ch1';
}

function scrollToHashTarget(fullHash, chId, behavior = 'smooth') {
  const isSubsection = /-s\d+$/.test(fullHash);
  const targetId = isSubsection
    ? fullHash
    : chId && chId !== 'ch1'
      ? 'chapter-focus-anchor'
      : null;
  if (!targetId) return;
  const runScroll = () => {
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior, block: 'start' });
  };
  requestAnimationFrame(() => {
    requestAnimationFrame(runScroll);
  });
  if (behavior === 'auto') {
    window.setTimeout(runScroll, 80);
  }
}

export default function App() {
  const [completed, setCompleted] = useState(readCompleted);
  const [activeChId, setActiveChId] = useState(readInitialChapter);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  // Default collapsed for first-screen clarity per AGENTS.md & ai-infra lessons
  const [mapExpanded, setMapExpanded] = useState(false);

  useEffect(() => {
    try {
      const nextRaw = JSON.stringify(completed);
      if (window.localStorage.getItem(COMPLETED_STORAGE_KEY) !== nextRaw) {
        window.localStorage.setItem(COMPLETED_STORAGE_KEY, nextRaw);
      }
    } catch {
      // ignore
    }
  }, [completed]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === COMPLETED_STORAGE_KEY || e.key === null) {
        setCompleted(readCompleted());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    try {
      const { chId, fullHash } = parseHash(window.location.hash);
      if (chId) scrollToHashTarget(fullHash, chId, 'auto');
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const { chId, fullHash } = parseHash(window.location.hash);
      if (!chId) return;
      setActiveChId(chId);
      scrollToHashTarget(fullHash, chId, 'smooth');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const toggleDone = useCallback((id) => {
    setCompleted((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = true;
      return next;
    });
  }, []);

  const jumpToChapter = useCallback((id) => {
    if (!CHAPTER_MAP[id]) return;
    setActiveChId(id);
    try {
      window.history.replaceState(null, '', `#${id}`);
    } catch {
      // ignore
    }
    requestAnimationFrame(() => {
      const el = document.getElementById('chapter-focus-anchor');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const activeIdx = CHAPTERS.findIndex((c) => c.id === activeChId);
  const activeCh = CHAPTERS[activeIdx] || CHAPTERS[0];
  const prevCh = activeIdx > 0 ? CHAPTERS[activeIdx - 1] : null;
  const nextCh = activeIdx < CHAPTERS.length - 1 ? CHAPTERS[activeIdx + 1] : null;

  const liveCount = CHAPTERS.filter((c) => c.status === 'live').length;
  const doneCount = CHAPTERS.filter((c) => Boolean(completed[c.id])).length;
  const progressPct = Math.round((doneCount / CHAPTERS.length) * 100);
  const isDone = Boolean(completed[activeCh.id]);

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <a href={SITE_META.homeUrl} className="brand-link">
            <span className="brand-name">{SITE_META.brand}</span>
            <span className="brand-sep">/</span>
            <span className="brand-sub">{SITE_META.product}</span>
          </a>

          <div className="nav-right">
            <nav className="nav-ext-links" aria-label="主站与系列导航">
              <a href={SITE_META.atlasUrl} className="nav-ext-link">AI 星图 ↗</a>
              <a href={SITE_META.llmUrl} className="nav-ext-link">LLM 底座 ↗</a>
              <a href={SITE_META.vlmUrl} className="nav-ext-link">VLM 视觉 ↗</a>
              <a href={SITE_META.aiInfraUrl} className="nav-ext-link">AI Infra ↗</a>
              <a href={SITE_META.bookUrl} className="nav-ext-link" target="_blank" rel="noreferrer">原书 ↗</a>
            </nav>

            <button
              type="button"
              className={`capsule-btn ${mapExpanded ? 'active' : ''}`}
              onClick={() => setMapExpanded((v) => !v)}
            >
              <Map size={13} />
              <span>{mapExpanded ? '收起地图' : '10 章地图'}</span>
            </button>

            <button
              type="button"
              className="capsule-btn"
              onClick={() => setGlossaryOpen(true)}
            >
              <BookMarked size={13} />
              <span>术语速查</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mobile-nav-wrap">
        <nav className="mobile-nav" aria-label="章节导航">
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`mobile-pill ${activeChId === ch.id ? 'active' : ''} ${ch.status === 'live' ? 'is-live-pill' : ''}`}
              onClick={() => jumpToChapter(ch.id)}
            >
              <span className="mono">{ch.id.replace('ch', '').padStart(2, '0')}</span>
              <span>{ch.short}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="main-layout">
        <aside className="sidebar" aria-label="学习路线">
          <div className="sidebar-title">
            <span>学习路线 · 五幕十章</span>
            <span className="mono">{`${doneCount}/${CHAPTERS.length}`}</span>
          </div>
          <div className="sidebar-progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <div className="mono sidebar-live-hint">{`已上线 ${liveCount} / ${CHAPTERS.length} 章实战手册`}</div>

          <div className="sidebar-act-list">
            {AGENT_ACTS.map((act) => {
              const isGroupActive = act.chapters.some((c) => c.chId === activeChId);
              return (
                <div
                  key={act.id}
                  className={`sidebar-act-group tone-${act.tone} ${isGroupActive ? 'is-active' : ''}`}
                >
                  <div className="sidebar-act-head">
                    <span className="sidebar-act-code mono">{act.shortCode}</span>
                    <span className="sidebar-act-title">{act.title}</span>
                  </div>

                  <div className="sidebar-ch-tree">
                    {act.chapters.map((ch) => {
                      const isActive = activeChId === ch.chId;
                      const chDone = Boolean(completed[ch.chId]);
                      const isLive = ch.status === 'live';
                      return (
                        <button
                          key={ch.chId}
                          type="button"
                          className={`sidebar-ch-item ${isActive ? 'active' : ''} ${!isLive ? 'is-upcoming' : ''}`}
                          onClick={() => jumpToChapter(ch.chId)}
                        >
                          <span className="sidebar-ch-num mono">{ch.num}</span>
                          <span className="sidebar-ch-text">
                            <span className="sidebar-ch-label">{ch.label}</span>
                          </span>
                          {chDone ? (
                            <CheckCircle2 size={14} className="sidebar-ch-done" />
                          ) : isLive ? (
                            <span className="sidebar-live-dot" title="已上线" />
                          ) : (
                            <span className="sidebar-plan-tag mono">待</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        <main className="content-col">
          <section className="hero" id="hero-top">
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" />
              <span className="mono">{HERO_CONTENT.eyebrow}</span>
            </div>
            <h1 className="hero-title">{HERO_CONTENT.title}</h1>
            <p className="hero-sub">{HERO_CONTENT.subtitle}</p>

            <div className="hero-formula-strip">
              <div className="hero-formula-eq mono">
                Agent = <span>Model（大脑）</span> + <span>Harness（工程外壳）</span>
              </div>
              <span>原理对照表打底 · 实战技巧即学即用 · 关键处点睛微互动。</span>
            </div>
          </section>

          {mapExpanded && (
            <GlobalPipelineMap
              activeChId={activeChId}
              completed={completed}
              onJumpChapter={jumpToChapter}
            />
          )}

          <section className="chapter-section" id="chapter-focus-anchor">
            <div className="chapter-head">
              <div className="chapter-head-left">
                <span className="chapter-code mono">{activeCh.code}</span>
                <h2 className="chapter-title">{`${activeCh.num} · ${activeCh.title}`}</h2>
                <p className="chapter-lead"><RichInlineText text={activeCh.lead} /></p>
              </div>
              {activeCh.status === 'live' && (
                <button
                  type="button"
                  className={`done-toggle-btn ${isDone ? 'done' : ''}`}
                  onClick={() => toggleDone(activeCh.id)}
                >
                  <CheckCircle2 size={14} />
                  <span>{isDone ? '已完成本章' : '标记已学完'}</span>
                </button>
              )}
            </div>

            {activeCh.analogy && activeCh.status === 'live' && (
              <div className="analogy-bar">
                <strong>生活直觉：</strong>
                <span><RichInlineText text={activeCh.analogy} /></span>
              </div>
            )}

            {activeCh.id === 'ch1' ? (
              <Ch1ArchGuide />
            ) : activeCh.id === 'ch2' ? (
              <Ch2ContextGuide />
            ) : activeCh.id === 'ch3' ? (
              <Ch3MemoryGuide />
            ) : activeCh.id === 'ch4' ? (
              <Ch4ToolsGuide />
            ) : activeCh.id === 'ch5' ? (
              <Ch5CodingGuide />
            ) : activeCh.id === 'ch6' ? (
              <Ch6InteractionGuide />
            ) : activeCh.id === 'ch7' ? (
              <Ch7EvalGuide />
            ) : activeCh.id === 'ch8' ? (
              <Ch8PostTrainGuide />
            ) : activeCh.id === 'ch9' ? (
              <Ch9EvolutionGuide />
            ) : (
              <Ch10MultiAgentGuide />
            )}

            <PracticeBridgeCard chapterTitle={activeCh.short} bridge={activeCh.practiceBridge} />

            {activeCh.status === 'live' && activeCh.quiz && (
              <ChapterQuiz key={activeCh.id} quiz={activeCh.quiz} />
            )}

            <nav className="infra-chapter-pager" aria-label="上一章与下一章">
              {prevCh ? (
                <button
                  type="button"
                  className={`pager-btn ${!nextCh ? 'is-solo' : ''}`}
                  onClick={() => jumpToChapter(prevCh.id)}
                >
                  <ArrowLeft size={15} />
                  <span className="pager-btn-meta">
                    <span className="mono pager-dir">上一章</span>
                    <span className="pager-name">{`${prevCh.num} · ${prevCh.short}`}</span>
                  </span>
                </button>
              ) : (
                <span />
              )}

              {nextCh ? (
                <button
                  type="button"
                  className={`pager-btn is-next ${!prevCh ? 'is-solo' : ''}`}
                  onClick={() => jumpToChapter(nextCh.id)}
                >
                  <span className="pager-btn-meta" style={{ textAlign: 'right' }}>
                    <span className="mono pager-dir">下一章</span>
                    <span className="pager-name">{`${nextCh.num} · ${nextCh.short}`}</span>
                  </span>
                  <ArrowRight size={15} />
                </button>
              ) : (
                <span />
              )}
            </nav>
          </section>

          <footer className="site-footer">
            <span>{SITE_META.footerLeft}</span>
            <div className="footer-links">
              <a href={SITE_META.bookUrl} target="_blank" rel="noreferrer">
                参考原书：ai-agent-book <ExternalLink size={11} style={{ display: 'inline', verticalAlign: '-1px' }} />
              </a>
              <a href={SITE_META.atlasUrl}>返回 AI 星图</a>
            </div>
          </footer>
        </main>
      </div>

      <GlossaryModal
        open={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        onJumpChapter={jumpToChapter}
      />
    </div>
  );
}
