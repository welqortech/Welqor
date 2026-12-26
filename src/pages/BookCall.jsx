import { useEffect, useMemo, useRef, useState } from 'react';
import { SITE, CALL, whatsappLink } from '../config';
import { CONNECT_TOPICS } from '../help-content';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { track } from '@vercel/analytics';
import { saveToSheet, loadBookedSlots } from '../sheets';
import Dropdown from '../components/Dropdown';
import Honeypot from '../components/Honeypot';
import './BookCall.css';

/* ------------------------------------------------------------------
   Book a free call: pick a day, pick a time, add a name and email.

   A summary on the side fills in as they go. They confirm on WhatsApp
   (preferred) or here, and can add it to Google Calendar. All times are
   India time (IST, UTC+5:30); slot settings live in config.
------------------------------------------------------------------- */

const IST = 330; // minutes ahead of UTC
const SLOTS = [];
for (let m = CALL.from * 60; m + CALL.length <= CALL.to * 60; m += CALL.step) SLOTS.push(m);

const istDay = (ms) => {
  const d = new Date(ms + IST * 60000);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate(), dow: d.getUTCDay() };
};

function upcomingDays() {
  const out = [];
  for (let i = 1; out.length < CALL.horizon && i < 40; i += 1) {
    const day = istDay(Date.now() + i * 86400000);
    if (CALL.days.includes(day.dow)) out.push(day);
  }
  return out;
}

const dayKey = (day) => `${day.y}-${day.m}-${day.d}`;
const pad2 = (n) => String(n).padStart(2, '0');
// The slot id stored in the sheet: "YYYY-MM-DD HH:MM" in India time.
const slotId = (day, mins) =>
  `${day.y}-${pad2(day.m + 1)}-${pad2(day.d)} ${pad2(Math.floor(mins / 60))}:${pad2(mins % 60)}`;
const asUTC = (day) => new Date(Date.UTC(day.y, day.m, day.d));
const instant = (day, mins) => new Date(Date.UTC(day.y, day.m, day.d, 0, mins) - IST * 60000);

const fmt = (date, opts) => date.toLocaleString('en-IN', { timeZone: 'UTC', ...opts });
const dayLabel = (day, opts) => fmt(asUTC(day), opts);

const istTime = (mins) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return { clock: `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}`, ampm: h < 12 ? 'AM' : 'PM' };
};

const localTime = (date) =>
  date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?([ap])\.?m\.?/i, (_, x) => ` ${x.toUpperCase()}M`);

const sameZone = () => new Date().getTimezoneOffset() === -IST;

const gcalStamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const PARTS = [
  ['Morning', SLOTS.filter((m) => m < 12 * 60)],
  ['Afternoon', SLOTS.filter((m) => m >= 12 * 60)],
];

function Summary({ day, mins, topic }) {
  const start = day && mins != null ? instant(day, mins) : null;
  const t = mins != null ? istTime(mins) : null;
  const rows = [
    ['Day', day && dayLabel(day, { weekday: 'long', day: 'numeric', month: 'long' }), 'Pick a day'],
    ['Time', t && `${t.clock} ${t.ampm} IST`, 'Pick a time'],
    start && !sameZone() && ['Your time', localTime(start)],
    ['Where', 'Google Meet'],
    ['About', CONNECT_TOPICS[topic].label.replace(/^a /, '').replace(/^./, (c) => c.toUpperCase())],
  ].filter(Boolean);
  return (
    <dl className="bk-sum" aria-label="Your booking so far">
      {rows.map(([label, value, empty]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd className={value ? undefined : 'is-empty'}>{value || empty}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function BookCall({ initialTopic = 'project' }) {
  const days = useMemo(upcomingDays, []);
  const [day, setDay] = useState(null);
  const [mins, setMins] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: initialTopic, company: '', website: '' });
  const [tried, setTried] = useState(false);

  const [booked, setBooked] = useState(() => new Set()); // slot ids taken in the sheet
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [status, setStatus] = useState('idle'); // idle | saving | done | taken | error
  const savedKey = useRef('');

  const refreshSlots = () =>
    loadBookedSlots().then((ids) => {
      setBooked(ids);
      setLoadingSlots(false);
      return ids;
    });

  useEffect(() => {
    refreshSlots();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const takenFor = (d) => new Set(d ? SLOTS.filter((m) => booked.has(slotId(d, m))) : []);
  const taken = takenFor(day);

  // If the chosen time is (or becomes) booked for the chosen day, clear it.
  useEffect(() => {
    if (day && mins != null && booked.has(slotId(day, mins)) && status !== 'done') setMins(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day, booked]);

  const set = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (status === 'error' || status === 'taken') setStatus('idle');
  };
  const pickDay = (d) => {
    setDay(d);
    if (status !== 'done') setStatus('idle');
  };
  const pickTime = (m) => {
    setMins(m);
    if (status !== 'done') setStatus('idle');
  };

  const emailOk = /^\S+@\S+\.\S+$/.test(form.email.trim());
  const missing = [
    !day && 'a day',
    mins == null && 'a time',
    !form.name.trim() && 'your name',
    !emailOk && 'an email for the Meet link',
  ].filter(Boolean);
  const ready = missing.length === 0;

  const start = day && mins != null ? instant(day, mins) : null;
  const t = mins != null ? istTime(mins) : null;
  const longDay = day ? dayLabel(day, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const when = day && t ? `${longDay}, ${t.clock} ${t.ampm} IST` : '';
  const yours = start && !sameZone() ? ` (${localTime(start)} your time)` : '';
  const summary = [
    `Hi Welqor, I would like to book a free 30-minute call.`,
    '',
    `When: ${when}${yours}`,
    `About: ${CONNECT_TOPICS[form.topic].label}`,
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    form.phone.trim() && `WhatsApp: ${form.phone.trim()}`,
    form.company.trim() && `Company: ${form.company.trim()}`,
  ]
    .filter((l) => l !== false && l !== '')
    .join('\n');

  const waHref = whatsappLink(summary);
  // The calendar event's description: everything the visitor needs on the day.
  const end = mins != null ? istTime(mins + CALL.length) : null;
  const endLocal = start ? localTime(new Date(start.getTime() + CALL.length * 60000)) : '';
  const calendarDetails = start
    ? [
        'Free 30-minute discovery call with Welqor',
        '',
        `When: ${longDay}, ${t.clock} ${t.ampm} to ${end.clock} ${end.ampm} (India time, IST)`,
        !sameZone() && `Your time: ${localTime(start)} to ${endLocal}`,
        `Where: Google Meet. We will email the link to ${form.email.trim()} within one working day.`,
        `About: ${CONNECT_TOPICS[form.topic].label}`,
        `Booked by: ${form.name.trim()}${form.company.trim() ? `, ${form.company.trim()}` : ''}`,
        '',
        'Before the call:',
        '• Write a few lines about the idea',
        '• Gather examples you like, or links to what you have today',
        '• Note any deadline we should know about',
        '',
        'Need to reschedule?',
        `WhatsApp: ${SITE.whatsappLabel}`,
        `Email: ${SITE.email}`,
        '',
        'Welqor · https://www.welqor.in',
      ]
        .filter((l) => l !== false)
        .join('\n')
    : '';
  const gcalHref = start
    ? `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Discovery call with Welqor')}&dates=${gcalStamp(start)}/${gcalStamp(new Date(start.getTime() + CALL.length * 60000))}&details=${encodeURIComponent(calendarDetails)}&location=${encodeURIComponent('Google Meet (link sent by email)')}`
    : '#';

  // Save the booking to the sheet. The same booking is never saved twice.
  const book = async (via) => {
    const id = slotId(day, mins);
    const key = [id, form.name.trim(), form.email.trim()].join('|');
    if (savedKey.current === key) return;
    savedKey.current = key;
    setStatus('saving');
    const result = await saveToSheet('Book a free call', {
      name: form.name.trim(),
      email: form.email.trim(),
      topic: CONNECT_TOPICS[form.topic].label,
      company: form.company.trim(),
      phone: form.phone.trim(),
      website: form.website,
      date: longDay,
      time: `${t.clock} ${t.ampm}`,
      localTime: start.toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' }),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
      via,
      slot: id,
    });
    if (result.ok) {
      track('Call booked', { via, topic: form.topic });
      setStatus('done');
      setBooked((b) => new Set(b).add(id));
      return;
    }
    savedKey.current = '';
    if (result.error === 'slot-taken') {
      setStatus('taken');
      setMins(null);
      refreshSlots();
    } else {
      setStatus('error');
    }
  };

  const onSubmit = () => {
    if (!ready) {
      setTried(true);
      return;
    }
    book('Website');
  };

  // WhatsApp opens straight away (browsers block it after a wait);
  // the booking is saved alongside.
  const onWhatsApp = (e) => {
    if (!ready) {
      e.preventDefault();
      setTried(true);
      return;
    }
    book('WhatsApp');
  };

  const reset = () => {
    savedKey.current = '';
    setMins(null);
    setStatus('idle');
    setTried(false);
  };

  return (
    <div className="bk">
      <div className="bk__main">
        {/* 1. Day */}
        <section className="bk-step">
          <h2>Pick a day</h2>
          <div className="bk-days" role="radiogroup" aria-label="Pick a day">
            {days.map((d, i) => {
              const on = day && dayKey(day) === dayKey(d);
              const full = takenFor(d).size === SLOTS.length;
              return (
                <button
                  key={dayKey(d)}
                  type="button"
                  role="radio"
                  aria-checked={Boolean(on)}
                  disabled={full}
                  className={`bk-day${on ? ' is-on' : ''}${d.dow === 1 && i > 0 ? ' is-week' : ''}`}
                  onClick={() => pickDay(d)}
                >
                  <span>{dayLabel(d, { weekday: 'short' })}</span>
                  <strong>{d.d}</strong>
                  <span>{full ? 'Full' : dayLabel(d, { month: 'short' })}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Time */}
        <section className="bk-step">
          <h2>Pick a time</h2>
          <p className="bk-step__note">
            {start && !sameZone()
              ? `India time. That is ${localTime(start)} where you are.`
              : 'India time. Each call is 30 minutes.'}
            {loadingSlots && ' Checking availability…'}
          </p>
          <div role="radiogroup" aria-label="Pick a time (India time)">
            {PARTS.map(([part, slots]) => (
              <div className="bk-times" key={part}>
                <p>{part}</p>
                <div>
                  {slots.map((m) => {
                    const lt = istTime(m);
                    const gone = taken.has(m);
                    return (
                      <button
                        key={m}
                        type="button"
                        role="radio"
                        aria-checked={mins === m}
                        aria-label={`${lt.clock} ${lt.ampm} India time${gone ? ', already booked' : ''}`}
                        disabled={gone}
                        onClick={() => pickTime(m)}
                      >
                        {lt.clock}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Details */}
        <section className="bk-step">
          <h2>Who are we meeting?</h2>
          <div className="bk-fields">
            <label className="bk-field">
              <span>Your name</span>
              <input name="name" autoComplete="name" value={form.name} onChange={set} aria-invalid={tried && !form.name.trim()} />
            </label>
            <label className="bk-field">
              <span>Email for the Meet link</span>
              <input name="email" type="email" inputMode="email" autoComplete="email" value={form.email} onChange={set} aria-invalid={tried && !emailOk} />
            </label>
            <label className="bk-field">
              <span>WhatsApp number (optional)</span>
              <input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set} />
            </label>
            <div className="bk-field">
              <span id="bk-topic">We will talk about</span>
              <Dropdown
                look="field"
                labelledBy="bk-topic"
                value={form.topic}
                onChange={(value) => set({ target: { name: 'topic', value } })}
                options={Object.entries(CONNECT_TOPICS).map(([value, x]) => ({
                  value,
                  label: x.label.replace(/^a /, '').replace(/^./, (c) => c.toUpperCase()),
                }))}
              />
            </div>
            <label className="bk-field">
              <span>Company or website (optional)</span>
              <input name="company" autoComplete="organization" value={form.company} onChange={set} />
            </label>
          </div>
          <Honeypot value={form.website} onChange={set} />
        </section>
      </div>

      <aside className="bk__side">
        <h2>{status === 'done' ? 'You are booked in.' : 'Your free call'}</h2>
        <Summary day={day} mins={mins} topic={form.topic} />

        {status === 'done' ? (
          <div className="bk-done" role="status">
            <p>
              {when}. We will send the Google Meet link to <strong>{form.email.trim()}</strong> within one
              working day.
            </p>
            <div className="bk-done__row">
              <a className="btn btn--primary" href={gcalHref} target="_blank" rel="noopener noreferrer">
                Add to Google Calendar
              </a>
              <button type="button" className="wk-text" onClick={reset}>
                Book another time
              </button>
            </div>
          </div>
        ) : (
          <div className="bk-actions">
            <a className="btn btn--primary bk-wa" href={waHref} target="_blank" rel="noopener noreferrer" onClick={onWhatsApp}>
              <WhatsAppIcon className="bk-wa__icon" />
              Confirm on WhatsApp
            </a>
            <button type="button" className="btn bk-submit" onClick={onSubmit} disabled={status === 'saving'}>
              {status === 'saving' ? 'Booking your slot…' : 'Book it here'}
            </button>
            <p
              className={`bk-actions__note${(tried && !ready) || status === 'taken' || status === 'error' ? ' is-warn' : ''}`}
              aria-live="polite"
            >
              {status === 'taken'
                ? 'Someone just booked that time. Please pick another slot.'
                : status === 'error'
                  ? `We could not save your booking. Please try again, or message us on WhatsApp at ${SITE.whatsappLabel}.`
                  : ready
                    ? 'We confirm the slot and send the Google Meet link within one working day.'
                    : `Still needed: ${missing.join(', ')}.`}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
