import { useState } from 'react';
import { LINEUP, TRACK, PROMISES, NEEDS, PLACES } from '../home-content';
import { WORK_MODELS } from '../help-content';
import { SITE } from '../config';
import { Link } from '../router';
import Dropdown from '../components/Dropdown';
import Testimonials from '../components/Testimonials';
import HomeHero from '../home/HomeHero';
import Montage from '../home/Montage';
import Projects from '../home/Projects';
import '../home/Home.css';

// What each kind of work involves and how long it takes, under the wall.
function Lineup() {
  return (
    <section className="h-lineup wrap" aria-label="Services and timelines">
      <ul>
        {LINEUP.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p className="h-lineup__text">{s.text}</p>
            <p className="h-lineup__time">Usually {s.time}</p>
            <Link className="h-link h-more" to={s.to}>
              Learn more<span className="sr-only"> about {s.title.toLowerCase()}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Track() {
  return (
    <section className="h-sec wrap" id="how">
      <h2 className="h-title">From first call to launch.</h2>
      <ol className="h-track">
        {TRACK.map((t) => (
          <li key={t.title}>
            <p className="h-track__when">{t.when}</p>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </li>
        ))}
      </ol>
      {/* On a phone this link stands in for the "Three ways" section below. */}
      <Link className="h-link h-track__ways" to="/work">
        Three ways to work with us
      </Link>
    </section>
  );
}

function Promises() {
  return (
    <section className="h-promises">
      <div className="h-sec wrap">
        <div>
          <h2 className="h-title">What you can hold us to.</h2>
          <p className="h-promises__note">These go into every proposal, in writing.</p>
        </div>
        <ul>
          {PROMISES.map((p) => (
            <li key={p.lead}>
              <strong>{p.lead}</strong> {p.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Ways() {
  return (
    <section className="h-sec h-sec--ways wrap">
      <div className="h-row">
        <h2 className="h-title">Three ways to work with us.</h2>
        <Link className="h-link" to="/work">
          Compare all three
        </Link>
      </div>
      <ul className="h-ways">
        {WORK_MODELS.map((m) => (
          <li key={m.id}>
            <h3>{m.name}</h3>
            <p>{m.line}</p>
            <Link className="h-link" to={m.to}>
              Learn more<span className="sr-only"> about the {m.name.toLowerCase()}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Final() {
  const [need, setNeed] = useState(NEEDS[0]);
  const [place, setPlace] = useState(PLACES[0]);
  const contact = (text) => `/contact?topic=project&message=${encodeURIComponent(`${text}\n\nA bit more about it: `)}`;
  return (
    <section className="h-final">
      <div className="wrap">
        <h2 className="h-final__line">
          I need <Dropdown label="What you need" value={need} options={NEEDS} onChange={setNeed} /> for&nbsp;my{' '}
          <Dropdown label="Your kind of business" value={place} options={PLACES} onChange={setPlace} />.
        </h2>
        <div className="h-final__go">
          <Link className="btn btn--primary" to={contact(`I need ${need} for my ${place}.`)}>
            Get a fixed quote
          </Link>
          <Link className="h-link" to={contact('I have something that needs fixing.')}>
            Fix something you already have
          </Link>
        </div>
        <p>
          We reply within one working day. Or write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="page home" id="main">
      <HomeHero />
      <Montage />
      <Lineup />
      <Projects />
      <Track />
      <Promises />
      <Ways />
      <Testimonials />
      <Final />
    </main>
  );
}
