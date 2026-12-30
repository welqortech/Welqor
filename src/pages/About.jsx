import { ABOUT } from '../pages-content';
import { inline } from '../text';
import BigW from '../components/BigW';
import NextStep from '../components/NextStep';
// DUMMY PICTURES: replace these two files with real photos of the founders
// (same file names, upright, at least 400 x 500) and nothing else changes.
import photoB from '../images/founder-b.jpg';
import photoP from '../images/founder-p.jpg';
import './About.css';

/* ------------------------------------------------------------------
   The two founders' visiting cards, one behind the other, so the names
   sit in the same place and only the last letter changes. The colours
   and the big W are the logo's: its white stroke is B, its gold one P.
------------------------------------------------------------------- */

function Cards() {
  const [b, p] = ABOUT.founders;
  return (
    <div
      className="ab-cards"
      role="img"
      aria-label="Two Welqor visiting cards: Kavinkumar P, co-founder, AI, and Kavinkumar B, co-founder, engineering."
    >
      {[p, b].map((f) => (
        <div className={`ab-card ab-card--${f.initial.toLowerCase()}`} key={f.initial}>
          <p className="ab-card__name">{f.name}</p>
          <p className="ab-card__role">{f.role}</p>
          {f.initial === 'P' ? (
            <span className="ab-card__brand">welqor</span>
          ) : (
            <BigW className="ab-card__w" />
          )}
        </div>
      ))}
    </div>
  );
}

function Chapter({ when, children }) {
  return (
    <li className="ab-year">
      <p className="ab-year__when">{when}</p>
      {children}
    </li>
  );
}

function Story() {
  const { before, b, p, after } = ABOUT;
  const one = (c) => (
    <Chapter when={c.tag} key={c.tag}>
      <div className="ab-year__one">
        <h3>{c.title}</h3>
        <p>{c.text}</p>
      </div>
    </Chapter>
  );
  return (
    <section className="h-sec wrap" id="story">
      <h2 className="h-title">How it started.</h2>
      <ol className="ab-story">
        {before.map(one)}
        <Chapter when="College">
          <div className="ab-year__two">
            {[b, p].map((person) => (
              <div key={person.who}>
                <p className="ab-year__who">
                  <strong>{person.who}</strong> {person.course}
                </p>
                {person.chapters.map((c) => (
                  <div key={c.title}>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Chapter>
        {after.map(one)}
      </ol>
    </section>
  );
}

export default function About() {
  return (
    <main className="page about" id="main">
      <section className="p-hero p-band ab-hero">
        <div className="wrap">
          <h1 className="p-title">Two Kavinkumars. One studio.</h1>
          <p className="p-lede">
            Welqor is a software studio in India, working with businesses anywhere in the world. We design and
            build websites, apps, custom software and AI tools. It was started by two friends who have shared a name since
            Class 5.
          </p>
        </div>
        <Cards />
      </section>

      <section className="h-sec wrap" aria-labelledby="ab-studio-title">
        <h2 className="h-title" id="ab-studio-title">
          A small software studio, on purpose.
        </h2>
        <div className="ab-studio">
          <p>
            <strong>We plan, design, build and look after software for businesses,</strong> from a
            first website to the internal tools a company runs on. We are at our best where
            spreadsheets, phone calls and copy-paste have stopped keeping up.
          </p>
          <p>
            <strong>Both founders are on every project,</strong> from the first call to launch and
            after, so nothing gets lost between a sales team and the people who build.
          </p>
        </div>
        <dl className="ab-facts">
          {ABOUT.studio.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="p-band">
        <Story />
      </div>

      <section className="h-sec wrap">
        <h2 className="h-title">Meet B and P.</h2>
        <p className="p-sub">Both founders work on every project. Here is who to ask about what.</p>
        <ul className="ab-people">
          {ABOUT.founders.map((f) => (
            <li key={f.name}>
              <div className="ab-people__who">
                <img
                  src={f.initial === 'B' ? photoB : photoP}
                  alt={`${f.name}, co-founder of Welqor`}
                  width="1000"
                  height="1250"
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <h3>{f.name}</h3>
                  <p className="ab-people__role">
                    {f.role}
                    <br />
                    {f.degree}
                  </p>
                </div>
              </div>
              <p>{f.text}</p>
              <p className="ab-people__ask">
                <strong>Ask {f.initial} about</strong> {inline(f.ask)}
              </p>
            </li>
          ))}
        </ul>

        <ul className="p-cols" style={{ '--n': 3 }}>
          {ABOUT.principles.map((x) => (
            <li key={x.title}>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="p-band">
        <NextStep
          title="We read every message ourselves."
          text="Tell us what you are building and what is getting in the way, and one of us will write back within a working day."
          label="Write to the founders"
          to="/contact?topic=hello"
        />
      </div>
    </main>
  );
}
