// One page per service: /services/<slug>. Edit text here.
//
// Rules that keep these pages useful (and out of trouble with Google):
// - Every page says something the others do not. Never copy a page and swap
//   the keyword: Google calls that scaled content abuse.
// - The first sentence answers the search. Details come after.
// - Only true claims: no invented clients, numbers, prices or awards.
//   `proof` points at a project in work-content.js.
// - Outside facts carry a source. Check them once a year.
//
// The title and description of each page are in seo.json.
// `art` is [drawing, background] from home/Drawing.jsx.

export const SERVICE_PAGES = [
  /* ------------------------------ Websites ------------------------------ */
  {
    slug: 'website-development',
    name: 'Website development',
    short: 'Websites',
    h1: 'Website development',
    lede: 'We design and build business websites that load fast, read well on a phone and bring in calls, bookings and orders. Most take two to four weeks, at a price fixed in writing before we start.',
    art: ['site', 'clay'],
    time: '2 to 4 weeks',
    fit: 'You need a first site, or the one you have is slow, dated or hard to edit.',
    tools: 'Next.js, WordPress, Shopify, Webflow',
    kindsTitle: 'The websites we build.',
    kinds: [
      { title: 'Business websites', text: 'Who you are, what you do, what it costs and how to reach you, on five to fifteen pages.' },
      { title: 'Landing pages', text: 'One page with one job, usually behind an advert or a launch.' },
      { title: 'Websites with a job to do', text: 'Admissions, table bookings, quote requests or a catalogue your staff keep up to date.' },
      { title: 'Redesigns', text: 'A new site that keeps your old addresses working, so you do not lose the visitors you already get.' },
    ],
    sections: [
      {
        title: 'What makes a website bring in customers?',
        text: [
          'It answers three questions before anyone scrolls: what is this, is it for me, and what do I do next. Then it stays out of the way.',
          'So we start with the words and the order of the pages, not the colours. You approve a clickable version of every page before we write any code.',
        ],
      },
      {
        title: 'How do we set a site up for Google?',
        text: [
          'Every page arrives as finished HTML, so search engines and AI assistants can read it without running any code. Each one gets its own title, description, heading and share picture, and we add a sitemap and connect Google Search Console in your name.',
          'That makes a site easy to find and easy to understand. It does not buy a position. Rankings also depend on your competitors, your reviews and what you publish after launch, and we will tell you that on the first call.',
        ],
      },
      {
        title: 'Can my team edit it?',
        text: [
          'Yes. Text, pictures, prices and news can be changed from a simple editor, and we train your team at handover. For Agaram Public School, staff post the news themselves.',
        ],
      },
    ],
    get: [
      'Page plan and help with the words',
      'Custom design for phone and desktop',
      'An editor your team can use',
      'Speed and search basics on every page',
      'Forms, WhatsApp and analytics connected',
      'Domain and hosting in your name',
    ],
    proof: { project: 'agaram-public-school', text: 'A school website with a campus map you can move around in, and a news page that staff run on their own.' },
    faq: [
      { q: 'How much does a website cost?', a: 'It depends on the number of pages, whether you sell online and how much of the content is ready. We give you a fixed price in writing after a free 30-minute call. Our guide to website costs in India lists what others charge, with sources.' },
      { q: 'How long does it take to build a website?', a: 'Two to four weeks for most business websites. The usual cause of delay is waiting for text and photos, so we ask for those in the first week.' },
      { q: 'Should I choose WordPress or a custom website?', a: 'WordPress suits sites with a lot of articles and a team that already knows it. A custom build suits sites that need to be very fast or do something unusual. We recommend one after hearing what you need, and we work with both.' },
      { q: 'Do I own the website?', a: 'Yes. The code, design, domain and hosting account are in your name. You can move to another developer whenever you like.' },
    ],
    guides: ['website-cost-in-india', 'choose-a-software-company'],
    related: ['ecommerce-development', 'ui-ux-design', 'web-app-development'],
    ask: 'I need a website for my business.',
  },

  /* ---------------------------- Online stores ---------------------------- */
  {
    slug: 'ecommerce-development',
    name: 'Ecommerce website development',
    short: 'Online stores',
    h1: 'Ecommerce website development',
    lede: 'We build online stores that count stock correctly, take payment by UPI, card or cash on delivery, and do not need a person watching every order.',
    art: ['shirt', 'sand'],
    time: '2 to 4 weeks for a standard store, longer with a custom back office',
    fit: 'You sell on WhatsApp or Instagram and the messages have outgrown you, or your current store fights you.',
    tools: 'Shopify, React, Node.js, PostgreSQL, Razorpay, Stripe',
    kindsTitle: 'Two ways to build a store.',
    kinds: [
      { title: 'On Shopify', text: 'Quicker to launch and easy to run. You pay a monthly fee, and you work the way Shopify works. Right for most first stores.' },
      { title: 'Built for you', text: 'More to build, no monthly platform fee, and it follows your rules. Right when stock, sizing or pricing is unusual.' },
    ],
    sections: [
      {
        title: 'Why does stock go wrong in online stores?',
        text: [
          'Because "in stock" is usually one number, and the shop has forty. A kurti in six sizes and five colours is thirty different things on a shelf.',
          'For Yaazhmugai we count every combination of colour, size and length on its own. Shoppers can pick a size and a budget, and the store shows only what is really there in both.',
        ],
      },
      {
        title: 'What happens after someone pays?',
        text: [
          'This is where small stores lose their evenings. A payment goes through but the order does not appear. A customer cancels and someone has to remember the refund.',
          'We build that part too. In the Yaazhmugai back office, payments that went missing are found and refunds are sent without anyone chasing them.',
        ],
      },
      {
        title: 'Which payment methods can you add?',
        text: [
          'UPI, cards, net banking and wallets through Razorpay, cards worldwide through Stripe, and cash on delivery. The accounts are yours, so the money goes straight to your bank.',
        ],
      },
    ],
    get: [
      'Product pages, search and filters',
      'Stock counted by size and colour',
      'UPI, cards and cash on delivery',
      'Order tracking, returns and refunds',
      'A back office for your staff',
      'Offers, coupons and wishlists',
    ],
    proof: { project: 'yaazhmugai', text: 'A live clothing store that ships across India: sizes XS to 2XL, dress lengths from 44 to 57 inches, and stock counted for each one.' },
    faq: [
      { q: 'Is Shopify or a custom store better?', a: 'Start with Shopify if your products are simple and you want to sell this month. Go custom if you have many size or colour combinations, special pricing, or a shop counter that must share the same stock. We build both and will tell you if you do not need the bigger one.' },
      { q: 'Can the website and my shop share one stock count?', a: 'Yes. The counter, the website and the app can all read from the same stock, so the last piece is never sold twice.' },
      { q: 'Can customers order on WhatsApp too?', a: 'Yes. We can add a WhatsApp button that opens with the product already named, or connect the WhatsApp Business Platform so orders and updates are sent automatically.' },
      { q: 'Can you move my products from another platform?', a: 'Yes. Products, prices, photos and customers can usually be exported and brought across, and old links are redirected so search traffic is kept.' },
    ],
    guides: ['website-cost-in-india', 'custom-vs-ready-made-software'],
    related: ['website-development', 'business-automation', 'ai-chatbot-development'],
    ask: 'I need an online store.',
  },

  /* ------------------------------- Web apps ------------------------------- */
  {
    slug: 'web-app-development',
    name: 'Web app development',
    short: 'Web apps and SaaS',
    h1: 'Web app development',
    lede: 'We build web apps: software with accounts, data and payments that runs in a browser. Customer portals, dashboards, booking systems and subscription products, usually in six to twelve weeks.',
    art: ['bars', 'teal'],
    time: '6 to 12 weeks',
    fit: 'You are launching a software product, or a process has outgrown its spreadsheet.',
    tools: 'React, Next.js, Node.js, PostgreSQL, Stripe, Razorpay',
    kindsTitle: 'Web apps we build.',
    kinds: [
      { title: 'SaaS products', text: 'Accounts, teams, plans and billing, so you can sell software by subscription.' },
      { title: 'Customer portals', text: 'Orders, invoices and documents your customers can see without calling you.' },
      { title: 'Booking systems', text: 'Calendars, reminders and deposits, with no double bookings.' },
      { title: 'Dashboards', text: 'Live numbers from the systems you already use, on one screen.' },
    ],
    sections: [
      {
        title: 'What is the difference between a website and a web app?',
        text: [
          'A website is mostly read. A web app is used: people sign in, change things and come back tomorrow to find them as they left them.',
          'The difference matters for cost. A web app needs a database, permissions, backups and someone thinking about what happens when two people edit the same record.',
        ],
      },
      {
        title: 'Web app or mobile app: which first?',
        text: [
          'Usually the web app. It works on every phone and computer from one link, there is no store review, and a fix reaches everyone the moment it is released.',
          'Build a mobile app first if people will open it several times a day, need it without a signal, or rely on the camera, location or notifications.',
        ],
      },
      {
        title: 'What do you decide in the first week?',
        text: [
          'Who can see what. Roles and permissions are cheap to plan and painful to add later, so we draw them before the first screen. In DocVault, a system we built for a hardware manufacturer, access to every drawing is set team by team.',
        ],
      },
    ],
    get: [
      'User journeys and a data plan',
      'Clickable prototype before any code',
      'Sign-in, roles and permissions',
      'Payments and subscriptions',
      'Admin panel and reports',
      'Hosting, backups and error alerts',
    ],
    proof: { project: 'taskflow', text: 'A task board for a whole college that updates for everyone at the same moment.' },
    faq: [
      { q: 'How long does it take to build a web app?', a: 'Six to twelve weeks for most first versions. You get a working build to try at every milestone, so you are using it long before launch day.' },
      { q: 'Can you build an MVP first?', a: 'Yes, and we usually suggest it. We build the smallest version that real people can use, on foundations that can grow, and leave the rest until you have seen how it is used.' },
      { q: 'Will it cope if we grow?', a: 'We plan for the traffic you expect plus room to grow, and tell you in the proposal what would need to change at ten times that size. We do not charge you for scale you do not need yet.' },
      { q: 'Can a web app work on phones?', a: 'Yes. Every web app we build is designed for phones as well as computers, and people can add it to their home screen.' },
    ],
    guides: ['choose-a-software-company', 'custom-vs-ready-made-software'],
    related: ['mobile-app-development', 'custom-software-development', 'ui-ux-design'],
    ask: 'I need a web app.',
  },

  /* ------------------------------ Mobile apps ------------------------------ */
  {
    slug: 'mobile-app-development',
    name: 'Mobile app development',
    short: 'Mobile apps',
    h1: 'Mobile app development',
    lede: 'We build mobile apps for Android and iPhone, usually from one shared codebase, and take them through Play Store and App Store review. A first version takes eight to fourteen weeks.',
    art: ['phone', 'sage'],
    time: '8 to 14 weeks',
    fit: 'Customers or staff need it several times a week, on the move, or without a signal.',
    tools: 'Flutter, React Native, Kotlin, Swift, Firebase',
    kindsTitle: 'Apps we build.',
    kinds: [
      { title: 'Customer apps', text: 'Ordering, booking, loyalty and accounts, with notifications people choose to keep on.' },
      { title: 'Staff apps', text: 'Deliveries, visits, attendance and stock, for people who are never at a desk.' },
      { title: 'Apps for a new business', text: 'A first version that proves people want it, before you spend on the rest.' },
      { title: 'An app beside your web app', text: 'The same accounts and data, on the phone.' },
    ],
    sections: [
      {
        title: 'Is one app for Android and iPhone good enough?',
        text: [
          'For most businesses, yes. With Flutter or React Native we write the app once and publish it to both stores. You pay for one build, and each new feature is written once.',
          'Two separate apps make sense when the app leans hard on the phone itself: heavy camera work, Bluetooth devices, widgets, or a watch.',
        ],
        table: {
          head: ['', 'One shared app', 'Two native apps'],
          rows: [
            ['Built with', 'Flutter or React Native', 'Kotlin and Swift'],
            ['Cost', 'One build to pay for', 'Close to two builds'],
            ['Updates', 'Both stores together', 'Each app on its own'],
            ['Best for', 'Ordering, booking, staff and content apps', 'Camera, Bluetooth, widgets, watches'],
          ],
        },
      },
      {
        title: 'What does an app need besides the app?',
        text: [
          'A server to hold the data, an admin panel for your team, and someone to update it when Google and Apple change their rules, which they do every year. We quote for all of it at the start so the app is not a surprise bill twelve months later.',
        ],
      },
      {
        title: 'When should you not build an app?',
        text: [
          'If people will open it once or twice a year, build a good website instead. Nobody installs an app to read your opening hours. If that is your case, we will say so on the first call.',
        ],
      },
    ],
    get: [
      'App flows and every screen designed',
      'Android and iPhone versions',
      'Notifications, maps, camera and payments',
      'Works offline where it matters',
      'Store listings and submission',
      'Crash reports and usage numbers',
    ],
    proof: { project: 'hospital-appointments', text: 'Multilingual appointment booking for a busy hospital, from the patient’s own phone.' },
    faq: [
      { q: 'How much does it cost to make an app?', a: 'It depends on the number of screens, whether people pay in the app and what it must connect to. After a free call we send one fixed price in writing. Store fees are separate: Google charges 25 US dollars once and Apple charges 99 US dollars a year.' },
      { q: 'How long does it take to develop a mobile app?', a: 'Eight to fourteen weeks for a first version, including design, testing and store review.' },
      { q: 'Who owns the app and the store accounts?', a: 'You do. The Play Store and App Store accounts are opened in your name, and the code is yours once it is paid for.' },
      { q: 'Can you take over an app someone else built?', a: 'Yes. We begin with a written health check of the code, the store accounts and the server, then tell you what is worth keeping.' },
    ],
    guides: ['android-or-iphone-app-first', 'choose-a-software-company'],
    related: ['android-app-development', 'ios-app-development', 'web-app-development'],
    ask: 'I need a mobile app.',
  },

  /* ------------------------------ Android apps ------------------------------ */
  {
    slug: 'android-app-development',
    name: 'Android app development',
    short: 'Android apps',
    h1: 'Android app development',
    lede: 'We design, build and publish Android apps for businesses, tested on the inexpensive phones your customers really carry and taken all the way through Google Play review.',
    art: ['phone', 'gold'],
    time: '8 to 14 weeks, including testing on Google Play',
    fit: 'Most of your customers or field staff use Android, as almost everyone in India does.',
    tools: 'Kotlin, Flutter, Firebase, Google Play Console',
    kindsTitle: 'What Android does well.',
    kinds: [
      { title: 'Reach', text: 'Android runs on 94.75% of phones in India and 72% worldwide (StatCounter, November 2026).' },
      { title: 'Staff phones', text: 'Drivers, technicians and shop floors can use affordable phones, locked to your app if you want.' },
      { title: 'Private apps', text: 'An app for your own team can be shared privately, without a public listing.' },
      { title: 'Hardware', text: 'Barcode scanners, receipt printers and card machines usually support Android first.' },
    ],
    sections: [
      {
        title: 'What does Google Play ask for?',
        text: [
          'New apps and updates must target Android 16. And if your developer account is a personal one created after 13 November 2023, Google wants a closed test first: at least 12 people using the app for 14 days in a row before you can apply to publish.',
          'That rule catches many first-time owners a week before launch. We plan for it at the start, or help you open an organisation account, which that rule does not cover.',
        ],
        sources: [
          { label: 'Google Play: testing for new personal accounts', href: 'https://support.google.com/googleplay/android-developer/answer/14151465?hl=en' },
          { label: 'Android Developers: target API level', href: 'https://developer.android.com/google/play/requirements/target-sdk' },
          { label: 'StatCounter: India', href: 'https://gs.statcounter.com/os-market-share/mobile/india' },
        ],
      },
      {
        title: 'Why test on cheap phones?',
        text: [
          'An app that feels quick on a new flagship can crawl on a three-year-old phone with little memory, and that phone is the one your customer owns. We test on slow phones and weak networks, keep the download small, and make sure a lost signal does not lose an order.',
        ],
      },
      {
        title: 'Kotlin or Flutter?',
        text: [
          'Kotlin if the app is Android only and talks to hardware such as scanners, printers or Bluetooth devices. Flutter if an iPhone version is likely within a year, because most of the work can be used again.',
        ],
      },
    ],
    get: [
      'Screens designed for small and large phones',
      'Kotlin or Flutter build',
      'Notifications, maps and UPI payments',
      'Tests on low-cost phones and slow networks',
      'Play Store listing, testing and review',
      'Updates for each new Android version',
    ],
    proof: { project: 'hospital-appointments', text: 'Appointment booking for a busy hospital, in more than one language and on any phone.' },
    faq: [
      { q: 'How much does it cost to publish an app on Google Play?', a: 'Google charges a one-time registration fee of 25 US dollars for a developer account. Google also keeps a share of digital sales made inside the app. Physical goods and services, such as food or clinic bookings, are paid through your own payment provider.' },
      { q: 'How long does Google Play review take?', a: 'Plan for up to a week. New personal accounts also need the 14-day closed test first, so allow three to four weeks from finished app to public launch.' },
      { q: 'Can you make an Android app only for our staff?', a: 'Yes. It can be shared privately with your team instead of being listed for the public, and limited to the phones you choose.' },
      { q: 'Can the Android app be turned into an iPhone app later?', a: 'If it is built with Flutter, yes, with most of the code used again. If it is built in Kotlin, the iPhone version is a separate build. Tell us early and we will choose the right one.' },
    ],
    guides: ['android-or-iphone-app-first'],
    related: ['mobile-app-development', 'ios-app-development', 'erp-software-development'],
    ask: 'I need an Android app.',
  },

  /* -------------------------------- iOS apps -------------------------------- */
  {
    slug: 'ios-app-development',
    name: 'iOS app development',
    short: 'iPhone apps',
    h1: 'iOS app development',
    lede: 'We build iPhone and iPad apps that feel at home on iOS and pass App Store review, in Swift for iPhone-only apps or Flutter when you need Android as well.',
    art: ['month', 'blush'],
    time: '8 to 14 weeks, including App Store review',
    fit: 'Your customers are in the US or other iPhone-heavy markets, or your team runs on iPads.',
    tools: 'Swift, SwiftUI, Flutter, TestFlight, App Store Connect',
    kindsTitle: 'What people expect on an iPhone.',
    kinds: [
      { title: 'It behaves like iOS', text: 'Swipe to go back, text that follows the size they set, and dark mode that works.' },
      { title: 'Apple Pay and sign-in', text: 'Paying and signing in with a glance instead of a form.' },
      { title: 'Honest permissions', text: 'It asks for the camera or location at the moment it needs it, and says why.' },
      { title: 'iPad layouts', text: 'Real use of the larger screen, not a stretched phone app.' },
    ],
    sections: [
      {
        title: 'Why do apps get rejected by Apple?',
        text: [
          'The common reasons are plain ones: the reviewer could not sign in, something crashed, the privacy answers did not match what the app does, or the app was only a website in a wrapper.',
          'We prepare a demo account and notes for the reviewer, fill in the privacy details from what the code really collects, and test on real iPhones through TestFlight. If Apple still has questions, we answer them and resubmit. That is part of the price.',
        ],
      },
      {
        title: 'What do you need from Apple before launch?',
        text: [
          'A developer account, at 99 US dollars a year. To publish under your company name, Apple also asks for a registered legal entity, a D-U-N-S number, a working website and an email address on your own domain.',
          'Start this in week one. The paperwork can take longer than you expect, and nothing can be published without it. We send you the exact list and sit with you while you apply.',
        ],
        sources: [
          { label: 'Apple Developer Program: enrolment', href: 'https://developer.apple.com/programs/enroll/' },
          { label: 'Apple: upcoming requirements', href: 'https://developer.apple.com/news/upcoming-requirements/' },
        ],
      },
      {
        title: 'Do you need an iPhone app at all?',
        text: [
          'In the United States, 57% of phones are iPhones, so yes, and probably first. In India it is about 5%, though often a share of customers who spend more. Look at who visits your website today: your analytics already show the split.',
        ],
        sources: [
          { label: 'StatCounter: United States', href: 'https://gs.statcounter.com/os-market-share/mobile/united-states-of-america' },
          { label: 'StatCounter: India', href: 'https://gs.statcounter.com/os-market-share/mobile/india' },
        ],
      },
    ],
    get: [
      'Screens that follow Apple’s design rules',
      'Swift or Flutter build',
      'TestFlight versions to try from early on',
      'Apple Pay, notifications and sign-in',
      'Privacy details and store listing',
      'Replies to App Review until it is approved',
    ],
    proof: { project: 'voizon', text: 'Our own product, on the web: an interviewer that speaks, listens and scores answers. Live audio like that has to feel instant.' },
    faq: [
      { q: 'How much does it cost to put an app on the App Store?', a: 'Apple’s developer membership is 99 US dollars a year, or the local price in your country. Apple also keeps a share of digital sales. The cost of building the app is separate, and we quote that as one fixed price.' },
      { q: 'How long does App Store review take?', a: 'Often a day or two, but allow a week for the first version in case Apple asks a question.' },
      { q: 'Do I need a Mac or an iPhone to work with you?', a: 'You need an iPhone or iPad to try the test versions. You do not need a Mac; building and uploading is our job.' },
      { q: 'Can you build for iPhone and Android together?', a: 'Yes. With Flutter one codebase covers both, which is what we suggest for most businesses.' },
    ],
    guides: ['android-or-iphone-app-first'],
    related: ['mobile-app-development', 'android-app-development', 'ui-ux-design'],
    ask: 'I need an iPhone app.',
  },

  /* ----------------------------- Custom software ----------------------------- */
  {
    slug: 'custom-software-development',
    name: 'Custom software development',
    short: 'Custom software',
    h1: 'Custom software development',
    lede: 'We build software around the way your team already works, when ready-made tools almost fit and the gap costs you hours every week. You get a fixed quote and you own the code.',
    art: ['job', 'sand'],
    time: '6 to 16 weeks',
    fit: 'Your process is what makes you good, and no product on the market follows it.',
    tools: 'Python, Django, Node.js, React, PostgreSQL',
    kindsTitle: 'Signs it is time.',
    kinds: [
      { title: 'One person holds it together', text: 'When they are on leave, nobody knows which file is right.' },
      { title: 'You type things twice', text: 'The same order goes into three systems that never speak.' },
      { title: 'You pay for features you skip', text: 'And the one thing you need is "on the roadmap".' },
      { title: 'You cannot answer simple questions', text: 'What is pending? What did we make on that job? It takes a day to find out.' },
    ],
    sections: [
      {
        title: 'How do you build the right thing?',
        text: [
          'We sit with the people who will use it, on site or over video, and watch a normal day. The useful detail is never in the first email. It is in the notebook beside the keyboard.',
          'Then we build the part that hurts most, put it in front of those same people, and go on from there. You try a working build at every milestone, before you pay for it.',
        ],
      },
      {
        title: 'When is custom software the wrong choice?',
        text: [
          'If a ready-made product does 90% of the job, buy it and change the other 10% of your habits. Accounting, email and payroll are solved problems, and we would rather connect to Tally, Zoho or Google Workspace than rebuild them.',
        ],
      },
      {
        title: 'What happens to our old data?',
        text: [
          'It comes with you. We import your spreadsheets, clean up duplicates with your team, and run the old way and the new way side by side until you trust the numbers.',
        ],
      },
    ],
    get: [
      'A map of how work moves today',
      'Screens for each role, not one for all',
      'Your spreadsheets imported and cleaned',
      'Connections to tools you keep',
      'Reports and exports',
      'Staff training and plain-language guides',
    ],
    proof: { project: 'docvault', text: 'A locked-down home for a manufacturer’s engineering drawings, with access set team by team and an audit trail.' },
    faq: [
      { q: 'How much does custom software cost?', a: 'It depends on how many roles, screens and connections it needs. We quote a fixed price for a clear scope, split into milestones, and you pay for each milestone after you have seen it working. If the budget is tight, we start with the one module that saves the most time.' },
      { q: 'How long does custom software take?', a: 'Six to sixteen weeks for a first version, depending on size. Your proposal has a week-by-week timeline.' },
      { q: 'Who owns the software?', a: 'You do. The code, the database and the cloud accounts are in your name, and there is no per-user licence to pay us.' },
      { q: 'What if you are not around in five years?', a: 'You would still have the code, the accounts and a handover document, and we build with common tools that other developers already know.' },
    ],
    guides: ['custom-vs-ready-made-software', 'choose-a-software-company'],
    related: ['erp-software-development', 'crm-development', 'business-automation'],
    ask: 'I need custom software.',
  },

  /* ----------------------------------- ERP ----------------------------------- */
  {
    slug: 'erp-software-development',
    name: 'ERP software development',
    short: 'ERP software',
    h1: 'ERP software development',
    lede: 'We build ERP software for small and mid-sized businesses: orders, stock, purchasing, production and accounts in one system, starting with the module that hurts most.',
    art: ['boxes', 'gold'],
    time: '6 to 16 weeks for the first modules',
    fit: 'Every branch or department keeps its own spreadsheet, and month end is an argument.',
    tools: 'Python, Django, Node.js, PostgreSQL, React',
    kindsTitle: 'Modules, one at a time.',
    kinds: [
      { title: 'Stock and warehouse', text: 'Barcode scanning, transfers between branches and an alert before you run out.' },
      { title: 'Orders and billing', text: 'From quote to invoice without typing it again, with GST where you need it.' },
      { title: 'Purchasing', text: 'Requests, approvals and supplier prices, with a record of who agreed to what.' },
      { title: 'Production', text: 'What is on the floor, what is waiting and what it cost.' },
      { title: 'People', text: 'Attendance, leave and payslips.' },
      { title: 'School and college ERP', text: 'Admissions, fees, attendance and messages to parents.' },
    ],
    sections: [
      {
        title: 'Why do ERP projects fail?',
        text: [
          'Because everything goes live on one Monday. The whole company learns a new system in the same week, the stock count is wrong, and by Friday the spreadsheets are back.',
          'We go one module at a time. Stock first, for example, in one branch. When that team trusts the number on the screen, the next module starts from solid ground.',
        ],
      },
      {
        title: 'Custom ERP, or Tally, Zoho or Odoo?',
        text: [
          'Ready-made ERP is quicker to start and cheaper at first. Custom ERP costs more to build and fits exactly, with no fee for each user. The best answer is often in between: keep Tally for the accounts, and build the part your trade does differently.',
        ],
        table: {
          head: ['', 'Ready-made ERP', 'Custom ERP'],
          rows: [
            ['Time to start', 'Days to weeks', 'About 6 weeks for a first module'],
            ['How you pay', 'Per user, every month', 'Once, then upkeep'],
            ['Fit', 'You adapt to it', 'It adapts to you'],
            ['Right for', 'Standard trading and accounts', 'Unusual production, pricing or branches'],
          ],
        },
      },
      {
        title: 'What about our accountant?',
        text: [
          'Bring them to the first call. Your accountant needs clean exports, locked periods and a trail of changes, and it is far easier to design for that than to add it in March.',
        ],
      },
    ],
    get: [
      'Time with your team, on site or over video',
      'A plan of modules in the right order',
      'A view for each role and branch',
      'Imports from Excel and Tally',
      'Approvals and a full change history',
      'Training on site or over video',
    ],
    proof: { project: 'order-automation', text: 'The back office behind a clothing store. It finds missing payments and sends refunds by itself, and stock is counted for every colour, size and length.' },
    faq: [
      { q: 'What is ERP software?', a: 'ERP stands for enterprise resource planning. It is one system that holds orders, stock, purchasing, production, people and accounts, so every department works from the same numbers.' },
      { q: 'How much does custom ERP software cost in India?', a: 'One published estimate for a business of 10 to 50 users is ₹5 lakh to ₹20 lakh, depending on modules. We quote a fixed price for the first module, so you can start small and see it work before you commit to more.', sources: [{ label: 'PerfectionGeeks: ERP development cost in India', href: 'https://www.perfectiongeeks.com/blogs/erp-software-development-cost-in-india' }] },
      { q: 'Does a small business need an ERP?', a: 'If one shared spreadsheet still works, no. You need one when two people regularly disagree about the stock or what a customer owes.' },
      { q: 'Can it work on phones and tablets?', a: 'Yes. Warehouse and shop floor screens are designed for phones and tablets, with large buttons and barcode scanning.' },
      { q: 'Can it handle several branches?', a: 'Yes. Each branch sees its own work, head office sees everything, and transfers between branches are tracked from door to door.' },
    ],
    guides: ['custom-vs-ready-made-software'],
    related: ['crm-development', 'custom-software-development', 'business-automation'],
    ask: 'I need an ERP.',
  },

  /* ----------------------------------- CRM ----------------------------------- */
  {
    slug: 'crm-development',
    name: 'CRM development',
    short: 'CRM software',
    h1: 'CRM development',
    lede: 'We build CRMs that capture every enquiry from your website, WhatsApp and phone, remind someone to follow up, and send the quote from the same screen.',
    art: ['people', 'bone'],
    time: '6 to 16 weeks',
    fit: 'Leads live in chats and memory, and you only hear about the lost ones by accident.',
    tools: 'React, Node.js, PostgreSQL, WhatsApp Business Platform',
    kindsTitle: 'What a good CRM does.',
    kinds: [
      { title: 'Catches the lead', text: 'Website forms, WhatsApp, missed calls and adverts all land in one list.' },
      { title: 'Gives it an owner', text: 'Every enquiry has a name beside it within minutes.' },
      { title: 'Remembers for you', text: 'Follow-ups appear on the day they are due, with the last conversation above.' },
      { title: 'Shows the truth', text: 'What is open, what it is worth, and why the last ten were lost.' },
    ],
    sections: [
      {
        title: 'Why does the sales team stop using a CRM?',
        text: [
          'Because it asks for thirty fields and gives nothing back. A salesperson standing outside a customer’s office will not fill in a form with a dropdown called "lead temperature".',
          'We design for that moment: open the phone, tap the customer, say what happened, done. If an update takes longer than the call did, the design is wrong.',
        ],
      },
      {
        title: 'Should you build a CRM or buy one?',
        text: [
          'Buy one if your sale is simple: enquiry, call, quote, close. HubSpot, Zoho and others do it well and you can start today.',
          'Build one if your sale has steps they do not know about, such as site visits, samples, credit checks or a price that depends on this morning’s rate, or if the monthly fee per user has quietly become your largest software bill.',
        ],
      },
      {
        title: 'Can it work with WhatsApp?',
        text: [
          'Yes. Messages can arrive in the CRM beside the customer’s record, and replies can go out from there, so the history stays with the business when a salesperson leaves. This uses the official WhatsApp Business Platform.',
        ],
      },
    ],
    get: [
      'Lead capture from web, WhatsApp and phone',
      'Follow-up reminders and task lists',
      'Quotes and invoices from the same screen',
      'A phone view for people in the field',
      'Reports by person, source and month',
      'Import from Excel or your old CRM',
    ],
    proof: { project: 'taskflow', text: 'Shared work that updates live for a whole college, so nobody has to ask who is doing what.' },
    faq: [
      { q: 'What is a CRM?', a: 'CRM stands for customer relationship management. It is the list of everyone who has asked about your business, what was said to them, and what should happen next.' },
      { q: 'How long does it take to build a custom CRM?', a: 'Six to sixteen weeks. A first version with lead capture, follow-ups and quotes is at the shorter end.' },
      { q: 'Can you customise the CRM we already use?', a: 'Often, yes. We can connect your current CRM to WhatsApp, your website and your billing, which is cheaper than replacing it.' },
      { q: 'Is customer data safe?', a: 'It stays in a cloud account in your name. Each person sees only what their role allows, changes are logged, and backups are tested.' },
    ],
    guides: ['custom-vs-ready-made-software'],
    related: ['erp-software-development', 'ai-chatbot-development', 'business-automation'],
    ask: 'I need a CRM.',
  },

  /* ----------------------------------- AI ----------------------------------- */
  {
    slug: 'ai-development',
    name: 'AI development',
    short: 'AI software',
    h1: 'AI development',
    lede: 'We build AI into real work: assistants that answer from your own documents, tools that read invoices and forms, and voice systems that listen and reply. Each one begins with a small pilot on your data.',
    art: ['chat', 'blush'],
    time: '3 to 8 weeks',
    fit: 'Skilled people on your team spend hours reading, sorting or retyping.',
    tools: 'LLM APIs, retrieval (RAG), OCR, Python, n8n',
    kindsTitle: 'What AI is good at today.',
    kinds: [
      { title: 'Answering from your documents', text: 'Policies, manuals and price lists, with a link to the page the answer came from.' },
      { title: 'Reading paperwork', text: 'Invoices, forms and IDs turned into rows in your system, with doubtful ones set aside for a person.' },
      { title: 'Listening and speaking', text: 'Voice tools that hold a conversation, as in our own product, Voizon.' },
      { title: 'Sorting and drafting', text: 'Emails labelled, tickets routed and first replies written for someone to approve.' },
    ],
    sections: [
      {
        title: 'How do you know it will work before paying for all of it?',
        text: [
          'We take fifty to a hundred real examples from your business, the messy ones included, and run them through a small pilot. You see how many it got right, which it got wrong, and what each one cost.',
          'If the numbers are not good enough, you stop there, having spent a little. If they are, we build the rest around the results.',
        ],
      },
      {
        title: 'What does AI get wrong?',
        text: [
          'It can be confidently mistaken. So we decide with you where a mistake would matter, such as money, health or a legal promise, and put a person at that point. Everywhere else we make the source easy to check.',
          'It is also the wrong tool for anything with a fixed rule. If an order over a certain amount needs approval, an ordinary line of code does that perfectly, for nothing.',
        ],
      },
      {
        title: 'Is our data used to train someone’s model?',
        text: [
          'We use business services whose terms say they do not train on your data, and can keep the processing inside your own cloud account if you need that. Your proposal names each provider, so you can check.',
        ],
      },
    ],
    get: [
      'A shortlist of where AI pays off',
      'Pilot on your real examples',
      'Accuracy and cost, measured',
      'The assistant or tool itself',
      'A review step where mistakes matter',
      'Monthly usage and cost report',
    ],
    proof: { project: 'voizon', text: 'Our own AI product. It asks interview questions out loud, listens to the reply and scores it, so job seekers can practise as often as they like.' },
    faq: [
      { q: 'How much does it cost to build an AI tool?', a: 'The build is a fixed price, like any project. Running it is usually charged by usage by the AI provider, billed to your own account. We measure that cost during the pilot, so you know the monthly figure before you roll it out.' },
      { q: 'Do we need a lot of data?', a: 'Usually not. Most business tools use an existing model and your own documents. Fifty to a hundred good examples are enough for a pilot.' },
      { q: 'Which AI models do you use?', a: 'Whichever does your task best for the price. We test more than one on your examples, and build so that the model can be changed later without starting again.' },
      { q: 'Can AI work inside the software we already have?', a: 'Yes, if that software has an API or can export files. The assistant can also live in WhatsApp, Slack, your website or an internal page.' },
    ],
    guides: ['chatbot-or-ai-assistant'],
    related: ['ai-chatbot-development', 'business-automation', 'custom-software-development'],
    ask: 'I want to use AI in my business.',
  },

  /* -------------------------------- Chatbots -------------------------------- */
  {
    slug: 'ai-chatbot-development',
    name: 'AI chatbot development',
    short: 'AI chatbots',
    h1: 'AI chatbot development',
    lede: 'We build chatbots for websites and WhatsApp that answer from your own information, take bookings and orders, and hand the chat to a person when they are not sure.',
    art: ['chat', 'sage'],
    time: '3 to 8 weeks',
    fit: 'The same questions arrive all day, and the ones at 11 PM go unanswered.',
    tools: 'LLM APIs, WhatsApp Business Platform, retrieval (RAG), Node.js',
    kindsTitle: 'Where a chatbot helps.',
    kinds: [
      { title: 'Shops', text: 'Is it in stock, what size, how much, where is my order.' },
      { title: 'Clinics', text: 'Appointments, timings and directions. Never medical advice.' },
      { title: 'Schools', text: 'Admissions, fees, holidays and bus routes, when the office is closed.' },
      { title: 'Your own team', text: 'Leave policy, price lists and how-to answers, without asking HR again.' },
    ],
    sections: [
      {
        title: 'What makes a chatbot worth talking to?',
        text: [
          'It knows when to stop. A bot that says "I am not sure, let me get someone" keeps a customer. One that invents a refund policy loses two.',
          'So ours answer only from information you have approved, say so when the answer is not there, and pass the whole conversation to your team so nobody has to repeat themselves.',
        ],
      },
      {
        title: 'Do you always need AI for a chatbot?',
        text: [
          'No. If people ask the same twenty questions, a simple menu with written answers is cheaper, faster and only ever says what you wrote. We built exactly that for a school. AI earns its cost when people ask in their own words, in several languages, or about things that change.',
        ],
      },
      {
        title: 'What does WhatsApp charge, and what does it allow?',
        text: [
          'WhatsApp allows bots that do a job for your business, such as support, bookings and orders. It does not allow general-purpose AI assistants.',
          'Meta charges per message sent, by type and country. When a customer writes first, a 24-hour window opens for replies. Since October 2026 the first 1,000 of those replies each month are free for each number, and the rest are charged. We estimate your monthly figure before you commit.',
        ],
        sources: [
          { label: 'Meta: WhatsApp Business Platform pricing', href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing' },
          { label: 'TechCrunch: WhatsApp bars general-purpose chatbots', href: 'https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/' },
        ],
      },
    ],
    get: [
      'A review of your last few hundred chats',
      'Answers written and approved with you',
      'Website chat, WhatsApp or both',
      'Bookings, orders and payment links',
      'Hand-over to a person, with the history',
      'A weekly list of what it could not answer',
    ],
    proof: { project: 'voizon', text: 'Our own AI product asks questions out loud, listens to the answers and scores them.' },
    faq: [
      { q: 'How long does it take to build a chatbot?', a: 'Three to eight weeks. A question-and-answer bot is at the short end. One that takes orders or checks live stock takes longer, because it has to connect to your systems.' },
      { q: 'Can the chatbot speak more than one language?', a: 'Yes. It can reply in the language the customer writes in. We test the important answers in each language with someone who speaks it.' },
      { q: 'Can we use our existing WhatsApp number?', a: 'Often, yes. Moving a number to the WhatsApp Business Platform changes how you use it, so we go through the options with you first.' },
      { q: 'What if the chatbot gives a wrong answer?', a: 'You can read every conversation. Wrong answers are corrected at the source, so the same mistake does not come back, and sensitive topics can go straight to a person.' },
    ],
    guides: ['chatbot-or-ai-assistant'],
    related: ['ai-development', 'business-automation', 'crm-development'],
    ask: 'I need a chatbot.',
  },

  /* ------------------------------- Automation ------------------------------- */
  {
    slug: 'business-automation',
    name: 'Business process automation',
    short: 'Automation',
    h1: 'Business process automation',
    lede: 'We connect the tools you already use so that orders, invoices and updates move on their own. Most take three to eight weeks, and we start with the one that saves the most hours.',
    art: ['line', 'pine'],
    time: '3 to 8 weeks',
    fit: 'Someone good at their job spends the morning copying from one screen to another.',
    tools: 'n8n, Zapier, Python, Node.js, OCR, webhooks',
    kindsTitle: 'Good first automations.',
    kinds: [
      { title: 'Payments and refunds', text: 'Match each payment to its order, spot the missing ones and send refunds.' },
      { title: 'Invoices', text: 'Read them from email, enter them in the accounts and flag what does not add up.' },
      { title: 'Reports', text: 'The Monday report, already in everyone’s inbox on Monday.' },
      { title: 'Customer updates', text: 'Order, booking and payment messages on WhatsApp or email, sent when something changes.' },
      { title: 'New enquiries', text: 'From the form to your CRM to the right person’s phone, in seconds.' },
      { title: 'New staff', text: 'Accounts, documents and checklists set up from one form.' },
    ],
    sections: [
      {
        title: 'What should you automate first?',
        text: [
          'Something dull, frequent and rule-based. Multiply the minutes it takes by how often it happens in a month. Ten minutes, forty times a day, is most of a full-time job.',
          'Leave the rare and the delicate for later. A task you do twice a year is not worth automating, however annoying it is.',
        ],
      },
      {
        title: 'What happens when an automation breaks?',
        text: [
          'It will, one day: a supplier changes their invoice, or a tool changes its login. The danger is not the failure, it is nobody noticing.',
          'So every automation we build keeps a log, retries sensibly, and tells a named person when it is stuck, with a way to finish that one by hand.',
        ],
      },
      {
        title: 'Zapier, n8n or custom code?',
        text: [
          'Zapier is the quickest for a simple link between two popular tools. n8n suits longer workflows and can run on your own server, so costs do not climb with every task. Custom code is for high volume or odd rules. We often use a mix, and write down which does what.',
        ],
      },
    ],
    get: [
      'A list of tasks, ranked by hours saved',
      'The first workflow built and running',
      'Logs, retries and alerts',
      'A manual way to finish when it cannot',
      'Accounts and keys in your name',
      'A one-page guide for your team',
    ],
    proof: { project: 'order-automation', text: 'Behind every Yaazhmugai order, payments that went missing are found and refunds are sent without a person starting them.' },
    faq: [
      { q: 'What is business process automation?', a: 'It is software doing the repeated steps of a task, such as copying an order into the accounts or sending a reminder, so that people deal only with the exceptions.' },
      { q: 'Do we have to change the tools we use?', a: 'Usually not. If a tool has an API, sends email or exports files, we can connect it.' },
      { q: 'Will automation replace our staff?', a: 'It replaces the copying, not the person. The people who know the exceptions are the ones who make an automation reliable.' },
      { q: 'How is automation different from AI?', a: 'Automation follows rules you can write down. AI handles things you cannot, such as reading a photographed invoice. Many good workflows use a small amount of AI inside a lot of plain automation.' },
    ],
    guides: ['chatbot-or-ai-assistant', 'custom-vs-ready-made-software'],
    related: ['ai-development', 'erp-software-development', 'crm-development'],
    ask: 'I want to automate work in my business.',
  },

  /* ---------------------------------- Design ---------------------------------- */
  {
    slug: 'ui-ux-design',
    name: 'UI and UX design',
    short: 'UI and UX design',
    h1: 'UI and UX design',
    lede: 'We design websites, apps and business software, and give you a version you can click through before anyone writes code. Book it with a build, or on its own if you have developers.',
    art: ['curve', 'teal'],
    time: '2 to 6 weeks',
    fit: 'You want to test an idea cheaply, or people keep asking how your product works.',
    tools: 'Figma, FigJam, Maze',
    kindsTitle: 'What you can book.',
    kinds: [
      { title: 'A new product, designed', text: 'From a page of notes to finished screens your developers can build.' },
      { title: 'A prototype for a pitch', text: 'Something investors or your board can tap through, in about two weeks.' },
      { title: 'A usability review', text: 'We watch real people use what you have and list what stops them, worst first.' },
      { title: 'A design system', text: 'Buttons, forms and rules in one place, so new screens match the old ones.' },
    ],
    sections: [
      {
        title: 'What is the difference between UI and UX?',
        text: [
          'UX is whether you can get the job done: the steps, the order and the words. UI is how each screen looks and responds. A beautiful form with fourteen unnecessary fields is good UI and bad UX.',
        ],
      },
      {
        title: 'Why design before code?',
        text: [
          'Changing a drawing takes minutes. Changing finished software takes days. Five people trying a prototype will show you most of the serious problems while they are still cheap to fix.',
        ],
      },
      {
        title: 'What does good business software look like?',
        text: [
          'Calm. The person using it has a queue, a phone ringing and a colleague at the door. So we design for the tenth time they use it, not the first: fewer steps, big targets, clear words, and nothing that moves unless it means something.',
        ],
      },
    ],
    get: [
      'Interviews with people who will use it',
      'Wireframes for every step',
      'Finished screens for phone and desktop',
      'A clickable prototype',
      'A design system in Figma',
      'Files and notes your developers can use',
    ],
    proof: { project: 'yaazhmugai', text: 'Shoppers told by size and budget: two taps, and the store shows only what is in stock for both.' },
    faq: [
      { q: 'Can you design it if another team is building it?', a: 'Yes. You get the Figma files, a component library and notes for developers, and we answer their questions while they build.' },
      { q: 'How long does design take?', a: 'Two to six weeks, depending on the number of screens. A simple prototype can be ready in about two weeks.' },
      { q: 'Do you design accessible products?', a: 'Yes. Readable contrast, keyboard use, screen reader labels and text that can be enlarged are part of the design, not an extra.' },
      { q: 'Do we own the design files?', a: 'Yes. The Figma files are moved to your account at the end.' },
    ],
    guides: ['choose-a-software-company'],
    related: ['website-development', 'mobile-app-development', 'web-app-development'],
    ask: 'I need UI and UX design.',
  },
];

export const serviceBySlug = (slug) => SERVICE_PAGES.find((s) => s.slug === slug);
