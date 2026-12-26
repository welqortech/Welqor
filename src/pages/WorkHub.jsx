import { useState } from 'react';
import { WORK_MODELS, WORK_COMPARE, WORK_QUESTIONS } from '../help-content';
import { Link } from '../router';
import WorkSwitcher from './WorkSwitcher';
import './Work.css';

// The three ways side by side. Rows line up across the columns.
function Compare() {
  return (
    <section className="wh-compare wrap" aria-label="The three ways compared">
      <ul style={{ '--rows': WORK_COMPARE.length + 1 }}>
        {WORK_MODELS.map((m) => (
          <li key={m.id}>
            <div className="wh-compare__head">
              <h2>{m.name}</h2>
              <p>{m.line}</p>
              <Link className="h-link" to={m.to}>
                Learn more<span className="sr-only"> about the {m.name.toLowerCase()}</span>
              </Link>
            </div>
            <dl>
              {WORK_COMPARE.map((r) => (
                <div key={r.row}>
                  <dt>{r.row}</dt>
                  <dd>{r[m.id]}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Chooser() {
  const [answers, setAnswers] = useState({});
  const answered = Object.keys(answers).length;

  const scores = WORK_MODELS.reduce((acc, m) => ({ ...acc, [m.id]: 0 }), {});
  Object.entries(answers).forEach(([qi, oi]) => {
    const s = WORK_QUESTIONS[qi].options[oi].score;
    Object.keys(s).forEach((k) => {
      scores[k] += s[k];
    });
  });
  const best = answered
    ? WORK_MODELS.reduce((a, b) => (scores[b.id] > scores[a.id] ? b : a))
    : null;
  const left = WORK_QUESTIONS.length - answered;

  return (
    <section className="p-band">
      <div className="wh-quiz h-sec wrap">
        <h2 className="h-title">Not sure? Answer three questions.</h2>
        <ol>
          {WORK_QUESTIONS.map((q, qi) => (
            <li key={q.q}>
              <p id={`wq-${qi}`}>{q.q}</p>
              <div role="group" aria-labelledby={`wq-${qi}`}>
                {q.options.map((o, oi) => (
                  <button
                    key={o.label}
                    type="button"
                    aria-pressed={answers[qi] === oi}
                    onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <div className="wh-quiz__result" aria-live="polite">
          {best ? (
            <>
              <p>{left ? `Leaning towards, with ${left} to go` : 'Your best fit'}</p>
              <strong>{best.name}</strong>
              <p>{best.line}</p>
              <div className="wh-quiz__go">
                <Link className="btn btn--primary" to={best.to}>
                  See how it works
                </Link>
                <button type="button" className="wk-text" onClick={() => setAnswers({})}>
                  Start again
                </button>
              </div>
            </>
          ) : (
            <p>Your match will show here.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default function WorkHub() {
  return (
    <main className="page work-page" id="main">
      <section className="p-hero">
        <div className="wrap">
          <WorkSwitcher current="/work" />
          <h1 className="p-title">Three ways in. Switch any time.</h1>
          <p className="p-lede">
            Most clients start with a project, keep a care plan after launch, and bring in a team
            when the roadmap grows. Pick the one that matches where you are today.
          </p>
        </div>
      </section>
      <Compare />
      <Chooser />
    </main>
  );
}
