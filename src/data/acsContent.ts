import ugandaPrimaryClassroom from '../assets/images/uganda_primary_classroom_1797266862430.jpg';
import schoolAdminWorkspace from '../assets/images/school_admin_workspace_1797266865883.jpg';
import ugandaSchoolCommunity from '../assets/images/uganda_school_community_1797266864434.jpg';

export type WorkflowKey = 'attendance' | 'pupils' | 'fees' | 'results' | 'parents';

export interface PupilRegisterRow {
  id: string;
  name: string;
  stream: string;
  present: boolean;
}

export const INITIAL_P5_REGISTER: PupilRegisterRow[] = [
  { id: 'p1', name: 'Aisha Nakato', stream: 'P5 North', present: true },
  { id: 'p2', name: 'Brian Okello', stream: 'P5 North', present: true },
  { id: 'p3', name: 'Grace Namutebi', stream: 'P5 North', present: true },
  { id: 'p4', name: 'David Ssemakula', stream: 'P5 North', present: false },
  { id: 'p5', name: 'Esther Achieng', stream: 'P5 North', present: true },
  { id: 'p6', name: 'Isaac Mugisha', stream: 'P5 North', present: true },
  { id: 'p7', name: 'Joan Apio', stream: 'P5 North', present: false },
  { id: 'p8', name: 'Moses Kato', stream: 'P5 North', present: true },
];

export const WORKFLOW_TABS: {
  key: WorkflowKey;
  label: string;
  promptPlaceholder: string;
  sampleQueries: string[];
}[] = [
  {
    key: 'attendance',
    label: 'Attendance',
    promptPlaceholder: 'Take morning attendance for Primary 5',
    sampleQueries: ['attendance', 'register', 'absent', 'present', 'roll call'],
  },
  {
    key: 'pupils',
    label: 'Pupil records',
    promptPlaceholder: 'Find a pupil record or guardian contact',
    sampleQueries: ['pupil', 'student', 'record', 'admission', 'guardian', 'enroll'],
  },
  {
    key: 'fees',
    label: 'Fees',
    promptPlaceholder: 'Check which fees are outstanding',
    sampleQueries: ['fee', 'fees', 'ugx', 'balance', 'payment', 'outstanding', 'tuition'],
  },
  {
    key: 'results',
    label: 'Results',
    promptPlaceholder: 'Compile Primary 6 term report cards',
    sampleQueries: ['result', 'results', 'report', 'mark', 'marks', 'grade', 'exam', 'term'],
  },
  {
    key: 'parents',
    label: 'Parents',
    promptPlaceholder: 'Send term closing notice to P5 parents',
    sampleQueries: ['parent', 'parents', 'notice', 'message', 'sms', 'communication'],
  },
];

export const SAMPLE_PUPIL_DIRECTORY = [
  { name: 'Aisha Nakato', classLabel: 'Primary 5 · North', guardian: 'Sarah Nakato', status: 'Active' },
  { name: 'Brian Okello', classLabel: 'Primary 5 · North', guardian: 'Patrick Okello', status: 'Active' },
  { name: 'Grace Namutebi', classLabel: 'Primary 5 · North', guardian: 'Ruth Namutebi', status: 'Active' },
  { name: 'David Ssemakula', classLabel: 'Primary 5 · North', guardian: 'John Ssemakula', status: 'Absent today' },
];

export const SAMPLE_FEE_LEDGER = [
  { pupil: 'Aisha Nakato', classLabel: 'P5 North', paid: 'UGX 420,000', balance: 'UGX 0', status: 'Cleared' },
  { pupil: 'Brian Okello', classLabel: 'P5 North', paid: 'UGX 300,000', balance: 'UGX 120,000', status: 'Balance due' },
  { pupil: 'Grace Namutebi', classLabel: 'P5 North', paid: 'UGX 420,000', balance: 'UGX 0', status: 'Cleared' },
  { pupil: 'Moses Kato', classLabel: 'P5 North', paid: 'UGX 250,000', balance: 'UGX 170,000', status: 'Balance due' },
];

export const SAMPLE_RESULTS_SHEET = [
  { subject: 'English', teacher: 'Mr. Mukasa', midTerm: '78', endTerm: '84', grade: 'D1' },
  { subject: 'Mathematics', teacher: 'Ms. Namono', midTerm: '74', endTerm: '81', grade: 'D2' },
  { subject: 'Integrated Science', teacher: 'Mr. Ochieng', midTerm: '80', endTerm: '86', grade: 'D1' },
  { subject: 'Social Studies', teacher: 'Ms. Kiconco', midTerm: '71', endTerm: '76', grade: 'C3' },
];

export const SAMPLE_PARENT_NOTICES = [
  {
    title: 'Term II Mid-Term Break Notice',
    audience: 'All Primary 1 – Primary 7 parents',
    channel: 'School Notice · SMS',
    time: 'Sent 09:15',
  },
  {
    title: 'Primary 5 Attendance Alert',
    audience: 'Guardians of absent pupils (2)',
    channel: 'Attendance Notification',
    time: 'Sent 08:40',
  },
  {
    title: 'Fee Balance Reminder — Term II',
    audience: 'Accounts with outstanding UGX balance',
    channel: 'Finance Notification',
    time: 'Scheduled',
  },
];

export type VisualTone =
  | 'cobalt'
  | 'forest'
  | 'slate'
  | 'indigo'
  | 'amber'
  | 'pearl'
  | 'charcoal'
  | 'teal';

export type CardGlyphType =
  | 'students'
  | 'academics'
  | 'attendance'
  | 'staff'
  | 'finance'
  | 'reports'
  | 'parents'
  | 'ai'
  | 'headteachers'
  | 'teachers'
  | 'privacy'
  | 'uganda'
  | 'ugx'
  | 'starter'
  | 'growth'
  | 'professional';

export interface AcsModuleItem {
  id: string;
  label: string;
  glyph: CardGlyphType;
  imageSrc?: string;
  imageAlt?: string;
  headline: string;
  category: string;
  audience: string;
  description: string;
  tone: VisualTone;
  details: string[];
}

export const ACS_MODULES: AcsModuleItem[] = [
  {
    id: 'students',
    label: 'Students',
    glyph: 'students',
    headline: 'Every pupil’s record, kept in one place',
    category: 'Students',
    audience: 'Secretaries',
    description:
      'Maintain accurate admission records, class placements, health notes, and guardian contacts across Primary 1 through Primary 7 without paper folders going missing.',
    tone: 'charcoal',
    details: [
      'Centralised pupil profiles from admission to P7',
      'Guardian phone numbers and emergency contacts',
      'Clean class and stream transfers between terms',
    ],
  },
  {
    id: 'academics',
    label: 'Academics',
    glyph: 'academics',
    imageSrc: ugandaPrimaryClassroom,
    imageAlt: 'Pupils studying inside a primary school classroom in Uganda',
    headline: 'Classes, subjects and terms, organised',
    category: 'Academics',
    audience: 'Headteachers',
    description:
      'Structure your academic calendar, streams, subject allocations, and grading scales once per term so every teacher works from the same setup.',
    tone: 'pearl',
    details: [
      'Academic years, terms, and primary class streams',
      'Subject-to-teacher assignments across classes',
      'Consistent grading rules aligned with Ugandan primary schools',
    ],
  },
  {
    id: 'attendance',
    label: 'Attendance',
    glyph: 'attendance',
    headline: 'Daily registers that take seconds',
    category: 'Attendance',
    audience: 'Teachers',
    description:
      'Mark morning roll call directly from a phone or laptop in seconds. Headteachers immediately see class attendance summaries across the whole school.',
    tone: 'cobalt',
    details: [
      'One-tap Present / Absent register per stream',
      'Automatic daily attendance percentages',
      'Term attendance summaries included on pupil records',
    ],
  },
  {
    id: 'staff',
    label: 'Staff',
    glyph: 'staff',
    imageSrc: schoolAdminWorkspace,
    imageAlt: 'Primary school headteacher desk with laptop and term notebooks',
    headline: 'Staff records and roles',
    category: 'Staff',
    audience: 'Administrators',
    description:
      'Assign clear role-based access so headteachers, secretaries, teachers, and finance staff each see only the tools and records relevant to their responsibilities.',
    tone: 'slate',
    details: [
      'Role-scoped permissions for staff and leadership',
      'Teacher class and subject responsibilities',
      'Structured staff directory and onboarding status',
    ],
  },
  {
    id: 'finance',
    label: 'Finance',
    glyph: 'finance',
    headline: 'Fee structures, payments and balances',
    category: 'Finance',
    audience: 'Finance staff',
    description:
      'Define termly fee structures in Ugandan Shillings (UGX), record partial or full payments, and check outstanding pupil balances without reconciling loose receipt books.',
    tone: 'forest',
    details: [
      'Fee structures configured natively in UGX',
      'Instant balance calculation per pupil and class',
      'Clear payment history and receipt tracking',
    ],
  },
  {
    id: 'report-cards',
    label: 'Report cards',
    glyph: 'reports',
    headline: 'Term results compiled from recorded marks',
    category: 'Assessment',
    audience: 'Teachers',
    description:
      'Teachers enter subject marks once; ACS compiles totals, grades, class positions, and clean printable term report cards without manual spreadsheet copying.',
    tone: 'indigo',
    details: [
      'Mid-term and end-of-term mark entry',
      'Automated grading and aggregate calculations',
      'Consistent printable report cards ready for parents',
    ],
  },
  {
    id: 'parents',
    label: 'Parents',
    glyph: 'parents',
    imageSrc: ugandaSchoolCommunity,
    imageAlt: 'Teachers and parents speaking outside a primary school in Uganda',
    headline: 'Notifications from the school to families',
    category: 'Communication',
    audience: 'Parents',
    description:
      'Keep parents and guardians informed about attendance, term dates, academic progress, and fee balances through clear, school-issued updates.',
    tone: 'teal',
    details: [
      'Targeted announcements by class or whole school',
      'Clear visibility into pupil progress and balances',
      'Verified guardian contact lists managed by the school',
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    glyph: 'ai',
    headline: 'AI assistance across school workflows',
    category: 'AI',
    audience: 'All roles',
    description:
      'Verified AI assistance helps staff draft parent notices, summarise class performance patterns, and surface workflow answers quickly while keeping school data protected.',
    tone: 'amber',
    details: [
      'Draft structured school circulars and parent updates',
      'Summarise class assessment and attendance trends',
      'Human review before any school communication is sent',
    ],
  },
];

export const FEATURED_SPOTLIGHT_CARDS = [
  {
    id: 'finance',
    label: 'Finance',
    glyph: 'finance' as CardGlyphType,
    title: 'Fees and balances, tracked in UGX',
    category: 'Finance',
    audience: 'Finance staff',
    tone: 'pearl' as VisualTone,
  },
  {
    id: 'report-cards',
    label: 'Report cards',
    glyph: 'reports' as CardGlyphType,
    title: 'From recorded marks to term reports',
    category: 'Assessment',
    audience: 'Teachers',
    tone: 'charcoal' as VisualTone,
  },
  {
    id: 'parents',
    label: 'Parents',
    glyph: 'parents' as CardGlyphType,
    title: 'Notifications from the school reach parents and guardians',
    category: 'Communication',
    audience: 'Parents',
    tone: 'forest' as VisualTone,
  },
];

export const ROLE_CARDS = [
  {
    id: 'headteachers',
    label: 'Headteachers',
    glyph: 'headteachers' as CardGlyphType,
    imageSrc: schoolAdminWorkspace,
    imageAlt: 'Primary school headteacher desk with laptop and term notebooks',
    title: 'Oversight of academics and reporting across every class',
    audience: 'Headteachers',
    description:
      'See daily attendance rates, mark submission progress, and fee collection summaries across Primary 1 to Primary 7 from a single administrative view.',
    tone: 'charcoal' as VisualTone,
  },
  {
    id: 'teachers',
    label: 'Teachers',
    glyph: 'teachers' as CardGlyphType,
    imageSrc: ugandaPrimaryClassroom,
    imageAlt: 'Teacher guiding pupils in a Ugandan primary school classroom',
    title: 'Mark attendance and enter results without duplicate paperwork',
    audience: 'Teachers',
    description:
      'Complete morning registers in seconds and record subject marks once—no re-writing class lists or calculating aggregates by hand at end of term.',
    tone: 'cobalt' as VisualTone,
  },
  {
    id: 'parents',
    label: 'Parents',
    glyph: 'parents' as CardGlyphType,
    imageSrc: ugandaSchoolCommunity,
    imageAlt: 'Ugandan primary school teachers and parents conversing in the school courtyard',
    title: 'Stay informed about their child’s progress and fees',
    audience: 'Parents',
    description:
      'Receive timely notifications directly from the school regarding attendance, term report readiness, and fee balances in UGX.',
    tone: 'forest' as VisualTone,
  },
];

export const PRINCIPLES_CARDS = [
  {
    id: 'privacy',
    label: 'Privacy',
    glyph: 'privacy' as CardGlyphType,
    title: 'Designed with pupil privacy in mind',
    category: 'Privacy',
    description:
      'Pupil records, grades, and guardian phone numbers are protected with role-based access controls so each staff member sees only what their role requires.',
    tone: 'pearl' as VisualTone,
  },
  {
    id: 'uganda',
    label: 'Uganda',
    glyph: 'uganda' as CardGlyphType,
    title: 'Built for primary schools in Uganda',
    category: 'Focus',
    description:
      'Structured around P1–P7 classes, school terms, streams, Ugandan grading conventions, and everyday workflows in local primary schools.',
    tone: 'teal' as VisualTone,
  },
  {
    id: 'ugx',
    label: 'UGX',
    glyph: 'ugx' as CardGlyphType,
    title: 'Priced in UGX, in the open',
    category: 'Pricing',
    description:
      'School packages and fee tracking are denominated transparently in Ugandan Shillings (UGX), with clear per-term rates by pupil enrollment.',
    tone: 'indigo' as VisualTone,
  },
];

export interface PackageItem {
  id: 'starter' | 'growth' | 'professional';
  label: string;
  glyph: CardGlyphType;
  pupilRange: string;
  priceUgx: string;
  billingCycle: string;
  popular?: boolean;
  subtitle: string;
  category: string;
  tone: VisualTone;
  bestFor: string;
  keyHighlights: string[];
  allFeatures: string[];
}

export const PACKAGES: PackageItem[] = [
  {
    id: 'starter',
    label: 'Starter',
    glyph: 'starter',
    pupilRange: 'Up to 200 pupils',
    priceUgx: 'UGX 150,000',
    billingCycle: 'per term',
    subtitle: 'For schools getting started',
    category: 'UGX 150,000 / term · Up to 200 pupils',
    tone: 'cobalt',
    bestFor:
      'Designed for smaller primary schools that need the essential tools for managing everyday school operations.',
    keyHighlights: [
      'Pupil management, class & stream setup',
      'Daily attendance roll call & exam tracking',
      'Basic report summaries & dedicated workspace',
      'AI-powered academic assistance',
    ],
    allFeatures: [
      'Pupil management & records',
      'Class & stream management',
      'Daily attendance roll call',
      'Exams & performance tracking',
      'Basic report summaries',
      'Dedicated school workspace',
      'AI-powered academic assistance',
    ],
  },
  {
    id: 'growth',
    label: 'Growth',
    glyph: 'growth',
    pupilRange: '201–500 pupils',
    priceUgx: 'UGX 250,000',
    billingCycle: 'per term',
    popular: true,
    subtitle: 'For growing schools',
    category: 'UGX 250,000 / term · 201–500 pupils',
    tone: 'slate',
    bestFor:
      'Designed for growing schools that need broader management, fee tracking, and reporting capabilities.',
    keyHighlights: [
      'Fees & UGX payment tracking',
      'Teacher & staff allocations',
      'Official printable report cards & parent contacts',
      'Expanded term analytics & AI assistance',
    ],
    allFeatures: [
      'Everything in Starter',
      'Fees & payment tracking',
      'Teacher & staff allocations',
      'Official printable report cards',
      'Parent contacts & records',
      'Expanded term analytics',
      'AI-powered academic assistance',
    ],
  },
  {
    id: 'professional',
    label: 'Professional',
    glyph: 'professional',
    pupilRange: '501–1,000 pupils',
    priceUgx: 'UGX 400,000',
    billingCycle: 'per term',
    subtitle: 'For larger schools',
    category: 'UGX 400,000 / term · 501–1,000 pupils',
    tone: 'forest',
    bestFor:
      'Designed for larger schools that need advanced management, reporting, communication, and priority support.',
    keyHighlights: [
      'In-app parent updates & automated SMS (coming soon)',
      'Advanced finance & ledger reporting',
      'Role-based permissions & audit trails',
      'Priority onboarding, support & higher limits',
    ],
    allFeatures: [
      'Everything in Growth',
      'In-app notifications to parents',
      'Automated SMS notifications to parents (coming soon)',
      'Advanced finance & ledger reporting',
      'Role-based permissions & audit trails',
      'Priority onboarding & technical support',
      'Higher operational limits',
      'AI-powered academic assistance',
    ],
  },
];

export interface ComparisonRow {
  feature: string;
  starter: string;
  growth: string;
  professional: string;
}

export const PRICING_COMPARISON_GROUPS: {
  group: string;
  rows: ComparisonRow[];
}[] = [
  {
    group: 'School capacity & workspace',
    rows: [
      {
        feature: 'Pupil enrollment limit',
        starter: 'Up to 200',
        growth: '201 – 500',
        professional: '501 – 1,000',
      },
      {
        feature: 'Dedicated school workspace',
        starter: 'Included',
        growth: 'Included',
        professional: 'Higher limits',
      },
      {
        feature: 'Pupil records, classes & streams',
        starter: 'Included',
        growth: 'Included',
        professional: 'Included',
      },
      {
        feature: 'Teacher & staff allocations',
        starter: '—',
        growth: 'Included',
        professional: 'Included',
      },
    ],
  },
  {
    group: 'Academics, finance & reporting',
    rows: [
      {
        feature: 'Daily attendance roll call & exam marks',
        starter: 'Included',
        growth: 'Included',
        professional: 'Included',
      },
      {
        feature: 'Report cards & term summaries',
        starter: 'Basic summaries',
        growth: 'Official printable',
        professional: 'Official printable',
      },
      {
        feature: 'Fees & UGX payment tracking',
        starter: '—',
        growth: 'Included',
        professional: 'Advanced ledger',
      },
      {
        feature: 'Term analytics & AI academic assistance',
        starter: 'Core AI',
        growth: 'Expanded analytics',
        professional: 'Full suite',
      },
    ],
  },
  {
    group: 'Communication, security & support',
    rows: [
      {
        feature: 'Parent contacts & in-app notifications',
        starter: '—',
        growth: 'Contacts',
        professional: 'In-app notices',
      },
      {
        feature: 'Automated SMS notifications to parents',
        starter: '—',
        growth: '—',
        professional: 'Coming soon',
      },
      {
        feature: 'Role-based permissions & audit trails',
        starter: 'Standard roles',
        growth: 'Standard roles',
        professional: 'Full audit trails',
      },
      {
        feature: 'Onboarding & technical support',
        starter: 'Standard',
        growth: 'Standard',
        professional: 'Priority',
      },
    ],
  },
];

export const PRICING_FAQS = [
  {
    question: 'How does the founding-school offer work?',
    answer:
      'The first two schools that onboard onto sernik-acs receive their first two months free, with full access to setup and staff onboarding support.',
  },
  {
    question: 'Are prices billed per term in Ugandan Shillings?',
    answer:
      'Yes. Starter (UGX 150,000), Growth (UGX 250,000), and Professional (UGX 400,000) are all billed per school term in UGX so your costs align cleanly with Uganda’s school calendar.',
  },
  {
    question: 'Do we need dedicated IT staff to run sernik-acs?',
    answer:
      'No. sernik-acs runs in any modern browser on laptops, tablets, or phones. Our onboarding walks your headteacher, secretary, bursar, and teachers through setup step by step.',
  },
  {
    question: 'Can we upgrade as our pupil enrollment grows?',
    answer:
      'Yes. Schools can move from Starter to Growth or Professional between terms without re-entering pupil records, fee history, or past marks.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Configure your school structure',
    description:
      'Set up your academic year, current term, P1–P7 classes, streams, and subjects. Import or enter your existing pupil roster and guardian contacts.',
    role: 'Headteacher & Secretary',
  },
  {
    number: '02',
    title: 'Assign staff roles and permissions',
    description:
      'Create accounts for teachers, finance staff, and school leadership so every team member logs into a workspace tailored to their daily duties.',
    role: 'Administrator',
  },
  {
    number: '03',
    title: 'Run daily attendance, fees, and marks',
    description:
      'Teachers mark daily attendance in seconds and record subject marks. Finance staff log UGX fee payments and track balances immediately.',
    role: 'Teachers & Finance staff',
  },
  {
    number: '04',
    title: 'Publish term report cards and parent updates',
    description:
      'Compile accurate term report cards directly from recorded marks and send clear notifications to parents and guardians.',
    role: 'All roles & Parents',
  },
];
