import heroStudioShowcase from '../assets/images/hero_studio_showcase_1798474187581.jpg';
import studioTeamWorkspace from '../assets/images/studio_team_workspace_1798474190122.jpg';
import caseMeridianMobile from '../assets/images/case_meridian_mobile_1798474188329.jpg';
import caseNorthstarWeb from '../assets/images/case_northstar_web_1798474188847.jpg';
import caseSolisEcommerce from '../assets/images/case_solis_ecommerce_1798474188683.jpg';
import caseHarborApp from '../assets/images/case_harbor_app_1798474189018.jpg';

export type ProjectCategory = 'all' | 'mobile' | 'web' | 'website';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  sector: string;
  year: string;
  duration: string;
  headlineMetric: string;
  summary: string;
  challenge: string;
  solution: string;
  image: string;
  imageAlt: string;
  imageAspect: '4:3' | '16:9';
  deliverables: string[];
  stack: string[];
  metrics: ProjectMetric[];
  estimatorType: 'website' | 'webapp' | 'mobile' | 'design';
}

export const HERO_IMAGE = {
  src: heroStudioShowcase,
  alt: 'Laptop and smartphone displaying minimalist web and mobile interfaces on a limestone desk in natural studio light',
};

export const STUDIO_IMAGE = {
  src: studioTeamWorkspace,
  alt: 'Engineers and designers collaborating inside Anteek Studio with tall steel windows and pale oak worktables',
};

export const STUDIO_METRICS = [
  {
    value: '48',
    suffix: '+',
    label: 'Apps & sites shipped',
    detail: 'Across fintech, health, SaaS & retail since 2021',
  },
  {
    value: '99.98',
    suffix: '%',
    label: 'Production uptime',
    detail: 'Average SLA across managed client platforms',
  },
  {
    value: '6–10',
    suffix: ' wks',
    label: 'Typical MVP window',
    detail: 'From initial technical scope to live launch',
  },
  {
    value: '4.2',
    suffix: 'x',
    label: 'Median conversion lift',
    detail: 'Measured 90 days post-launch on web redesigns',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'meridian-accounts',
    title: 'Meridian Personal Banking & Spend Tracking',
    client: 'Meridian Financial',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    sector: 'Fintech',
    year: '2026',
    duration: '12 weeks',
    headlineMetric: '+142% day-30 retention in 4 months',
    summary:
      'A native-speed iOS and Android banking companion rebuilt around instant balance clarity, automated categorization, and frictionless transfers.',
    challenge:
      'Meridian’s legacy hybrid app suffered from slow cold starts, cluttered navigation, and a 38% onboarding drop-off before first account funding.',
    solution:
      'We re-architected the client in React Native with an offline-first ledger cache, simplified verification from seven steps to three, and designed a calm typographic hierarchy focused on cash-flow trends.',
    image: caseMeridianMobile,
    imageAlt: 'Smartphone on plaster plinth displaying Meridian mobile banking app balance and spending trends chart',
    imageAspect: '4:3',
    deliverables: [
      'Product UX & interactive prototype',
      'iOS & Android production apps',
      'Biometric auth & KYC onboarding flow',
      'Design token library & QA automation',
    ],
    stack: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe Treasury'],
    metrics: [
      { value: '+142%', label: 'Day-30 retention within 4 months' },
      { value: '1.1s', label: 'Median cold-start load time (down from 4.8s)' },
      { value: '86%', label: 'Onboarding completion rate' },
    ],
    estimatorType: 'mobile',
  },
  {
    id: 'northstar-ops',
    title: 'Northstar Operations & Delivery Console',
    client: 'Northstar Logistics Group',
    category: 'web',
    categoryLabel: 'Web Platform',
    sector: 'B2B SaaS',
    year: '2026',
    duration: '10 weeks',
    headlineMetric: '11 hrs saved per ops manager weekly',
    summary:
      'Real-time project performance and multi-site capacity workspace replacing fragmented spreadsheets across six European depots.',
    challenge:
      'Regional leads exported CSVs from three separate ERP tools every morning to spot delayed shipments and bottlenecked schedules.',
    solution:
      'We engineered a unified React and TypeScript web platform backed by streaming webhook ingestion, instant multi-filter tables, and role-based approval views.',
    image: caseNorthstarWeb,
    imageAlt: 'Silver laptop on pale oak desk showing Northstar web application performance overview and project table',
    imageAspect: '4:3',
    deliverables: [
      'System architecture & data schema',
      'Real-time reporting dashboard',
      'Role-based access & audit trail',
      'Automated ERP webhook pipeline',
    ],
    stack: ['React', 'TypeScript', 'Next.js', 'PostgreSQL', 'Tailwind CSS'],
    metrics: [
      { value: '11 hrs', label: 'Manual reporting eliminated per manager each week' },
      { value: '320ms', label: 'P95 query latency on 1.4M order records' },
      { value: '94%', label: 'Weekly active team adoption after rollout' },
    ],
    estimatorType: 'webapp',
  },
  {
    id: 'lumina-lighting',
    title: 'Lumina Architectural Lighting Storefront',
    client: 'Lumina Studio',
    category: 'website',
    categoryLabel: 'Website',
    sector: 'E-Commerce',
    year: '2025',
    duration: '7 weeks',
    headlineMetric: '+68% trade quote requests in 90 days',
    summary:
      'High-speed editorial storefront and specification portal built for architects sourcing sculptural fixtures and linear lighting systems.',
    challenge:
      'Lumina’s previous catalog theme loaded slowly on mobile, buried downloadable IES/CAD files, and converted under 1.1% of architect visits.',
    solution:
      'We built a headless storefront with instant collection filtering, spec-sheet downloads directly from product cards, and a streamlined sample checkout flow.',
    image: caseSolisEcommerce,
    imageAlt: 'Studio desktop monitor presenting Lumina architectural lighting minimalist product grid website',
    imageAspect: '4:3',
    deliverables: [
      'Editorial art direction & UI design',
      'Headless storefront engineering',
      'Architect spec-sheet & CAD library',
      'Core Web Vitals performance tuning',
    ],
    stack: ['Next.js', 'Shopify Storefront API', 'TypeScript', 'Vercel Edge'],
    metrics: [
      { value: '+68%', label: 'Qualified trade quote requests in 90 days' },
      { value: '0.8s', label: 'Largest Contentful Paint on 4G mobile' },
      { value: '99/100', label: 'Lighthouse performance score at launch' },
    ],
    estimatorType: 'website',
  },
  {
    id: 'vitalize-health',
    title: 'Vitalize Patient Booking & Care Companion',
    client: 'Vitalize Clinics',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    sector: 'Digital Health',
    year: '2025',
    duration: '11 weeks',
    headlineMetric: '-41% missed appointments in Q1',
    summary:
      'Calm cross-platform tablet and mobile scheduling suite connecting 14 outpatient clinics with patients, clinicians, and follow-up care plans.',
    challenge:
      'Phone-only booking drove high front-desk call volume and frequent missed consultations due to buried appointment reminders.',
    solution:
      'We shipped a synchronized iOS, Android, and clinic iPad check-in experience featuring instant slot picking, encrypted clinician messaging, and smart calendar nudges.',
    image: caseHarborApp,
    imageAlt: 'Tablet and smartphone on travertine desk displaying Vitalize clinic calendar booking and patient care screens',
    imageAspect: '4:3',
    deliverables: [
      'Patient mobile app (iOS & Android)',
      'In-clinic iPad check-in & calendar view',
      'EHR calendar sync integration',
      'WCAG AA accessible component kit',
    ],
    stack: ['Flutter', 'TypeScript', 'Node.js', 'FHIR API', 'AWS'],
    metrics: [
      { value: '-41%', label: 'Reduction in no-show appointments in Q1' },
      { value: '52%', label: 'Bookings completed self-service via app' },
      { value: '4.9', label: 'Average patient app store rating (2.1k reviews)' },
    ],
    estimatorType: 'mobile',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  clientCheckpoint: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Scope & Architecture',
    duration: 'Week 1–2',
    summary:
      'We sit down with founders and product leads to turn rough goals into a sharp technical plan—defining user flows, database models, API boundaries, and a firm delivery schedule.',
    deliverables: [
      'Product requirement & user-flow map',
      'System architecture & stack decision record',
      'Fixed milestone roadmap & sprint budget',
    ],
    clientCheckpoint: 'You leave Week 2 with a signed-off plan and zero ambiguity on what ships first.',
  },
  {
    number: '02',
    title: 'Interface & Prototype',
    duration: 'Week 2–4',
    summary:
      'Before writing production logic, we craft high-craft interface systems and clickable prototypes in Figma so you can test navigation, visual hierarchy, and edge states on real devices.',
    deliverables: [
      'Component library & typography scale',
      'Clickable desktop & mobile prototypes',
      'Usability walkthrough with target users',
    ],
    clientCheckpoint: 'Every core screen is validated visually and interactively before engineering sprint one.',
  },
  {
    number: '03',
    title: 'Engineering & QA',
    duration: 'Week 4–9',
    summary:
      'Senior engineers build frontend, backend, and mobile layers in focused weekly sprints. You get a live staging URL every Friday to click through shipped features as they take shape.',
    deliverables: [
      'Weekly production-ready staging builds',
      'Automated end-to-end & API test suites',
      'Performance, security & accessibility audit',
    ],
    clientCheckpoint: 'Direct Slack access to the engineers writing your code—no account-manager telephone.',
  },
  {
    number: '04',
    title: 'Launch & Iteration',
    duration: 'Week 10+',
    summary:
      'We handle production deployment, App Store and Play Store submissions, monitoring alerts, and clean repository documentation—then stay on for data-driven iteration if needed.',
    deliverables: [
      'Zero-downtime cloud or store release',
      'Full source code, CI/CD & runbook handoff',
      'Optional monthly product growth retainer',
    ],
    clientCheckpoint: 'You own 100% of the code, infrastructure accounts, and Figma files from day one.',
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  context: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Before working with Anteek Studio, our mobile onboarding lost nearly four in ten signups. They rebuilt the flow and backend sync in twelve weeks—day-30 retention jumped 142% and our support tickets fell immediately.',
    author: 'Hannah Lindholm',
    role: 'VP of Product',
    company: 'Meridian Financial',
    context: 'iOS & Android Rebuild · 2026',
  },
  {
    quote:
      'Most agencies send mockups that fall apart in code. Anteek Studio’s designers and engineers worked in the same repository, hit our trade-show launch date, and pushed mobile page load under a second.',
    author: 'David Okafor',
    role: 'Managing Director',
    company: 'Lumina Studio',
    context: 'E-Commerce Storefront · 2025',
  },
];

export interface EstimatorOption {
  id: 'website' | 'webapp' | 'mobile' | 'design';
  label: string;
  description: string;
  baseMin: number;
  baseMax: number;
  weeksMin: number;
  weeksMax: number;
}

export const ESTIMATOR_TYPES: EstimatorOption[] = [
  {
    id: 'website',
    label: 'Marketing Website',
    description: 'Custom design, CMS, SEO & high-speed launch',
    baseMin: 12000,
    baseMax: 24000,
    weeksMin: 4,
    weeksMax: 7,
  },
  {
    id: 'webapp',
    label: 'Web Application',
    description: 'Full-stack SaaS, dashboards, auth & APIs',
    baseMin: 28000,
    baseMax: 52000,
    weeksMin: 8,
    weeksMax: 12,
  },
  {
    id: 'mobile',
    label: 'Mobile App',
    description: 'iOS & Android apps with cloud backend',
    baseMin: 34000,
    baseMax: 64000,
    weeksMin: 9,
    weeksMax: 14,
  },
  {
    id: 'design',
    label: 'Design System',
    description: 'Figma kit, tokens & coded React components',
    baseMin: 14000,
    baseMax: 26000,
    weeksMin: 4,
    weeksMax: 6,
  },
];

export const ESTIMATOR_SCOPES = [
  { id: 'mvp', label: 'Focused Launch', multiplier: 1, extraWeeks: 0 },
  { id: 'growth', label: 'Full Product', multiplier: 1.45, extraWeeks: 3 },
  { id: 'enterprise', label: 'Multi-Platform', multiplier: 1.9, extraWeeks: 6 },
] as const;

export const ESTIMATOR_ADDONS = [
  { id: 'cms', label: 'Headless CMS & Content Model', cost: 4000, weeks: 1 },
  { id: 'payments', label: 'Payments & Subscriptions', cost: 6500, weeks: 1 },
  { id: 'brand', label: 'Visual Identity & Copywriting', cost: 5500, weeks: 2 },
] as const;
