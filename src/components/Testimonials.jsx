import { useEffect, useRef, useState } from 'react';
import { TESTIMONIALS } from '../work-content';
import './Testimonials.css';

// Client quotes (data in work-content.js) in a row that scrolls sideways,
// by touch, trackpad or the two buttons. Renders nothing when the list is empty.
export default function Testimonials() {
  const row = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current;
    if (!el) return undefined;
    const check = () =>
      setEdge({
        start: el.scrollLeft < 8,
        end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
      });
    el.addEventListener('scroll', check, { passive: true });
    const size = new ResizeObserver(check); // also runs once at the start
    size.observe(el);
    return () => {
      el.removeEventListener('scroll', check);
      size.disconnect();
    };
  }, []);

  if (TESTIMONIALS.length === 0) return null;

  const move = (dir) => {
    const card = row.current.firstElementChild;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.current.scrollBy({ left: dir * (card.offsetWidth + 12), behavior: still ? 'auto' : 'smooth' });
  };

  const arrow = (d) => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <section className="tq" aria-labelledby="tq-title">
      <div className="wrap">
        <h2 className="h-title" id="tq-title">
          In their own words.
        </h2>
      </div>
      {/* Focusable, so the row can be scrolled with the arrow keys. */}
      <ul className="tq-row" ref={row} tabIndex={0} aria-labelledby="tq-title">
        {TESTIMONIALS.map((t) => (
          <li key={t.name}>
            <figure>
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                <span>
                  {t.role}, {t.client}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="tq-nav wrap">
        <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous quote">
          {arrow('M14.5 6l-6 6 6 6')}
        </button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Next quote">
          {arrow('M9.5 6l6 6-6 6')}
        </button>
      </div>
    </section>
  );
}
