import { useId, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AGENT_ACTS, CHAPTERS, CHAPTER_MAP, KNOWLEDGE_EDGES } from '../data/siteContent.js';

const ACT_COLUMNS = [
  { id: 'act1', x: 14, w: 162, label: 'ACT 1 · 本体', sub: '循环与外壳', tone: '#7ab3f8', bg: 'rgba(122,179,248,0.05)' },
  { id: 'act2', x: 196, w: 192, label: 'ACT 2 · 三大支柱', sub: '眼睛/记忆/手脚', tone: '#4fd1c5', bg: 'rgba(79,209,197,0.05)' },
  { id: 'act3', x: 408, w: 178, label: 'ACT 3 · 扩展', sub: '代码与时空', tone: '#eab354', bg: 'rgba(234,179,84,0.05)' },
  { id: 'act4', x: 606, w: 178, label: 'ACT 4 · 可靠性', sub: '评估与后训练', tone: '#b497f8', bg: 'rgba(180,151,248,0.05)' },
  { id: 'act5', x: 804, w: 162, label: 'ACT 5 · 演化', sub: '自进化与群体', tone: '#52d1a0', bg: 'rgba(82,209,160,0.05)' },
];

const NODE_LAYOUT = {
  ch1: { x: 24, y: 120, w: 142, h: 78 },

  ch2: { x: 208, y: 68, w: 168, h: 64 },
  ch3: { x: 208, y: 148, w: 168, h: 64 },
  ch4: { x: 208, y: 228, w: 168, h: 64 },

  ch5: { x: 420, y: 92, w: 154, h: 70 },
  ch6: { x: 420, y: 194, w: 154, h: 70 },

  ch7: { x: 618, y: 92, w: 154, h: 70 },
  ch8: { x: 618, y: 194, w: 154, h: 70 },

  ch9: { x: 814, y: 92, w: 142, h: 70 },
  ch10: { x: 814, y: 194, w: 142, h: 70 },
};

const ACT_COLOR = {
  act1: '#7ab3f8',
  act2: '#4fd1c5',
  act3: '#eab354',
  act4: '#b497f8',
  act5: '#52d1a0',
};

function computeEdgeGeometry(fromId, toId) {
  const a = NODE_LAYOUT[fromId];
  const b = NODE_LAYOUT[toId];
  if (!a || !b) return { d: '', lx: 0, ly: 0 };

  if (a.x === b.x) {
    const x = a.x + a.w / 2;
    const y1 = a.y + a.h;
    const y2 = b.y - 2;
    return { d: `M ${x} ${y1} L ${x} ${y2}`, lx: x, ly: (y1 + y2) / 2 };
  }

  const x1 = a.x + a.w;
  const y1 = a.y + a.h / 2;
  const x2 = b.x - 2;
  const y2 = b.y + b.h / 2;
  const dx = Math.max(16, (x2 - x1) * 0.5);
  return {
    d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
    lx: (x1 + x2) / 2,
    ly: (y1 + y2) / 2,
  };
}

export function GlobalPipelineMap({ activeChId, completed, onJumpChapter }) {
  const [hoverId, setHoverId] = useState(null);
  const arrowMuted = useId().replace(/:/g, '');
  const arrowHot = useId().replace(/:/g, '');

  const focusedId = hoverId || activeChId || 'ch1';
  const focusedCh = CHAPTER_MAP[focusedId] || CHAPTERS[0];

  const { actTone, relatedNodes, relatedEdges, upstreamList, downstreamList } = useMemo(() => {
    const rNodes = new Set([focusedId]);
    const rEdges = new Set();
    const up = [];
    const down = [];
    KNOWLEDGE_EDGES.forEach((e) => {
      if (e.from === focusedId) {
        rEdges.add(e.id);
        rNodes.add(e.to);
        down.push(e);
      }
      if (e.to === focusedId) {
        rEdges.add(e.id);
        rNodes.add(e.from);
        up.push(e);
      }
    });
    return {
      actTone: ACT_COLOR[focusedCh.actId] || '#7ab3f8',
      relatedNodes: rNodes,
      relatedEdges: rEdges,
      upstreamList: up,
      downstreamList: down,
    };
  }, [focusedId, focusedCh]);

  return (
    <section className="roadmap-box" aria-label="10 章 AI Agent 因果知识地图">
      <div className="roadmap-head">
        <div>
          <h3 className="roadmap-title">全站 10 章五幕知识地图 · 从单轮聊天框长成自进化智能体</h3>
          <p className="roadmap-sub">悬停任意章节查看上下游衔接 · 点击切换章节（绿色边框为已上线章节）</p>
        </div>
        <span className="mono roadmap-focus-tag" style={{ color: actTone }}>
          {`当前查看：${focusedCh.num} ${focusedCh.short}`}
        </span>
      </div>

      <div className="roadmap-svg-desktop">
        <svg viewBox="0 0 980 318" width="100%" role="img" aria-label="AI Agent 五幕十章因果关联图">
          <defs>
            <marker id={`m-${arrowMuted}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="rgba(255,255,255,0.34)" />
            </marker>
            <marker id={`m-${arrowHot}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#d4735e" />
            </marker>
          </defs>

          {ACT_COLUMNS.map((col) => (
            <g key={col.id}>
              <rect x={col.x} y={12} width={col.w} height={294} fill={col.bg} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x={col.x + 10} y={32} fill={col.tone} fontSize="10.4" fontFamily="var(--mono)" fontWeight="600">
                {col.label}
              </text>
              <text x={col.x + 10} y={49} fill="#a19f9a" fontSize="10">
                {col.sub}
              </text>
            </g>
          ))}

          {KNOWLEDGE_EDGES.map((edge) => {
            const { d } = computeEdgeGeometry(edge.from, edge.to);
            const active = relatedEdges.has(edge.id);
            return (
              <path
                key={edge.id}
                d={d}
                fill="none"
                stroke={active ? '#d4735e' : 'rgba(255,255,255,0.22)'}
                strokeWidth={active ? 1.8 : 1.05}
                opacity={active ? 1 : 0.3}
                markerEnd={`url(#m-${active ? arrowHot : arrowMuted})`}
                style={{ transition: 'opacity 0.18s ease, stroke 0.18s ease' }}
              />
            );
          })}

          {CHAPTERS.map((ch) => {
            const box = NODE_LAYOUT[ch.id];
            if (!box) return null;
            const isActive = ch.id === activeChId;
            const isHover = ch.id === hoverId;
            const isRelated = relatedNodes.has(ch.id);
            const isDone = Boolean(completed?.[ch.id]);
            const isLive = ch.status === 'live';
            const accent = ACT_COLOR[ch.actId];

            return (
              <g
                key={ch.id}
                style={{ cursor: 'pointer', opacity: isRelated ? 1 : 0.42, transition: 'opacity 0.18s ease' }}
                onClick={() => onJumpChapter?.(ch.id)}
                onMouseEnter={() => setHoverId(ch.id)}
                onMouseLeave={() => setHoverId(null)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onJumpChapter?.(ch.id);
                  }
                }}
              >
                <rect
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height={box.h}
                  fill={isActive ? '#1e1615' : isLive ? '#101d15' : '#121216'}
                  stroke={isActive ? '#d4735e' : isHover ? accent : isLive ? 'rgba(99,212,140,0.58)' : 'rgba(255,255,255,0.16)'}
                  strokeWidth={isActive ? 1.8 : 1}
                />
                <text x={box.x + 10} y={box.y + 18} fill={isActive ? '#d4735e' : accent} fontSize="9.8" fontFamily="var(--mono)" fontWeight="600">
                  {`CH ${ch.id.replace('ch', '').padStart(2, '0')}`}
                </text>
                <text x={box.x + box.w - 9} y={box.y + 18} textAnchor="end" fill={isLive ? '#63d48c' : '#6c6a66'} fontSize="8.8" fontFamily="var(--mono)">
                  {isDone ? '✓ 已学' : isLive ? '● 已上线' : '待更'}
                </text>
                <text x={box.x + 10} y={box.y + 39} fill="#f2efe9" fontSize="11.8" fontWeight="500">
                  {ch.short}
                </text>
                <text x={box.x + 10} y={box.y + 55} fill="#8c8a85" fontSize="8.8">
                  {ch.mapHint}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="roadmap-mobile-cards">
        {AGENT_ACTS.map((act) => (
          <div key={act.id} className={`roadmap-m-group tone-${act.tone}`}>
            <div className="roadmap-m-head">
              <span className="mono">{act.shortCode}</span>
              <strong>{act.title}</strong>
            </div>
            <div className="roadmap-m-list">
              {act.chapters.map((c) => {
                const isActive = c.chId === activeChId;
                const isLive = c.status === 'live';
                const isDone = Boolean(completed?.[c.chId]);
                return (
                  <button
                    key={c.chId}
                    type="button"
                    className={`infra-m-chip ${isActive ? 'active' : ''} ${isLive ? 'is-live' : ''} ${isDone ? 'is-done' : ''}`}
                    onClick={() => onJumpChapter?.(c.chId)}
                  >
                    <span className="mono">{c.num}</span>
                    <span>{c.label}</span>
                    <span className="infra-m-dot">{isDone ? '✓ 已学' : isLive ? '已上线' : '待更'}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="roadmap-summary">
        <div className="roadmap-sum-group">
          <span className="roadmap-sum-k mono">上游前置</span>
          {upstreamList.length === 0 ? (
            <span className="roadmap-sum-empty">全书起点</span>
          ) : (
            upstreamList.map((e) => (
              <button key={e.id} type="button" className="locator-chip" onClick={() => onJumpChapter?.(e.from)}>
                <span>{`${CHAPTER_MAP[e.from]?.short} (${e.label})`}</span>
              </button>
            ))
          )}
        </div>

        <div className="roadmap-sum-mid mono" style={{ color: actTone }}>
          <span>{`当前：${focusedCh.num} ${focusedCh.short}`}</span>
        </div>

        <div className="roadmap-sum-group">
          <span className="roadmap-sum-k mono">下游衔接</span>
          {downstreamList.length === 0 ? (
            <span className="roadmap-sum-empty">收官总装</span>
          ) : (
            downstreamList.map((e) => (
              <button key={e.id} type="button" className="locator-chip active" onClick={() => onJumpChapter?.(e.to)}>
                <span>{`${CHAPTER_MAP[e.to]?.short} (${e.label})`}</span>
                <ArrowRight size={10} />
              </button>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
