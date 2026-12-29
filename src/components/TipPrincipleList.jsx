import { Lightbulb, Sparkles, XCircle, CheckCircle2 } from 'lucide-react';
import RichInlineText from './RichInlineText.jsx';

export default function TipPrincipleList({ title = '立刻能用的实战技巧 × 背后原理', tips = [] }) {
  if (!tips.length) return null;

  return (
    <div className="tip-block">
      <div className="tip-block-head">
        <Sparkles size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
        <span>{title}</span>
      </div>

      <div className="tip-grid">
        {tips.map((tip, idx) => (
          <article key={tip.title} className="tip-card">
            <header className="tip-card-head">
              <span className="tip-num mono">{String(idx + 1).padStart(2, '0')}</span>
              <h4 className="tip-title"><RichInlineText text={tip.title} /></h4>
              {tip.tag && <span className="tip-tag mono">{tip.tag}</span>}
            </header>

            <div className="tip-row bad">
              <span className="tip-row-label">
                <XCircle size={13} /> 常见踩坑
              </span>
              <p><RichInlineText text={tip.bad} /></p>
            </div>

            <div className="tip-row good">
              <span className="tip-row-label">
                <CheckCircle2 size={13} /> 实用技巧
              </span>
              <p><RichInlineText text={tip.good} /></p>
            </div>

            <div className="tip-row why">
              <span className="tip-row-label">
                <Lightbulb size={13} /> 背后原理
              </span>
              <p><RichInlineText text={tip.why} /></p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
