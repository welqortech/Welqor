import { useEffect, useRef, useState } from 'react';
import { CASE_STUDIES } from '../work-content';
import ProjectArt from './ProjectArt';
import './HomeProjects.css';

// The projects share one stage: the names sit along the top, and choosing one
// changes the colour, the words and the picture. Every panel is in the page
// from the start, stacked in the same place, so /#docvault (used by the
// Technologies page) can open one directly. Content: work-content.js.
const LAST = CASE_STUDIES.length - 1;

export default function Projects() {
  const [on, setOn] = useState(0);
  const tabs = useRef(null);
  const touch = useRef(null);

  // Open the project named in the address, now and on back or forward.
  useEffect(() => {
    const pick = () => {
      const i = CASE_STUDIES.findIndex((c) => `#${c.slug}` === window.location.hash);
      if (i >= 0) setOn(i);
    };
    pick();
    window.addEventListener('popstate', pick);
    return () => window.removeEventListener('popstate', pick);
  }, []);

  // On a phone the names scroll sideways: keep the chosen one in the middle.
  // Not on arrival, when the first one is chosen already: measuring the row
  // would make the browser work out the whole section before showing the page.
  const moved = useRef(false);
  useEffect(() => {
    if (on === 0 && !moved.current) return;
    moved.current = true;
    const row = tabs.current;
    const tab = row.querySelector('[aria-selected="true"]');
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2 });
  }, [on]);

  const onKeyDown = (e) => {
    const next = { ArrowRight: on === LAST ? 0 : on + 1, ArrowLeft: on === 0 ? LAST : on - 1, Home: 0, End: LAST }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setOn(next);
    tabs.current.querySelectorAll('[role="tab"]')[next].focus({ preventScroll: true });
  };

  const onTouchEnd = (e) => {
    const from = touch.current;
    touch.current = null;
    if (!from) return;
    const x = e.changedTouches[0].clientX - from.x;
    const y = e.changedTouches[0].clientY - from.y;
    if (Math.abs(x) < 48 || Math.abs(x) < Math.abs(y) * 1.5) return;
    setOn(Math.min(LAST, Math.max(0, on + (x < 0 ? 1 : -1))));
  };

  return (
    <section className={`px is-${CASE_STUDIES[on].art}`} id="projects" aria-labelledby="px-title">
      <div className="px-top">
        <h2 className="px-title" id="px-title">
          Our work. <span>Designed and built by Welqor.</span>
        </h2>
        <div className="px-tabs" ref={tabs}>
          <div role="tablist" aria-label="Projects" onKeyDown={onKeyDown}>
            {CASE_STUDIES.map((c, i) => (
              <button
                key={c.slug}
                type="button"
                role="tab"
                id={`tab-${c.slug}`}
                aria-controls={c.slug}
                aria-selected={i === on}
                tabIndex={i === on ? 0 : -1}
                onClick={() => setOn(i)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {CASE_STUDIES.map((c, i) => (
        <article
          key={c.slug}
          id={c.slug}
          role="tabpanel"
          aria-labelledby={`tab-${c.slug}`}
          className={`px-panel px-panel--${c.art}${i === on ? ' is-on' : ''}`}
          onTouchStart={(e) => {
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={onTouchEnd}
        >
          <div className="px-panel__copy">
            {/* the name is on the chosen tab, right above */}
            <h3>{c.line}</h3>
            <p className="px-panel__for">
              {c.client}. We built it with {c.stack.slice(0, -1).join(', ')} and {c.stack.at(-1)}.
            </p>
            {c.status && <p className="px-panel__status">{c.status}</p>}
            {c.site && (
              <a className="h-link" href={c.site.href} target="_blank" rel="noopener noreferrer">
                {c.site.label}
                <span className="sr-only">, {c.name} (opens in a new tab)</span>
              </a>
            )}
          </div>
          <div className="px-panel__art" aria-hidden="true">
            <ProjectArt kind={c.art} />
          </div>
        </article>
      ))}
    </section>
  );
}
