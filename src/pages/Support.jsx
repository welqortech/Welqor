import { useEffect, useState } from 'react';
import { SITE, whatsappLink } from '../config';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { SUPPORT_LEVELS, SUPPORT_SYMPTOMS, SUPPORT_CHECKLIST, SUPPORT_FIND } from '../help-content';
import { Link } from '../router';
import './Support.css';

// Office hours used for the live status line. Keep in sync with SITE.hours.
const OPEN = { days: [1, 2, 3, 4, 5], from: 9.5, to: 18.5 }; // IST, Mon-Fri

function officeStatus() {
  const now = new Date();
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
  const hour = ist.getHours() + ist.getMinutes() / 60;
  const open = OPEN.days.includes(ist.getDay()) && hour >= OPEN.from && hour < OPEN.to;
  // Same "11:47 PM" format as the reply date on the Connect page.
  const h = ist.getHours();
  const time = `${((h + 11) % 12) + 1}:${String(ist.getMinutes()).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
  return { open, time };
}

const REPORT = [
  'What happened:',
  '',
  'Where (page address or app screen):',
  '',
  'Steps to make it happen again:',
  '',
  'When it started:',
  '',
].join('\n');

function mailFor(symptom, level) {
  const subject = `[${level.subject}] ${symptom.label}`;
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(REPORT)}`;
}

// Pick what is wrong; get how fast we respond, one tip, and a message
// that is already half written.
function Triage({ open }) {
  const [pick, setPick] = useState(null);
  const symptom = SUPPORT_SYMPTOMS.find((x) => x.id === pick);
  const level = symptom ? SUPPORT_LEVELS[symptom.level] : null;

  if (!symptom) {
    return (
      <div className="su-pick">
        <h2 id="su-q">What is going on?</h2>
        <div role="group" aria-labelledby="su-q">
          {SUPPORT_SYMPTOMS.map((x) => (
            <button key={x.id} type="button" onClick={() => setPick(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="su-pick" aria-live="polite">
      <h2>{symptom.label}</h2>
      <dl className="su-answer">
        <div>
          <dt>We treat this as</dt>
          <dd>{level.level}</dd>
        </div>
        <div>
          <dt>Response</dt>
          <dd>
            {level.target}
            {symptom.level === 0 && !open && (
              <span>
                It is out of hours. Urgent emails are still watched, and we act on them as soon as
                we can; the 2-hour target starts when we open.
              </span>
            )}
          </dd>
        </div>
        <div>
          <dt>Before you write</dt>
          <dd>{symptom.tip}</dd>
        </div>
      </dl>
      <div className="su-send">
        <a
          className="btn btn--primary"
          href={whatsappLink(`[${level.subject}] ${symptom.label}

${REPORT}`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon className="su-send__icon" />
          WhatsApp us
        </a>
        <a className="btn su-send__mail" href={mailFor(symptom, level)}>
          Email support
        </a>
        <button type="button" className="wk-text" onClick={() => setPick(null)}>
          Pick something else
        </button>
      </div>
      <p className="su-send__note">
        Both open with the subject and a short report template filled in. WhatsApp (
        {SITE.whatsappLabel}) is fastest.
      </p>
    </div>
  );
}

export default function Support() {
  const [status, setStatus] = useState(officeStatus);
  const [ticks, setTicks] = useState([]);

  useEffect(() => {
    const t = setInterval(() => setStatus(officeStatus()), 10000);
    return () => clearInterval(t);
  }, []);

  const toggle = (i) => setTicks((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i]));

  return (
    <main className="page support-page" id="main">
      <section className="p-hero">
        <div className="wrap">
          <h1 className="p-title">Tell us what broke.</h1>
          <p className="p-lede">
            For clients on a care plan or within 30 days of launch. No ticket system to learn:
            answer one question and send the message it writes for you.
          </p>
          <p className="su-status" role="status">
            <strong className={status.open ? 'is-open' : undefined}>
              {status.open ? 'The studio is in.' : 'Out of hours.'}
            </strong>{' '}
            It is {status.time} in India. {SITE.hours}.
          </p>
        </div>
      </section>

      <div className="wrap">
        <Triage open={status.open} />
      </div>

      <section className="h-sec wrap">
        <h2 className="h-title">How fast we respond.</h2>
        <ul className="su-levels">
          {SUPPORT_LEVELS.map((l) => (
            <li key={l.level}>
              <p className="su-levels__eta">{l.eta.replace('hrs', 'hours')}</p>
              <h3>{l.level}</h3>
              <p>{l.when}</p>
              <p className="su-levels__target">{l.target}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="p-band">
        <div className="su-report h-sec wrap">
          <div>
            <h2 className="h-title">Write a report we can fix in one read.</h2>
            <p className="p-sub">
              Tick these off as you write. Reports with all five usually get fixed without a single
              follow-up question.
            </p>
          </div>
          <div>
            <ul>
              {SUPPORT_CHECKLIST.map((c, i) => (
                <li key={c}>
                  <label>
                    <input type="checkbox" checked={ticks.includes(i)} onChange={() => toggle(i)} />
                    <span>{c}</span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="su-report__count" aria-live="polite">
              {ticks.length === SUPPORT_CHECKLIST.length
                ? 'All five. Ready to send.'
                : `${ticks.length} of ${SUPPORT_CHECKLIST.length} ready`}
            </p>
          </div>
        </div>
      </section>

      <section className="h-sec wrap">
        <h2 className="h-title">Where to find things.</h2>
        <ul className="p-cols">
          {SUPPORT_FIND.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
        <p className="su-foot">
          Not a client yet? <Link to="/work/care">See care plans</Link> or{' '}
          <Link to="/faq">browse the FAQs</Link>.
        </p>
      </section>
    </main>
  );
}
