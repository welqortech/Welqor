import { TECH_LAYERS, TECH_QUESTIONS } from '../pages-content';
import { CASE_STUDIES } from '../work-content';
import { Link } from '../router';
import NextStep from '../components/NextStep';
import './Technologies.css';

const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-');

export default function Technologies() {
  return (
    <main className="page tech-page" id="main">
      <section className="p-hero">
        <div className="wrap">
          <h1 className="p-title">The stack follows the problem.</h1>
          <p className="p-lede">
            Every product is a pile of layers. We pick each one for your team, your traffic and your
            budget, then explain why in plain words.
          </p>
        </div>
      </section>

      {/* What our projects actually run on. */}
      <section className="tc-used wrap" aria-label="What our projects run on">
        <ul>
          {CASE_STUDIES.map((c) => (
            <li key={c.slug} className={`is-${c.art}`}>
              <Link to={`/#${c.slug}`}>
                <span className="tc-used__name">{c.name}</span>
                <span>{c.line}</span>
                {c.status && <span className="tc-used__status">{c.status}</span>}
                <span className="tc-used__stack">{c.stack.join(', ')}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="h-sec wrap">
        <h2 className="h-title">What we build with.</h2>
        <div className="tc-specs">
          {TECH_LAYERS.map((l) => (
            <section id={slug(l.layer)} key={l.layer}>
              <header>
                <h3>{l.layer}</h3>
                <p>{l.note}</p>
              </header>
              <div className="tc-specs__groups">
                {l.groups.map((g) => (
                  <div key={g.name}>
                    <h4>{g.name}</h4>
                    <ul>
                      {g.items.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="p-band">
        <div className="h-sec wrap">
          <h2 className="h-title">Four questions before any tool makes the cut.</h2>
          <ol className="p-cols">
            {TECH_QUESTIONS.map((q) => (
              <li key={q.q}>
                <h3>{q.q}</h3>
                <p>{q.a}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <NextStep
        title="Already have a stack? We will work inside it."
        text="Starting from zero? We will pick it with you."
        label="Tell us what you run"
        to="/contact?topic=team"
        second={{ label: 'Start a new project', to: '/contact?topic=project' }}
      />
    </main>
  );
}
