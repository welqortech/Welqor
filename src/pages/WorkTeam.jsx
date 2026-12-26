import { useState } from 'react';
import { TEAM_ROLES, TEAM_PAGE } from '../pages-content';
import { navigate } from '../router';
import WorkSwitcher from './WorkSwitcher';
import './Work.css';

const START = { lead: 1, frontend: 1, backend: 1, mobile: 0, designer: 1, qa: 0 };
const MAX = 4;
const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export default function WorkTeam() {
  const [team, setTeam] = useState(START);

  const change = (id, delta) =>
    setTeam((t) => ({ ...t, [id]: Math.min(MAX, Math.max(0, t[id] + delta)) }));

  const people = TEAM_ROLES.flatMap((r) =>
    Array.from({ length: team[r.id] }, (_, i) => ({ key: `${r.id}-${i}`, role: r }))
  );
  const summary = TEAM_ROLES.filter((r) => team[r.id] > 0)
    .map((r) => `${team[r.id]} × ${r.name}`)
    .join(', ');

  const askAbout = () => {
    const message = `We would like a dedicated team of ${people.length}: ${summary}.

What we are working on: `;
    navigate(`/contact?topic=team&message=${encodeURIComponent(message)}`);
  };

  return (
    <main className="page work-page" id="main">
      <section className="p-hero">
        <div className="wrap">
          <WorkSwitcher current="/work/team" />
          <h1 className="p-title">Your roadmap. Our people.</h1>
          <p className="p-lede">
            Developers, designers and QA who work only on your product, inside your tools, at your
            pace. Booked by the month. Grow or shrink the team as the roadmap changes.
          </p>
        </div>
      </section>

      <section className="p-band" aria-labelledby="builder-title">
        <div className="h-sec wrap">
          <h2 className="h-title" id="builder-title">
            Sketch your team.
          </h2>
          <p className="p-sub">
            Add the roles you think you need. We will tell you honestly if it is more or less than
            the work calls for.
          </p>

          <div className="wt-builder">
            <ul className="wt-roles">
              {TEAM_ROLES.map((r) => (
                <li key={r.id}>
                  <div>
                    <h3>{r.name}</h3>
                    <p>{r.text}</p>
                  </div>
                  <div className="wt-count">
                    <button
                      type="button"
                      onClick={() => change(r.id, -1)}
                      disabled={team[r.id] === 0}
                      aria-label={`Remove a ${r.name}`}
                    >
                      &minus;
                    </button>
                    <output aria-live="polite" aria-label={`${r.name} count`}>
                      {team[r.id]}
                    </output>
                    <button
                      type="button"
                      onClick={() => change(r.id, 1)}
                      disabled={team[r.id] === MAX}
                      aria-label={`Add a ${r.name}`}
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="wt-team" aria-label="Your team so far">
              <p className="wt-team__size">
                {people.length === 0
                  ? 'Nobody yet'
                  : `${people.length} ${people.length === 1 ? 'person' : 'people'}`}
              </p>
              <ul>
                {people.map((p) => (
                  <li key={p.key} title={p.role.name} className={`is-${p.role.id}`}>
                    {initials(p.role.name)}
                  </li>
                ))}
              </ul>
              <p className="wt-team__sum">{summary.replace(/ × /g, '\u00a0×\u00a0') || 'Add a role to begin.'}</p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={askAbout}
                disabled={people.length === 0}
              >
                Ask about this team
              </button>
            </aside>
          </div>
        </div>
      </section>

      <section className="h-sec wrap">
        <h2 className="h-title">Your first month.</h2>
        <ol className="p-cols">
          {TEAM_PAGE.firstMonth.map((w) => (
            <li key={w.when}>
              <h3>{w.when}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wt-rhythm wrap" aria-labelledby="rhythm-title">
        <h2 className="h-title" id="rhythm-title">
          How the team runs.
        </h2>
        <ul>
          {TEAM_PAGE.rhythm.map((r) => (
            <li key={r.title}>
              <strong>{r.title}.</strong> {r.text}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
