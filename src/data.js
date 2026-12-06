/* ─────────────────────────────────────────────────────────────
   All portfolio content lives here. Edit this file to update
   projects, experience, services and skills.
   ───────────────────────────────────────────────────────────── */

export const PROFILE = {
  name: 'Shreyansh Dubey',
  first: 'Shreyansh',
  email: 'dubeyshreyansh2003@gmail.com', // ← change to your real email
  github: 'https://github.com/Shreyansh1005',
  linkedin: 'https://www.linkedin.com/in/shreyansh-dubey-4647222a7/',
  roles: ['Zoho Creator Developer', 'Full-Stack Developer', 'React Native Developer', '3D Web Engineer'],
};

export const SERVICES = [
  {
    title: 'Zoho Creator Developer',
    text: 'Business apps with Deluge automation, blueprints, approvals and custom JS widgets.',
    icon: 'grid',
    tone: 'red',
  },
  {
    title: 'Full-Stack Web Developer',
    text: 'React front ends on Node/Express APIs and MongoDB, deployed on Vercel and Render.',
    icon: 'code',
    tone: 'cyan',
  },
  {
    title: 'React Native Developer',
    text: 'Cross-platform mobile apps with Expo, built and shipped as installable APKs.',
    icon: 'phone',
    tone: 'green',
  },
  {
    title: '3D & Interactive UI',
    text: 'Three.js scenes, shaders and motion that make products feel alive.',
    icon: 'cube',
    tone: 'violet',
  },
];

/* mock: 'zuari' | 'gamestats' | 'creator' — picks the device mockup shown */
export const FEATURED = [
  {
    title: 'Zuari Insights',
    kicker: 'Insurance analytics platform',
    tag: 'web',
    mock: 'zuari',
    text:
      'Uploaders push Excel workbooks; the API parses and chunks them into MongoDB, and admins get live dashboards for claims, policies, customer meets and business reports — with one-click PDF and Excel export.',
    points: ['JWT roles: uploader vs admin', '2 MB chunked storage for large workbooks', 'Claims PPT summary parsed from multi-sheet Excel', 'PDF reports via html2canvas'],
    stack: ['React', 'Vite', 'Node.js', 'MongoDB Atlas', 'Vercel'],
    links: { live: '#', code: '#' },
  },
  {
    title: 'GameStats Pro',
    kicker: 'Gamer analytics · Android app',
    tag: 'mobile',
    mock: 'gamestats',
    text:
      'Admins add players and daily match records; the app computes career stats, win rate, K/D, streaks and leaderboards per game, and keeps private-room matches out of career totals.',
    points: ['Game profiles: Smash Karts, BGMI, Valorant, CS2', 'Room matches excluded from career stats', 'Custom SVG charts, no chart library', 'APK via EAS · API on Render'],
    stack: ['React Native', 'Expo', 'Express', 'MongoDB', 'EAS Build'],
    links: { live: '#', code: '#' },
  },
  {
    title: 'Procurement Suite',
    kicker: 'Zoho Creator + Inventory',
    tag: 'zoho',
    mock: 'creator',
    text:
      'Purchase requisition to material issue on Zoho Creator — PR, PO, GRN, indent and issue with approval stages — synced live with Zoho Inventory, plus custom JS widget dashboards for management.',
    points: ['PR → PO → GRN → Issue approval chain', 'Deluge automation for stock movements', 'Inventory sync through REST API', 'Custom widget dashboards'],
    stack: ['Zoho Creator', 'Deluge', 'Zoho Inventory', 'JS Widgets'],
    links: {},
  },
];

export const PROJECTS = [
  {
    tag: 'zoho',
    title: 'Operations & CEO Dashboards',
    sub: 'Zoho Creator custom widgets',
    text: 'JavaScript widgets inside Creator that read live records through the API and render KPI tiles, trends and drill-downs.',
    stack: ['Zoho Creator', 'JavaScript', 'Creator API'],
  },
  {
    tag: 'zoho',
    title: 'CRM + Books Automation',
    sub: 'Zoho CRM · Books · Deluge',
    text: 'CRM modules, blueprints and workflow rules with a two-way Books sync for quotes, sales orders and invoices.',
    stack: ['Zoho CRM', 'Zoho Books', 'Blueprints'],
  },
  {
    tag: 'zoho',
    title: 'Service & Field Engineer App',
    sub: 'Zoho Creator',
    text: 'Ticket intake, engineer assignment, visit check-ins and service reports with SLA timers and customer sign-off.',
    stack: ['Zoho Creator', 'Deluge', 'Creator Mobile'],
  },
  {
    tag: 'web',
    title: 'Result Management System',
    sub: 'MERN · Zidio Development',
    text: 'Student and admin portals, dynamic mark entry, automatic grade and CGPA calculation, and PDF result cards.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    tag: 'web',
    title: 'NewsDekh',
    sub: 'Real-time news aggregator',
    text: 'Live articles from a news API across categories, with search, filters and a responsive reading layout.',
    stack: ['React', 'Node.js', 'News API'],
  },
  {
    tag: 'web',
    title: 'Company Website',
    sub: 'Freelance · consulting firm',
    text: 'A 15-vertical services site for a consultancy, with a 3D globe hero, scroll motion and a custom domain on GoDaddy.',
    stack: ['React', 'Three.js', 'Vercel'],
  },
  {
    tag: 'ai',
    title: 'AI in Agriculture',
    sub: 'Crop yield prediction',
    text: 'A Flask app serving a trained model that predicts crop yield and recommends how to allocate resources.',
    stack: ['Python', 'Flask', 'scikit-learn'],
  },
];

export const EXPERIENCE = [
  {
    role: 'Zoho Creator Developer',
    org: '[Your Company]',
    period: '2025 — Present',
    current: true,
    icon: 'grid',
    points: [
      'Build Creator applications with Deluge automation, blueprints and approval workflows.',
      'Develop JS widget dashboards that read live Creator data through the API.',
      'Integrate Zoho CRM, Books and Inventory so records stay in sync.',
    ],
  },
  {
    role: 'Full-Stack Developer',
    org: 'Freelance',
    period: '2024 — Present',
    icon: 'code',
    points: [
      'Built Zuari Insights: Excel ingestion, role-based auth and PDF reporting.',
      'Shipped GameStats Pro: React Native app, Express/MongoDB API, EAS-built APK.',
      'Own the full cycle from requirements to deployment and handover.',
    ],
  },
  {
    role: 'Web Development Intern',
    org: 'Zidio Development',
    period: 'Jul 2024 — 2025',
    icon: 'layers',
    points: [
      'Built a MERN result management system with student and admin portals.',
      'Implemented mark entry, grade and CGPA calculation, and PDF export.',
    ],
  },
  {
    role: 'Web Developer',
    org: 'InternPe',
    period: 'May — Jun 2023',
    icon: 'spark',
    points: [
      'Delivered responsive interfaces and connected them to backend services.',
      'Worked with cross-functional teams on internal tooling.',
    ],
  },
];

export const TAGS = [
  { name: 'Zoho Creator', kind: 'zoho' },
  { name: 'Deluge', kind: 'zoho' },
  { name: 'Zoho CRM', kind: 'zoho' },
  { name: 'Zoho Books', kind: 'zoho' },
  { name: 'Blueprints', kind: 'zoho' },
  { name: 'Creator Widgets', kind: 'zoho' },
  { name: 'React', kind: 'web' },
  { name: 'JavaScript', kind: 'web' },
  { name: 'TypeScript', kind: 'web' },
  { name: 'Three.js', kind: 'web' },
  { name: 'HTML5', kind: 'web' },
  { name: 'CSS3', kind: 'web' },
  { name: 'Vite', kind: 'web' },
  { name: 'Node.js', kind: 'back' },
  { name: 'Express', kind: 'back' },
  { name: 'MongoDB', kind: 'back' },
  { name: 'REST APIs', kind: 'back' },
  { name: 'JWT', kind: 'back' },
  { name: 'React Native', kind: 'mobile' },
  { name: 'Expo', kind: 'mobile' },
  { name: 'EAS Build', kind: 'mobile' },
  { name: 'Git', kind: 'tool' },
  { name: 'Vercel', kind: 'tool' },
  { name: 'Render', kind: 'tool' },
  { name: 'Python', kind: 'tool' },
  { name: 'Flask', kind: 'tool' },
];

export const SKILL_GROUPS = [
  { name: 'Zoho Ecosystem', kind: 'zoho', level: 90, items: 'Creator · Deluge · CRM · Books · Widgets' },
  { name: 'Frontend', kind: 'web', level: 92, items: 'React · JavaScript · Three.js · CSS' },
  { name: 'Backend', kind: 'back', level: 87, items: 'Node · Express · MongoDB · REST · JWT' },
  { name: 'Mobile', kind: 'mobile', level: 83, items: 'React Native · Expo · EAS' },
];
