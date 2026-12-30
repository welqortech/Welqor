// Guides: /guides/<slug>. Honest answers to questions people search for
// before they hire anyone. Edit text here; titles are in seo.json.
//
// - `answer` is the whole answer in two or three sentences. Search engines
//   and AI assistants quote it, so it must stand on its own.
// - Every outside number has a source. Check them each year, then change
//   `updated` (only when something in the guide really changed).
// - `blocks` are drawn in order: { h } heading, { p } paragraph,
//   { list } points, { table: { head, rows } }.

export const GUIDES = [
  /* ---------------------------- Website cost ---------------------------- */
  {
    slug: 'website-cost-in-india',
    h1: 'How much does a website cost in India?',
    card: 'What freelancers, agencies and online stores cost, with sources, and what moves the price.',
    published: '2026-12-30',
    updated: '2026-12-30',
    answer:
      'In 2026, a small business website built by an Indian agency usually costs ₹50,000 to ₹1,50,000. A freelancer may charge ₹10,000 to ₹80,000, and an online store from an agency starts at about ₹80,000. Domain and hosting add roughly ₹3,000 to ₹8,000 a year.',
    blocks: [
      { h: 'What do different people charge?' },
      { p: 'These are published figures from companies that sell websites or hosting in India, read in December 2026. They are not our prices. We quote each project on its own.' },
      {
        table: {
          head: ['Who builds it', 'Typical price', 'Published by'],
          rows: [
            ['You, with a website builder', '₹2,000 to ₹6,000 a year', 'Hostinger'],
            ['Freelancer, small site', '₹10,000 to ₹80,000', 'Hostinger, Intersmart'],
            ['Agency, small business site', '₹50,000 to ₹1,50,000', 'Hostinger, Intersmart'],
            ['Agency, online store', '₹80,000 to ₹5,00,000 or more', 'Intersmart, GoDaddy'],
            ['Domain name', '₹500 to ₹1,500 a year', 'Hostinger'],
            ['Domain and hosting, small site', '₹3,000 to ₹8,000 a year', 'Hostinger'],
          ],
        },
      },
      { h: 'Why do quotes for the same website differ so much?' },
      { p: 'Because they are not for the same website. One price is a template with your logo on it. Another includes the writing, the photography, a custom design and three months of changes. Before you compare two prices, compare what is in them.' },
      {
        list: [
          'Pages: five pages and fifty pages are different jobs.',
          'Words and photos: who writes them is often the biggest hidden cost.',
          'Design: a template, or drawn for you.',
          'What it does: reading is cheap. Payments, bookings and logins are not.',
          'Languages: each one is more to write, check and keep up to date.',
          'After launch: who fixes it, and for how long.',
        ],
      },
      { h: 'Which costs come back every year?' },
      { p: 'The domain and hosting, always. Then any paid themes, plugins or store platform, business email, and someone to keep the site updated. Ask for the yearly total along with the build price, and check that every account will be in your name.' },
      { h: 'How can you spend less without regretting it?' },
      {
        list: [
          'Launch with the five pages people need. Add the rest when someone asks for them.',
          'Write the first draft yourself. Nobody knows your customers better.',
          'Use good phone photos of your real work instead of stock pictures.',
          'Choose something your team can edit, so small changes cost nothing.',
        ],
      },
      { h: 'When is the cheapest quote a bad sign?' },
      { p: 'When it does not say who owns the domain, when there is no written list of pages, or when the yearly renewal is not mentioned. A site you cannot move is not cheap.' },
    ],
    sources: [
      { label: 'Hostinger: website cost in India, February 2026', href: 'https://www.hostinger.com/in/tutorials/website-cost' },
      { label: 'Intersmart: small business website cost, March 2026', href: 'https://www.intersmartsolution.com/?p=5787' },
      { label: 'GoDaddy India: cost to build a website, April 2026', href: 'https://www.godaddy.com/resources/in/skills/cost-to-build-a-website-in-india' },
    ],
    services: ['website-development', 'ecommerce-development'],
    next: { title: 'Want the real number for yours?', text: 'Tell us what the site has to do. You get a fixed price in writing after a free 30-minute call.', ask: 'I would like a price for a website.' },
  },

  /* ------------------------- Android or iPhone ------------------------- */
  {
    slug: 'android-or-iphone-app-first',
    h1: 'Should you build an Android or iPhone app first?',
    card: 'It depends on where your customers live. The numbers for India, the US and the world.',
    published: '2026-12-30',
    updated: '2026-12-30',
    answer:
      'Build for the phones your customers already own. In India that is Android, on about 95% of phones. In the United States it is iPhone, on about 57%. If you need both within a year, build one shared app with Flutter or React Native and publish it to both stores.',
    blocks: [
      { h: 'Who uses which phone?' },
      {
        table: {
          head: ['Where', 'Android', 'iPhone'],
          rows: [
            ['India', '94.75%', '5.2%'],
            ['United States', '43.27%', '56.7%'],
            ['Worldwide', '72.06%', '27.92%'],
          ],
        },
      },
      { p: 'StatCounter, November 2026. These are averages for whole countries. Your own website analytics show what your visitors use, and that is the number to trust.' },
      { h: 'How do the two stores compare?' },
      {
        table: {
          head: ['', 'Google Play', 'App Store'],
          rows: [
            ['Account fee', '25 US dollars, once', '99 US dollars, every year'],
            ['Company account needs', 'Business details and checks', 'Legal entity, D-U-N-S number, website and email on your domain'],
            ['Before the first launch', 'New personal accounts: 12 testers for 14 days in a row', 'A review of every version'],
          ],
        },
      },
      { p: 'The Google Play testing rule applies to personal accounts created after 13 November 2023. It surprises people, because it adds at least two weeks at the very moment they think they have finished.' },
      { h: 'When should you build only one?' },
      {
        list: [
          'Android only: an app for your own staff, field teams, or anything using barcode scanners and receipt printers.',
          'iPhone only: customers mostly in the US, or a product built around the Apple Watch or iPad.',
          'Neither yet: people will use it less than once a month. Build a web app, which works on both from a link.',
        ],
      },
      { h: 'Does one shared app feel worse?' },
      { p: 'For ordering, booking, content and staff tools, people do not notice a difference when it is built with care. They do notice in apps that lean on the hardware, such as video editing, Bluetooth devices or games. Those deserve a native build.' },
      { h: 'What would we do?' },
      { p: 'For a business in India with customers across the country: one Flutter app, Android released first, iPhone a few weeks later. You learn from the larger group, and the second store costs far less than a second app.' },
    ],
    sources: [
      { label: 'StatCounter: India', href: 'https://gs.statcounter.com/os-market-share/mobile/india' },
      { label: 'StatCounter: United States', href: 'https://gs.statcounter.com/os-market-share/mobile/united-states-of-america' },
      { label: 'StatCounter: worldwide', href: 'https://gs.statcounter.com/os-market-share/mobile/worldwide' },
      { label: 'Google Play: testing for new personal accounts', href: 'https://support.google.com/googleplay/android-developer/answer/14151465?hl=en' },
      { label: 'Google Play: registration fee', href: 'https://support.google.com/googleplay/android-developer/answer/6112435?hl=en' },
      { label: 'Apple Developer Program: enrolment', href: 'https://developer.apple.com/programs/enroll/' },
    ],
    services: ['mobile-app-development', 'android-app-development', 'ios-app-development'],
    next: { title: 'Not sure which one you need?', text: 'Tell us who will use it and where. We will give you a straight answer on a free call.', ask: 'I want to build an app and I am not sure whether to start with Android or iPhone.' },
  },

  /* ----------------------- Custom or ready-made ----------------------- */
  {
    slug: 'custom-vs-ready-made-software',
    h1: 'Custom software or ready-made: which should you choose?',
    card: 'A simple test for ERP, CRM and stock software, including when not to hire us.',
    published: '2026-12-30',
    updated: '2026-12-30',
    answer:
      'Buy ready-made software when it does most of what you need and the rest is habit. Build custom software when the part it cannot do is the part that makes your business money, or when fees per user have grown past the cost of owning your own.',
    blocks: [
      { h: 'How do the two compare?' },
      {
        table: {
          head: ['', 'Ready-made', 'Custom'],
          rows: [
            ['Start using it', 'This week', 'In 6 to 16 weeks'],
            ['First-year cost', 'Lower', 'Higher'],
            ['Cost as you add people', 'Rises with every user', 'Mostly flat'],
            ['Fits your process', 'Most of it', 'All of it'],
            ['New features', 'When the vendor decides', 'When you decide'],
            ['If the vendor closes', 'You move out', 'You still have the code'],
          ],
        },
      },
      { h: 'What is a quick way to decide?' },
      { p: 'Write down the ten things your team does most often. Try a ready-made product for a week and mark each one: works, works with a change of habit, or cannot be done.' },
      {
        list: [
          'Nine or ten work: buy it, and stop reading.',
          'Six to eight work: buy it, and build a small tool for the gap.',
          'Five or fewer work: custom software will probably cost you less over three years.',
        ],
      },
      { p: 'It is a rule of thumb, not a law. But it moves the talk from features to your actual working day.' },
      { h: 'What should almost nobody build?' },
      { p: 'Accounting, payroll, email, video calls and payment processing. The rules change often, mistakes are expensive, and good products already exist. Connect to them instead.' },
      { h: 'What is usually worth building?' },
      {
        list: [
          'Stock with unusual sizes or units. A clothing store we built counts every colour, size and length on its own.',
          'Prices that depend on the customer, the quantity or the day.',
          'Production steps that are different in your factory.',
          'The link between two good tools that ignore each other.',
        ],
      },
      { h: 'What does custom software cost after launch?' },
      { p: 'Plan for hosting, security updates and small changes each month. If someone quotes you a build with no mention of upkeep, ask. Software that nobody looks after does not stay as it was. It slowly stops working.' },
    ],
    sources: [],
    services: ['erp-software-development', 'crm-development', 'custom-software-development'],
    next: { title: 'Bring us your list of ten.', text: 'We will tell you what to buy, what to connect and what is worth building. The first call is free.', ask: 'I am deciding between ready-made and custom software.' },
  },

  /* ------------------------ Chatbot or assistant ------------------------ */
  {
    slug: 'chatbot-or-ai-assistant',
    h1: 'Simple chatbot or AI assistant: what does your business need?',
    card: 'We have built both. Here is when the simple one wins, and what WhatsApp charges.',
    published: '2026-12-30',
    updated: '2026-12-30',
    answer:
      'Choose a simple chatbot, with menus and written answers, if customers ask the same few questions. Choose an AI assistant if they ask in their own words, in several languages, or about information that changes. Either way, make it easy to reach a person.',
    blocks: [
      { h: 'What is the difference?' },
      {
        table: {
          head: ['', 'Simple chatbot', 'AI assistant'],
          rows: [
            ['How it answers', 'You wrote every reply', 'It writes replies from your documents'],
            ['Wrong answers', 'Only if you wrote one', 'Possible, so it needs limits and checks'],
            ['Unusual questions', 'Gets stuck', 'Usually copes'],
            ['Running cost', 'Close to nothing', 'A small charge for each conversation'],
            ['Keeping it current', 'Edit each answer', 'Update the document it reads'],
          ],
        },
      },
      { h: 'When is the simple one better?' },
      { p: 'More often than people selling AI will tell you. For a school website we built the help chat with written answers and no AI at all. Parents ask about admissions, fees and timings. Those answers must be exactly right and rarely change, so there was nothing for AI to add.' },
      { h: 'When is AI worth it?' },
      {
        list: [
          'You have hundreds of products or a thick manual, and nobody can write an answer for everything.',
          'Customers mix languages, or describe a problem instead of naming it.',
          'The bot has to do something with the reply, such as fill in an order or a form.',
          'It has to talk. Voizon, our own product, asks interview questions out loud and scores the spoken answers. No menu can do that.',
        ],
      },
      { h: 'How do you stop an AI assistant making things up?' },
      {
        list: [
          'Let it answer only from information you have approved.',
          'Make "I am not sure" an allowed answer, followed by a person.',
          'Keep prices, refunds and anything medical or legal behind fixed replies.',
          'Read the conversations every week and fix the source, not just the reply.',
        ],
      },
      { h: 'What does WhatsApp charge a business?' },
      { p: 'Meta charges for each message a business sends, by type and by country. Messages from customers are free to receive. When a customer writes, a 24-hour window opens in which you can reply freely in your own words. Since 1 October 2026, the first 1,000 of those replies a month are free for each number, and after that they are charged too.' },
      { p: 'WhatsApp also has a rule about AI. Bots that serve your own customers are fine. General-purpose assistants that answer anything have not been allowed since January 2026.' },
    ],
    sources: [
      { label: 'Meta: WhatsApp Business Platform pricing', href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing' },
      { label: 'TechCrunch: WhatsApp bars general-purpose chatbots', href: 'https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/' },
    ],
    services: ['ai-chatbot-development', 'ai-development', 'business-automation'],
    next: { title: 'Show us fifty real questions.', text: 'Copy them from your chats. We will tell you which kind of bot they need, or whether you need one at all.', ask: 'I am thinking about a chatbot for my business.' },
  },

  /* ----------------------- Choosing a company ----------------------- */
  {
    slug: 'choose-a-software-company',
    h1: 'How to choose a software development company',
    card: 'Ten questions to ask anyone before you pay them, and the answers to listen for.',
    published: '2026-12-30',
    updated: '2026-12-30',
    answer:
      'Ask to see something they built that is live, find out who will do the work, and get three things in writing: the price, who owns the code and accounts, and what happens after launch. A good company answers all of them on the first call.',
    blocks: [
      { h: 'Ten questions to ask' },
      { p: 'Ask us these too. Our own answers are in our FAQs and proposals.' },
      {
        list: [
          'Can I use something you built? A live link tells you more than a slide.',
          'Who exactly will work on this, and can I meet them?',
          'Is the price fixed or an estimate? What would change it?',
          'What do I see, and when? Listen for a working version, not a progress report.',
          'Do I pay before or after I have seen each part work?',
          'Whose name are the domain, hosting and store accounts in?',
          'When does the code become mine?',
          'What is not included?',
          'Who fixes a problem in the first month, and what does it cost?',
          'If we stop working together, what do you hand over?',
        ],
      },
      { h: 'What are the warning signs?' },
      {
        list: [
          'A price within minutes, without a single question about your business.',
          'A promise of first place on Google. Nobody can promise that.',
          'Hosting only in their account, "to make it easier for you".',
          'No written scope, or one with no list of what is left out.',
          'Every answer is yes. Someone who knows the work will tell you no at least once.',
        ],
      },
      { h: 'Freelancer, small studio or large agency?' },
      {
        table: {
          head: ['', 'Good for', 'Watch for'],
          rows: [
            ['Freelancer', 'Small, clear jobs and tight budgets', 'Illness, holidays and one set of skills'],
            ['Small studio', 'Projects where you want to talk to the people building it', 'How many projects they run at once'],
            ['Large agency', 'Big teams, many countries, strict procurement', 'Meeting seniors, then getting juniors'],
          ],
        },
      },
      { p: 'We are a small studio, so we are not neutral. If your project needs forty people next month, we are the wrong choice.' },
      { h: 'What should be in the proposal?' },
      { p: 'A list of screens or features, the price split by milestone, dates, what you must provide, what is excluded, who owns what, and the support period after launch. If a sentence can be read in two ways, ask for it to be rewritten before you sign.' },
    ],
    sources: [],
    services: ['custom-software-development', 'website-development', 'mobile-app-development'],
    next: { title: 'Try the ten questions on us.', text: 'Book a free 30-minute call with a founder and ask all of them.', ask: 'I have some questions before choosing a software company.' },
  },
];

export const guideBySlug = (slug) => GUIDES.find((g) => g.slug === slug);
