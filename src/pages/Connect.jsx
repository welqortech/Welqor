import { useMemo, useRef, useState } from 'react';
import { SITE, whatsappLink } from '../config';
import BookCall from './BookCall';
import ReplyClock from './ReplyClock';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { track } from '@vercel/analytics';
import { saveToSheet } from '../sheets';
import { CONNECT_TOPICS, CONNECT_NEEDS, CONNECT_WHEN, CONNECT_BUDGET, CONNECT_NEXT } from '../help-content';
import Dropdown from '../components/Dropdown';
import Honeypot from '../components/Honeypot';
import './Connect.css';

// The site's one form. It reads like a letter: visitors fill in the blanks.
// Links can preset it, e.g. /contact?topic=team&message=...

function readPreset() {
  const params = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search);
  const topic = CONNECT_TOPICS[params.get('topic')] ? params.get('topic') : 'project';
  const message = params.get('message') || '';
  // A pre-written message (e.g. from the team builder) opens the letter;
  // otherwise the page opens on booking a call. ?mode=call|write overrides.
  const asked = params.get('mode');
  const mode = asked === 'call' || asked === 'write' ? asked : message ? 'write' : 'call';
  return { topic, message, mode };
}

const TOPICS = Object.entries(CONNECT_TOPICS).map(([value, t]) => ({ value, label: t.label }));

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Your name';
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'An email we can reply to';
  if (v.message.trim().length < 10) e.message = 'A sentence or two about the idea';
  return e;
}

function Blank({ id, label, error, width, ...props }) {
  return (
    <span className={`blank${error ? ' blank--error' : ''}`} style={{ '--w': width }}>
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <input id={id} aria-invalid={Boolean(error)} placeholder={label} {...props} />
    </span>
  );
}

export default function Connect() {
  const preset = useMemo(readPreset, []);
  const [v, setV] = useState({
    name: '',
    company: '',
    email: '',
    topic: preset.topic,
    when: CONNECT_WHEN[0],
    budget: CONNECT_BUDGET[0],
    phone: '',
    website: '', // honeypot
    message: preset.message,
  });
  const [needs, setNeeds] = useState([]);
  const [errors, setErrors] = useState({});
  const [sendState, setSendState] = useState('idle'); // idle | sending | sent | error
  const [mode, setMode] = useState(preset.mode);
  const formRef = useRef(null);

  const set = (e) => {
    const { name, value } = e.target;
    setV((s) => ({ ...s, [name]: value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  };
  const toggle = (n) => setNeeds((l) => (l.includes(n) ? l.filter((x) => x !== n) : [...l, n]));

  // Send = save the message to the "Write to us" tab of the Google Sheet.
  const onSubmit = async (e) => {
    e.preventDefault();
    if (sendState === 'sending') return;
    const found = validate(v);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`c-${first}`)?.focus();
      return;
    }
    setSendState('sending');
    const result = await saveToSheet('Write to us', {
      name: v.name.trim(),
      email: v.email.trim(),
      company: v.company.trim(),
      topic: CONNECT_TOPICS[v.topic].label,
      needs: needs.join(', '),
      timing: v.when,
      budget: v.budget,
      phone: v.phone.trim(),
      website: v.website,
      message: v.message.trim(),
    });
    if (result.ok) track('Message sent', { topic: v.topic, budget: v.budget });
    setSendState(result.ok ? 'sent' : 'error');
  };

  const writeAnother = () => {
    setV((s) => ({ ...s, message: '' }));
    setNeeds([]);
    setSendState('idle');
  };

  return (
    <main className="page connect" id="main">
      <section className="p-hero cn-hero">
        <div className="wrap">
          <h1 className="p-title">
            {mode === 'call' ? 'Talk it through with a founder.' : 'Tell us what you need.'}
          </h1>
          <p className="p-lede">
            {mode === 'call'
              ? 'Book a free 30-minute call. One of the founders joins on Google Meet to talk through your idea, your users and your deadline.'
              : 'Fill in the blanks and send it. It goes straight to our team, and we reply within one working day.'}
          </p>
          <div className="cn-tabs" role="tablist" aria-label="How would you like to reach us?">
            <button type="button" role="tab" aria-selected={mode === 'call'} onClick={() => setMode('call')}>
              Book a free call
            </button>
            <button type="button" role="tab" aria-selected={mode === 'write'} onClick={() => setMode('write')}>
              Write to us
            </button>
          </div>
          <a
            className="cn-wa"
            href={whatsappLink('Hi Welqor, ')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('WhatsApp opened', { from: 'contact' })}
          >
            <WhatsAppIcon className="cn-wa__icon" />
            <span>
              Or chat on WhatsApp, <span>{SITE.whatsappLabel}</span>
            </span>
          </a>
        </div>
      </section>

      {mode === 'call' && (
        <div className="wrap">
          <BookCall initialTopic={preset.topic} />
        </div>
      )}

      {mode === 'write' && (
      <div className="wrap">
        <form className="letter" ref={formRef} onSubmit={onSubmit} noValidate>
          <p className="letter__line">
            Hi Welqor, I am{' '}
            <Blank id="c-name" name="name" label="your name" autoComplete="name" width="9ch" value={v.name} onChange={set} error={errors.name} />
            {' '}from{' '}
            <Blank id="c-company" name="company" label="company (optional)" autoComplete="organization" width="15ch" value={v.company} onChange={set} />
            .
          </p>

          <p className="letter__line">
            I would like to talk about{' '}
            <Dropdown
              id="c-topic"
              label="Topic"
              value={v.topic}
              onChange={(value) => set({ target: { name: 'topic', value } })}
              options={TOPICS}
            />
            , and I would like to start{' '}
            <Dropdown
              id="c-when"
              label="When"
              value={v.when}
              onChange={(value) => set({ target: { name: 'when', value } })}
              options={CONNECT_WHEN}
            />
            .
          </p>

          <p className="letter__line">
            My budget is{' '}
            <Dropdown
              id="c-budget"
              label="Budget"
              value={v.budget}
              onChange={(value) => set({ target: { name: 'budget', value } })}
              options={CONNECT_BUDGET}
            />
            .
          </p>

          <fieldset className="letter__needs">
            <legend className="letter__line">It involves</legend>
            {CONNECT_NEEDS.map((n) => (
              <label className="stamp" key={n}>
                <input type="checkbox" checked={needs.includes(n)} onChange={() => toggle(n)} />
                <span>{n}</span>
              </label>
            ))}
          </fieldset>

          <div className={`letter__idea${errors.message ? ' blank--error' : ''}`}>
            <label className="letter__line" htmlFor="c-message">
              Here is the idea:
            </label>
            <textarea
              id="c-message"
              name="message"
              rows={4}
              value={v.message}
              onChange={set}
              aria-invalid={Boolean(errors.message)}
              placeholder="What are you building, who is it for, and what is not working today?"
            />
          </div>

          <p className="letter__line">
            You can reply to{' '}
            <Blank id="c-email" name="email" type="email" inputMode="email" label="your email" autoComplete="email" width="14ch" value={v.email} onChange={set} error={errors.email} />
            {' '}or WhatsApp{' '}
            <Blank id="c-phone" name="phone" type="tel" inputMode="tel" label="number (optional)" autoComplete="tel" width="13ch" value={v.phone} onChange={set} />
            .
          </p>
          <Honeypot value={v.website} onChange={set} />

          {Object.keys(errors).some((k) => errors[k]) && (
            <p className="letter__missing" role="alert">
              Still missing: {Object.values(errors).filter(Boolean).join(', ').toLowerCase()}.
            </p>
          )}

          <div className="letter__foot">
            <button type="submit" className="btn btn--primary" disabled={sendState === 'sending'}>
              {sendState === 'sending' ? 'Sending…' : 'Send it'}
            </button>
          </div>

          {sendState === 'error' && (
            <p className="letter__missing" role="alert">
              We could not send your message just now. Please try again, or reach us on WhatsApp at{' '}
              {SITE.whatsappLabel}.
            </p>
          )}

          {sendState === 'sent' && (
            <div className="letter__done" role="status">
              <p className="letter__done-title">Delivered. Thank you, {v.name.trim().split(' ')[0]}.</p>
              <p>
                Your message is with our team. We will reply to <strong>{v.email.trim()}</strong> within
                one working day.
              </p>
              <button type="button" className="wk-text" onClick={writeAnother}>
                Write another message
              </button>
            </div>
          )}
        </form>
      </div>

      )}

      <section className="cn-after p-band">
        <div className="h-sec wrap">
          <ReplyClock />
          <ol className="p-cols" style={{ '--n': 3 }}>
            {CONNECT_NEXT.map((s) => (
              <li key={s.title}>
                <p className="cn-after__when">{s.when}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
