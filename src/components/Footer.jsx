import { useEffect, useId, useState } from 'react';
import { SITE, whatsappLink } from '../config';
import { Link } from '../router';
import { readStudio } from '../studio-hours';
import Hills from './Hills';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';
import './Footer.css';

const COLUMNS = [
  {
    title: 'Services',
    links: [
      { to: '/services/website-development', label: 'Websites' },
      { to: '/services/ecommerce-development', label: 'Online stores' },
      { to: '/services/web-app-development', label: 'Web apps' },
      { to: '/services/mobile-app-development', label: 'Mobile apps' },
      { to: '/services/android-app-development', label: 'Android apps' },
      { to: '/services/ios-app-development', label: 'iPhone apps' },
    ],
  },
  {
    title: 'Software and AI',
    links: [
      { to: '/services/custom-software-development', label: 'Custom software' },
      { to: '/services/erp-software-development', label: 'ERP software' },
      { to: '/services/crm-development', label: 'CRM software' },
      { to: '/services/ai-development', label: 'AI software' },
      { to: '/services/ai-chatbot-development', label: 'AI chatbots' },
      { to: '/services/business-automation', label: 'Automation' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About' },
      { to: '/services', label: 'All services' },
      { to: '/solutions', label: 'Solutions' },
      { to: '/industries', label: 'Industries' },
      { to: '/technologies', label: 'Technologies' },
    ],
  },
  {
    title: 'How we work',
    links: [
      { to: '/work', label: 'Overview' },
      { to: '/work/project', label: 'Fixed-scope project' },
      { to: '/work/team', label: 'Dedicated team' },
      { to: '/work/care', label: 'Care plan' },
    ],
  },
  {
    title: 'Help',
    links: [
      { to: '/guides', label: 'Guides' },
      { to: '/faq', label: 'FAQs' },
      { to: '/support', label: 'Support Centre' },
      { to: '/contact', label: 'Connect with Welqor' },
    ],
  },
];

// BUILD_YEAR is filled in by webpack.config.js.
const FIRST_YEAR = typeof BUILD_YEAR === 'undefined' ? new Date().getFullYear() : BUILD_YEAR;

// The year, and whether the studio is open. The first render uses the year of
// the build and no status, like the saved HTML; the visitor's clock then takes
// over at once.
function useNow() {
  const [now, setNow] = useState({ year: FIRST_YEAR, studio: null });
  useEffect(() => {
    const tick = () => setNow({ year: new Date().getFullYear(), studio: readStudio() });
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return now;
}

// A list of links. On a phone the title is a button that opens it.
function Column({ title, links }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`ft__col${open ? ' is-open' : ''}`}>
      <p className="ft-label">{title}</p>
      <button className="ft__more" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {title}
        <svg viewBox="0 0 12 8" aria-hidden="true" focusable="false">
          <path d="m1.5 1.5 4.5 4.5 4.5-4.5" />
        </svg>
      </button>
      <ul id={id}>
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { year, studio } = useNow();
  const [days, times] = SITE.hours.split(', ');
  const [from, until] = times.split(' to ');

  return (
    <footer className="ft">
      <Hills open={studio?.open} />

      <div className="wrap">
        <div className="ft__main">
          <div className="ft__say">
            <Logo tone="light" />
            <p className="ft__line">
              We design, build and look after websites, mobile apps, custom software and AI tools for businesses
              anywhere in the world.
            </p>
            <div className="ft__ways">
              <a className="btn ft__wa" href={whatsappLink('Hi Welqor, ')} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="ft__icon" />
                {SITE.whatsappLabel}
              </a>
              <a className="btn ft__mail" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </div>
          </div>

          <nav className="ft__cols" aria-label="Footer">
            {COLUMNS.map((col) => (
              <Column key={col.title} title={col.title} links={col.links} />
            ))}
            <div className="ft__studio">
              <p className="ft-label">Studio hours</p>
              <p>
                {days}
                <br />
                {from} to <span className="ft__keep">{until}</span>
              </p>
              {studio && (
                <p className="ft__status">
                  {studio.open ? (
                    'Open now'
                  ) : (
                    <>
                      Closed now, back <span className="ft__keep">{studio.reopensDay}</span>
                    </>
                  )}
                </p>
              )}
            </div>
          </nav>
        </div>

        <div className="ft__bar">
          <p>
            &copy; {year} {SITE.name}. All rights reserved.
          </p>
          <p className="ft__legal">
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
