import { INDUSTRIES } from '../pages-content';
import { Link } from '../router';
import { inline } from '../text';
import NextStep from '../components/NextStep';
import './Industries.css';

/* ------------------------------------------------------------------
   The same button in three places. In a clinic it is one of many calm
   details; in a warehouse it has to work with gloves on; at a school it
   sits under a register that the whole class depends on.
------------------------------------------------------------------- */

function SameButton() {
  return (
    <figure className="in-same">
      <div className="in-same__row" aria-hidden="true">
        <div className="in-screen in-screen--clinic">
          <p className="in-screen__top">Room 2</p>
          <p className="in-screen__big">Asha Verma, 54</p>
          <dl>
            <div>
              <dt>Blood pressure</dt>
              <dd>128/82</dd>
            </div>
            <div>
              <dt>Allergies</dt>
              <dd>Penicillin</dd>
            </div>
            <div>
              <dt>Last visit</dt>
              <dd>14 Nov</dd>
            </div>
          </dl>
          <span className="in-btn">Send to pharmacy</span>
        </div>

        <div className="in-screen in-screen--store">
          <p className="in-screen__top">Aisle 7, shelf C</p>
          <p className="in-screen__count">
            38<span>of 40</span>
          </p>
          <span className="in-btn">Scan next</span>
        </div>

        <div className="in-screen in-screen--school">
          <p className="in-screen__top">Class 8 B, period 1</p>
          <p className="in-screen__big">40 of 42 are here</p>
          <ul>
            <li>
              Dev Malhotra <span>Absent</span>
            </li>
            <li>
              Sara Joseph <span>Absent</span>
            </li>
          </ul>
          <span className="in-btn">Tell their parents</span>
        </div>
      </div>
      <figcaption>
        The same button in a clinic, a warehouse and a school. Illustrated examples.
      </figcaption>
    </figure>
  );
}

const STEPS = [
  {
    title: 'Shadow a shift',
    text: 'A few hours watching the people who will use the software, on site or over video.',
  },
  {
    title: 'Map the paperwork',
    text: 'Every form, sheet and message that moves through the day, and where it gets stuck.',
  },
  {
    title: 'Check the rules',
    text: 'Privacy, tax and industry rules that the software has to respect.',
  },
  {
    title: 'Test on the floor',
    text: 'Early builds go in front of real staff, not just managers.',
  },
];

export default function Industries() {
  return (
    <main className="page industries-page" id="main">
      <section className="p-hero">
        <div className="wrap">
          <h1 className="p-title">Software shaped by the work it supports.</h1>
          <p className="p-lede">
            A clinic, a warehouse and a school need very different things from the same button. We
            learn how your trade actually runs before we design for it.
          </p>
          <SameButton />
        </div>
      </section>

      <section className="in-list wrap" aria-label="Industries we build for">
        <ul>
          {INDUSTRIES.map((ind) => (
            <li key={ind.name}>
              <h2>{ind.name}</h2>
              <div>
                <p className="in-list__watch">{ind.watch}</p>
                <p className="in-list__builds">{inline(ind.builds)}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link className="h-link" to="/solutions">
          See the solutions we build across industries
        </Link>
      </section>

      <section className="p-band">
        <div className="h-sec wrap">
          <h2 className="h-title">How we get to know a new trade.</h2>
          <ol className="p-cols">
            {STEPS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <NextStep
        title="Not every trade fits on a list."
        text="Most problems repeat across industries. Tell us how your day runs and we will show you what we would build."
        label="Tell us about your trade"
        to="/contact?topic=hello"
      />
    </main>
  );
}
