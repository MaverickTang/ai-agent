import { useState } from 'react';
import { ChevronDown, ChevronRight, MessageSquareQuote } from 'lucide-react';
import RichInlineText from './RichInlineText.jsx';

export default function ChapterQuotesCard({ quotes = [], thinking = null }) {
  const [open, setOpen] = useState(false);

  if (!quotes.length && !thinking) return null;

  return (
    <div className="quotes-wrap">
      {quotes.length > 0 && (
        <div className="quote-strip">
          <div className="quote-strip-head mono">
            <MessageSquareQuote size={13} style={{ color: 'var(--accent)' }} />
            <span>本章值得记住的话</span>
          </div>
          <div className="quote-list">
            {quotes.map((q) => (
              <blockquote key={q} className="quote-item">
                <RichInlineText text={q} />
              </blockquote>
            ))}
          </div>
        </div>
      )}

      {thinking && (
        <div className={`think-fold ${open ? 'is-open' : ''}`}>
          <button
            type="button"
            className="think-fold-toggle"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="think-fold-q">
              <span className="mono think-badge">思考题</span>
              <span><RichInlineText text={thinking.question} /></span>
            </span>
            <span className="think-action">
              <span>{open ? '收起解析' : '看解析'}</span>
              {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </span>
          </button>
          {open && (
            <div className="think-fold-body anim-pop">
              <p><RichInlineText text={thinking.answer} /></p>
              {thinking.points && (
                <div className="think-points">
                  {thinking.points.map((pt) => (
                    <div key={pt.label} className="think-point">
                      <strong>{pt.label}：</strong>
                      <span><RichInlineText text={pt.detail} /></span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
