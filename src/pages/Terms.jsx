import { useEffect, useState } from 'react';
import { TERMS, LEGAL_UPDATED } from '../help-content';
import { SITE } from '../config';
import { Link } from '../router';
import './Legal.css';

export default function Terms() {
  const [active, setActive] = useState(TERMS[0].id);

  useEffect(() => {
    const els = TERMS.map((t) => document.getElementById(`t-${t.id}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id.slice(2));
      },
      { rootMargin: '-20% 0px -65% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="page legal terms" id="main">
      <section className="p-hero">
        <div className="wrap">
          <h1 className="p-title">The fine print, in plain words.</h1>
          <p className="p-lede">
            Our terms and conditions, in {TERMS.length} short sections. Last updated {LEGAL_UPDATED}.
          </p>
        </div>
      </section>

      <div className="tm-body wrap">
        <nav className="tm-toc" aria-label="Sections">
          <ol>
            {TERMS.map((t, i) => (
              <li key={t.id}>
                <a href={`#t-${t.id}`} aria-current={active === t.id ? 'true' : undefined}>
                  {i + 1}. {t.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <ol className="tm-clauses">
          {TERMS.map((t, i) => (
            <li key={t.id} id={`t-${t.id}`} className="tm-clause">
              <h2>
                {i + 1}. {t.title}
              </h2>
              <p className="tm-clause__short">{t.short}</p>
              {t.body.map((b) => (
                <p key={b.slice(0, 24)}>{b}</p>
              ))}
            </li>
          ))}
          <li className="tm-clause">
            <h2>Questions about these terms?</h2>
            <p>
              Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. See also our{' '}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </li>
        </ol>
      </div>
    </main>
  );
}
