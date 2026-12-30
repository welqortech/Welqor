// Copy for the landing page. Edit text here.

/* --------------------------------- Hero --------------------------------- */

export const HERO = {
  title: 'Software that gets used.',
  lede: 'Welqor is a software company in India, working with businesses anywhere in the world. We design, build and look after websites, mobile apps, custom software and AI tools.',
  caption: 'DocVault, a hospital booking app and TaskFlow, three projects we have built. Screens show sample data.',
  captionPhone: 'A hospital booking app we built. The screen shows sample data.',
};

/* ----------------------------- What we build ----------------------------- */
// The picture wall under the hero. `art` picks the drawing (home/Montage.jsx),
// `wide` makes a tile two columns across. The order matters: it is what makes
// the rows fill exactly at six, four and three columns.

export const WALL_TITLE = ['Thirteen kinds of software.', 'One team.'];

export const WALL = [
  { name: 'Websites', to: '/services/website-development', art: 'site', tone: 'clay', wide: true },
  { name: 'Mobile apps', to: '/services/mobile-app-development', art: 'phone', tone: 'sage' },
  { name: 'Online stores', to: '/services/ecommerce-development', art: 'shirt', tone: 'sand' },
  { name: 'Dashboards', to: '/services/web-app-development', art: 'bars', tone: 'teal', wide: true },
  { name: 'CRMs', to: '/services/crm-development', art: 'people', tone: 'bone' },
  { name: 'ERPs', to: '/services/erp-software-development', art: 'boxes', tone: 'gold' },
  { name: 'Booking systems', to: '/services/web-app-development', art: 'month', tone: 'blush' },
  { name: 'Automations', to: '/services/business-automation', art: 'line', tone: 'pine' },
  { name: 'UI and UX design', to: '/services/ui-ux-design', art: 'curve', tone: 'teal' },
  { name: 'Internal tools', to: '/services/custom-software-development', art: 'job', tone: 'sand' },
  { name: 'AI assistants', to: '/services/ai-chatbot-development', art: 'chat', tone: 'sage', wide: true },
  { name: 'Client portals', to: '/services/web-app-development', art: 'key', tone: 'clay' },
  { name: 'Web apps', to: '/services/web-app-development', art: 'sheet', tone: 'bone' },
];

export const LINEUP = [
  {
    title: 'Websites',
    text: 'Marketing sites, landing pages and stores that load fast and bring in calls, bookings and orders.',
    time: '2 to 4 weeks',
    to: '/services/website-development',
  },
  {
    title: 'Web and mobile apps',
    text: 'Sign-in, payments and an admin panel, on one codebase for Android and iOS. We handle store review.',
    time: '6 to 14 weeks',
    to: '/services/mobile-app-development',
  },
  {
    title: 'Custom software',
    text: 'CRMs, ERPs, inventory and back-office tools that follow the way your team already works.',
    time: '6 to 16 weeks',
    to: '/services/custom-software-development',
  },
  {
    title: 'AI and automation',
    text: 'Assistants that answer from your documents, and tools that read invoices and move data for you.',
    time: '3 to 8 weeks',
    to: '/services/ai-development',
  },
];

/* -------------------------------- Process -------------------------------- */

export const TRACK = [
  { when: 'Day 1', title: 'We talk', text: 'A free 30-minute call about your idea, users and deadline.' },
  { when: 'Day 3', title: 'You get a fixed quote', text: 'Scope, timeline and one price, in writing.' },
  { when: 'Each milestone', title: 'You review it', text: 'You test the working build at every milestone, before you pay for it.' },
  { when: 'Launch', title: 'We stay on', text: 'Thirty days of free fixes, then a care plan if you want one.' },
];

/* ------------------------------- Promises ------------------------------- */

export const PROMISES = [
  { lead: 'No surprise invoices.', text: 'The price is fixed before we start. Changes are priced in writing and only go ahead when you say yes.' },
  { lead: 'It is all yours.', text: 'Code, designs, domains and cloud accounts are in your name from day one.' },
  { lead: 'One person to call.', text: 'A single project lead who knows your product and replies within one working day.' },
  { lead: 'Founders on every project.', text: 'B and P are on every project, from the first call to the launch.' },
];

/* ------------------------- Final: "I need ... for ..." ------------------------- */
// The two menus at the end of the page. The choice becomes a ready-written
// message on the contact page.

export const NEEDS = [
  'a website',
  'a mobile app',
  'an online store',
  'a CRM or ERP',
  'an AI assistant',
  'a dashboard',
  'an internal tool',
];

export const PLACES = ['business', 'clinic', 'shop', 'startup', 'school', 'restaurant', 'logistics company', 'factory'];
