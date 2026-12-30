import { Fragment, useEffect, useMemo, useState } from 'react';
import { FAQ_GROUPS } from '../faq-content';
import { Link } from '../router';
import NextStep from '../components/NextStep';
import './FaqPage.css';

// FAQPage structured data (schema.org), built from the same answers shown on
// the page, so search engines can read every question and answer.
const FAQ_SCHEMA = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_GROUPS.flatMap((g) =>
    g.items.map((x) => ({
      '@type': 'Question',
      name: x.q,
      acceptedAnswer: { '@type': 'Answer', text: x.a },
    }))
  ),
}).replace(/</g, String.fromCharCode(92) + 'u003c'); // so "</script>" in an answer cannot close the tag

const STEP = 4; // questions revealed per "Show more"
const TOTAL = FAQ_GROUPS.reduce((n, g) => n + g.items.length, 0);

// Wraps every match of the search words in <mark>.
function Highlight({ text, words }) {
  if (!words.length) return text;
  const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return text.split(re).map((part, i) =>
    i % 2 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>
  );
}

function Question({ item, id, open, onToggle, words, hidden }) {
  return (
    <li className={`fq-q${open ? ' is-open' : ''}`} hidden={hidden}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          <span className="fq-q__text">
            <Highlight text={item.q} words={words} />
          </span>
          <span className="fq-q__icon" aria-hidden="true" />
        </button>
      </h3>
      <div className="fq-q__a" id={id} role="region">
        <div>
          <p>
            <Highlight text={item.a} words={words} />
          </p>
          {item.link && (
            <Link className="h-link" to={item.link.to}>
              {item.link.label}
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}

export default function FaqPage() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(() => new Set());
  const [shown, setShown] = useState(() => Object.fromEntries(FAQ_GROUPS.map((g) => [g.id, STEP])));
  const [active, setActive] = useState(FAQ_GROUPS[0].id);

  const words = query.trim().toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  const searching = words.length > 0;

  const groups = useMemo(
    () =>
      FAQ_GROUPS.map((g) => ({
        ...g,
        matches: searching
          ? g.items.filter((it) => words.every((w) => `${it.q} ${it.a}`.toLowerCase().includes(w)))
          : g.items,
      })).filter((g) => g.matches.length),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query]
  );
  const found = groups.reduce((n, g) => n + g.matches.length, 0);

  // Highlight the section in view in the side list.
  useEffect(() => {
    if (searching) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id.replace('fq-', ''));
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );
    FAQ_GROUPS.forEach((g) => {
      const el = document.getElementById(`fq-${g.id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [searching]);

  // On phones the section list is a sideways row: keep the active chip in view.
  useEffect(() => {
    const chip = document.querySelector(`.fq-nav a[href="#fq-${active}"]`);
    const row = chip?.closest('ol');
    if (!chip || !row || row.scrollWidth <= row.clientWidth) return;
    const edge = parseFloat(getComputedStyle(row).paddingLeft);
    row.scrollTo({ left: chip.offsetLeft - edge, behavior: 'smooth' });
  }, [active]);

  const toggle = (key) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });

  const more = (id, total) => setShown((s) => ({ ...s, [id]: Math.min(total, s[id] + STEP) }));
  const fewer = (id) => {
    setShown((s) => ({ ...s, [id]: STEP }));
    document.getElementById(`fq-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="page faq-page" id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: FAQ_SCHEMA }} />
      <section className="p-hero">
        <div className="wrap">
          <h1 className="p-title">Questions, answered.</h1>
          <p className="p-lede">
            {TOTAL} straight answers about cost, timelines, ownership, AI and support.
          </p>
          <div className="fq-search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <label className="sr-only" htmlFor="faq-q">
              Search the questions
            </label>
            <input
              id="faq-q"
              type="search"
              placeholder="Try “invoice”"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
            {searching && (
              <button type="button" className="fq-search__clear" onClick={() => setQuery('')}>
                Clear
              </button>
            )}
          </div>
          <p className="fq-search__count" aria-live="polite">
            {searching ? `${found} of ${TOTAL} questions match` : 'Search, or browse by section.'}
          </p>
        </div>
      </section>

      <div className="fq-body wrap">
        <nav className="fq-nav" aria-label="FAQ sections">
          <ol>
            {FAQ_GROUPS.map((g) => {
              const hit = groups.find((x) => x.id === g.id);
              const count = hit ? hit.matches.length : 0;
              return (
                <li key={g.id}>
                  <a
                    href={`#fq-${g.id}`}
                    aria-current={!searching && active === g.id ? 'true' : undefined}
                    className={searching && !count ? 'is-empty' : undefined}
                  >
                    {g.label}
                    {searching && <span> ({count})</span>}
                  </a>
                </li>
              );
            })}
          </ol>
          <p className="fq-ask">
            Can’t find your question? We reply within one working day.
            <Link className="h-link" to="/contact?topic=hello">
              Ask us
            </Link>
          </p>
        </nav>

        <div className="fq-sections">
          {groups.length === 0 && (
            <div className="fq-empty">
              <p>Nothing matches “{query}”.</p>
              <Link className="h-link" to="/contact?topic=hello">
                Ask us directly
              </Link>
            </div>
          )}

          {groups.map((g) => {
            const limit = searching ? g.matches.length : shown[g.id];
            const left = Math.max(0, g.matches.length - limit);
            return (
              <section className="fq-section" id={`fq-${g.id}`} key={g.id}>
                <header className="fq-section__head">
                  <h2>{g.label}</h2>
                  <p>{g.blurb}</p>
                </header>

                <ul className="fq-list">
                  {/* All of them are in the page, so search engines can read every
                      answer; the ones past the limit wait for "Show more". */}
                  {g.matches.map((it, i) => {
                    const key = `${g.id}-${g.items.indexOf(it)}`;
                    return (
                      <Question
                        key={key}
                        id={`fqa-${key}`}
                        item={it}
                        words={words}
                        hidden={i >= limit}
                        open={searching || open.has(key)}
                        onToggle={() => toggle(key)}
                      />
                    );
                  })}
                </ul>

                {!searching && g.matches.length > STEP && (
                  <button
                    type="button"
                    className="wk-text fq-more"
                    onClick={() => (left > 0 ? more(g.id, g.matches.length) : fewer(g.id))}
                  >
                    {left > 0 ? `Show ${Math.min(STEP, left)} more` : 'Show fewer'}
                    <span className="sr-only"> questions about {g.label.toLowerCase()}</span>
                  </button>
                )}
              </section>
            );
          })}
        </div>
      </div>

      <div className="p-band">
        <NextStep
          title="Still wondering?"
          text="Ask us directly. We reply within one working day."
          label="Connect with Welqor"
          to="/contact?topic=hello"
          second={{ label: 'Get help with something live', to: '/support' }}
        />
      </div>
    </main>
  );
}
