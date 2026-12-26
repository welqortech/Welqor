import { useState } from 'react';
import { SOLUTIONS, SOLUTION_GROUPS } from '../pages-content';
import NextStep from '../components/NextStep';
import { Link } from '../router';
import { inline } from '../text';
import './Solutions.css';

const FILTERS = [{ id: 'all', label: 'All' }, ...SOLUTION_GROUPS];

// Each card opens Connect with the enquiry already started, as the home page does.
const enquiryFor = (s) =>
  `/contact?topic=project&message=${encodeURIComponent(
    `${s.name}: "${s.problem}"\n\nA bit more about it: `
  )}`;

export default function Solutions() {
  const [filter, setFilter] = useState('all');
  const shown = filter === 'all' ? SOLUTIONS : SOLUTIONS.filter((s) => s.group === filter);

  return (
    <main className="page solutions-page" id="main">
      <section className="p-hero">
        <div className="wrap">
          <h1 className="p-title">Start from the problem.</h1>
          <p className="p-lede">
            Nobody wakes up wanting an ERP. They want the stock count to be right. Find the problem
            that sounds like yours, and see what we would build for it.
          </p>
          <div className="so-filter" role="group" aria-label="Filter solutions">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="so-list wrap" aria-live="polite" aria-label="Problems and solutions">
        <ul>
          {shown.map((s) => (
            <li key={s.name}>
              <p className="so-list__problem">&ldquo;{s.problem}&rdquo;</p>
              <div>
                <h2>{s.name}</h2>
                <p>{s.answer}</p>
                <p className="so-list__parts">{inline(s.parts)}</p>
                <Link className="h-link" to={enquiryFor(s)}>
                  Ask about this<span className="sr-only">: {s.name}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="p-band">
        <NextStep
          title="Yours is not here?"
          text="Describe what is slowing you down in your own words. We will suggest the simplest fix, even if it is not software. The first call is free."
          label="Tell us the problem"
          to="/contact?topic=project"
        />
      </div>
    </main>
  );
}
