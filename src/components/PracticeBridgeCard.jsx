import { useState } from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';
import RichInlineText from './RichInlineText.jsx';

export default function PracticeBridgeCard({ chapterTitle, bridge }) {
  const [tab, setTab] = useState('academic');
  if (!bridge) return null;

  const isAcademic = tab === 'academic';
  const items = isAcademic ? bridge.academic : bridge.pkm;

  return (
    <section className="practice-bridge" aria-label="两大实战工作流映射">
      <div className="practice-bridge-head">
        <div>
          <span className="mono practice-bridge-kicker">实战落地映射</span>
          <h4 className="practice-bridge-title">{`${chapterTitle} · 怎样落进你的真实工作流？`}</h4>
        </div>
        <div className="sub-toolbar" style={{ marginBottom: 0 }}>
          <button
            type="button"
            className={`seg-btn ${isAcademic ? 'active' : ''}`}
            onClick={() => setTab('academic')}
          >
            <GraduationCap size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
            学术研究流
          </button>
          <button
            type="button"
            className={`seg-btn ${!isAcademic ? 'active' : ''}`}
            onClick={() => setTab('pkm')}
          >
            <BookOpen size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
            个人知识库流
          </button>
        </div>
      </div>

      <div className="practice-bridge-list">
        {items.map((item) => (
          <div key={item.label} className="practice-bridge-item">
            <strong><RichInlineText text={item.label} /></strong>
            <span><RichInlineText text={item.detail} /></span>
          </div>
        ))}
      </div>
    </section>
  );
}
