// Case studies (the Projects section on the home page) and client
// testimonials. Keep every line true: no invented numbers or clients.
// Agaram and Yaazhmugai are named, and shown with real screens. Order
// automation is the back office of Yaazhmugai's shop, and Voizon is our own
// product; both are drawn with sample data. (Agaram's help chat is rule-based,
// so it is not presented as AI.) The other
// clients are named by type only, to keep their details confidential.
// `site` puts a link on the panel; leave it out until a site is public, and
// use `status` to say where it stands.

export const CASE_STUDIES = [
  {
    slug: 'yaazhmugai',
    name: 'Yaazhmugai',
    line: 'An online store that counts stock for every colour, size and length.',
    client: 'Women’s clothing, delivered across India',
    stack: ['React', 'Node.js', 'Postgres', 'Razorpay'],
    art: 'shop',
    site: { href: 'https://www.yaazhmugai.com/', label: 'Visit the store' },
  },
  {
    // Not on the school's own domain yet. When it is, replace `status` with:
    // site: { href: 'https://www.agarampublicschool.in/', label: 'Visit the website' },
    slug: 'agaram-public-school',
    name: 'Agaram Public School',
    line: 'A school website with a 3D campus map, and news that staff post themselves.',
    client: 'A CBSE day and residential school, Dharapuram',
    stack: ['React', 'Three.js', 'Node.js', 'Postgres'],
    art: 'school',
    status: 'New website, launching soon',
  },
  {
    // Only the practice interviews are shown here, not the live-interview mode.
    slug: 'voizon',
    name: 'Voizon',
    line: 'An AI interviewer that asks out loud, listens and scores your answers.',
    client: 'Interview practice for job seekers',
    stack: ['React', 'Node.js', 'Firebase', 'Gemini'],
    art: 'voice',
  },
  {
    slug: 'order-automation',
    name: 'Order automation',
    line: 'A back office that finds payments and sends refunds by itself.',
    client: 'Behind every Yaazhmugai order',
    stack: ['Node.js', 'Postgres', 'Razorpay'],
    art: 'orders',
  },
  {
    slug: 'docvault',
    name: 'DocVault',
    line: 'A locked-down home for engineering drawings and confidential PDFs.',
    client: 'Hardware manufacturer',
    stack: ['PHP', 'Python', 'MySQL'],
    art: 'vault',
  },
  {
    slug: 'hospital-appointments',
    name: 'Hospital booking',
    line: 'Multilingual appointment booking for a busy hospital.',
    client: 'Multi-speciality hospital',
    stack: ['Python', 'PHP', 'MySQL'],
    art: 'booking',
  },
  {
    slug: 'taskflow',
    name: 'TaskFlow',
    line: 'Real-time task tracking for a whole college.',
    client: 'College',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    art: 'board',
  },
];

// FICTIONAL testimonials: this site is a college project and is not live.
// The people below are invented. Before any public launch, replace them
// with real, approved client quotes (or empty the list to hide the section).
export const TESTIMONIALS = [
  {
    quote:
      'Our drawings used to travel by email, and nobody knew who had the latest revision. Now the right people see the right files, and every download is on record.',
    name: 'Senthil Murugan',
    role: 'Operations Head',
    client: 'Hardware manufacturer',
    project: 'DocVault',
    tone: 'cobalt',
  },
  {
    quote:
      'Patients book in their own language without calling the front desk. The morning queue is shorter, and our staff finally have time for the patient in front of them.',
    name: 'Dr. Kavitha Ramasamy',
    role: 'Medical Director',
    client: 'Multi-speciality hospital',
    project: 'Hospital booking',
    tone: 'sun',
  },
  {
    quote:
      'TaskFlow replaced a dozen WhatsApp groups. Faculty see what is pending at a glance, and nothing slips through any more.',
    name: 'Prof. Arul Selvam',
    role: 'Head of Department',
    client: 'College',
    project: 'TaskFlow',
    tone: 'paper',
  },
  {
    quote:
      'B and P listened more than they talked. A fixed quote, a working build at every milestone, and no surprises at the end. That is rare.',
    name: 'Anjali Menon',
    role: 'Founder',
    client: 'Café chain, Kochi',
    tone: 'sky',
  },
];
