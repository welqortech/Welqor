import { CARE_PAGE } from '../pages-content';
import NextStep from '../components/NextStep';
import WorkSwitcher from './WorkSwitcher';
import './Work.css';

// A month on the plan, drawn as the shared calendar. February 2027 starts
// on a Monday and is exactly four weeks long.
function Month({ weeks }) {
  return (
    <section className="wc-cal" aria-labelledby="wc-cal-title">
      <header>
        <h2 id="wc-cal-title">A month on a care plan</h2>
        <p aria-hidden="true">February</p>
      </header>
      <p className="wc-cal__days" aria-hidden="true">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </p>
      <ol>
        {weeks.map((w, i) => (
          <li key={w.week}>
            <h3>{w.week}</h3>
            <p className="wc-cal__dates" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((d) => (
                <span key={d}>{i * 7 + d}</span>
              ))}
            </p>
            <ul>
              {w.tasks.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="wc-cal__always">Every day: uptime and error alerts, watched by us.</p>
    </section>
  );
}

export default function WorkCare() {
  const { month, covered, notCovered, takeover } = CARE_PAGE;

  return (
    <main className="page work-page" id="main">
      <section className="p-hero">
        <div className="wrap">
          <WorkSwitcher current="/work/care" />
          <h1 className="p-title">Launch day is day one.</h1>
          <p className="p-lede">
            A monthly plan for websites and apps that are already live, whether we built them or
            not. Updates, fixes, backups and steady small improvements, handled before you notice
            they were needed.
          </p>
        </div>
      </section>

      <div className="wc-desk">
        <Month weeks={month} />
      </div>

      <section className="wk-two h-sec wrap">
        <div>
          <h2>Covered</h2>
          <ul>
            {covered.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="is-quiet">
          <h2>Not covered</h2>
          <ul>
            {notCovered.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p>
            Bigger work is quoted separately as a fixed-scope project, so your monthly plan stays
            predictable.
          </p>
        </div>
      </section>

      <section className="p-band">
        <div className="h-sec wrap">
          <h2 className="h-title">Built by someone else? We take over carefully.</h2>
          <ol className="p-cols">
            {takeover.map((t) => (
              <li key={t.step}>
                <h3>{t.step}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <NextStep
        title="Put it in safe hands."
        text="Tell us what is live and where it is hosted. We start with a health check and suggest a plan."
        label="Start with a health check"
        to="/contact?topic=care"
      />
    </main>
  );
}
