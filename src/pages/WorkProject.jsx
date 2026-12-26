import { PROJECT_PAGE } from '../pages-content';
import { Link } from '../router';
import NextStep from '../components/NextStep';
import WorkSwitcher from './WorkSwitcher';
import './Work.css';

export default function WorkProject() {
  const { milestones, included, change, fit, notFit } = PROJECT_PAGE;

  return (
    <main className="page work-page" id="main">
      <section className="p-hero">
        <div className="wrap">
          <WorkSwitcher current="/work/project" />
          <h1 className="p-title">
            One scope. One price. <br className="p-br" />
            <span className="p-keep">Paid as it ships.</span>
          </h1>
          <p className="p-lede">
            For a website, app or tool with a clear goal. You approve a written scope and a fixed
            price before we start, and pay in milestones you can see and test.
          </p>
        </div>
      </section>

      {/* The proposal, as the client receives it. */}
      <section className="wp-desk" aria-labelledby="wp-quote-title">
        <div className="wp-paper">
          <p className="wp-paper__head">
            <span>Welqor</span>
            <span>Proposal</span>
          </p>
          <h2 id="wp-quote-title">What is in the quote</h2>
          <ul>
            {included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="wp-paper__total">
            <span>Total</span>
            <span>One fixed number</span>
          </p>
          <p className="wp-paper__foot">
            Agreed in writing before work starts. No line items appear later for things you assumed
            were included.
          </p>
        </div>
      </section>

      <section className="h-sec wrap">
        <div className="h-row">
          <h2 className="h-title">Four milestones, four payments.</h2>
          <Link className="h-link" to="/#how">
            See how a project runs
          </Link>
        </div>
        <p className="p-sub">Each milestone is invoiced only after you have seen it working.</p>
        <ol className="p-cols">
          {milestones.map((m) => (
            <li key={m.name}>
              <h3>{m.name}</h3>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="p-band">
        <div className="h-sec wrap">
          <h2 className="h-title">New ideas are welcome. Surprise invoices are not.</h2>
          <ol className="p-cols" style={{ '--n': 3 }}>
            {change.map((c) => (
              <li key={c.step}>
                <h3>{c.step}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wk-two h-sec wrap">
        <div>
          <h2>Choose a project if</h2>
          <ul>
            {fit.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div className="is-quiet">
          <h2>Look elsewhere if</h2>
          <ul>
            {notFit.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p>
            That sounds more like a <Link to="/work/team">dedicated team</Link>.
          </p>
        </div>
      </section>

      <div className="p-band">
        <NextStep
          title="Get your fixed quote."
          text="A short call, then a written scope, timeline and price, usually within two working days."
          label="Request a quote"
          to="/contact?topic=project"
        />
      </div>
    </main>
  );
}
