export interface ImportantDate {
  milestone: string;
  ugDate: string;
  pgDate: string;
  status: 'Open' | 'Upcoming' | 'Rolling';
}

export interface FeeRow {
  program: string;
  tuitionPerYear: string;
  labAndDevFee: string;
  totalAnnual: string;
  scholarshipNote: string;
}

export interface AdmissionFAQ {
  question: string;
  answer: string;
}

export const ADMISSION_ANNOUNCEMENTS = [
  {
    id: 'adm-1',
    title: 'Admissions Open for Academic Session 2027–28 (B.Tech, BBA, M.Tech, MBA & Ph.D.)',
    date: 'December 2026',
    badge: 'Applications Open',
    summary:
      'Online applications and campus counselling registrations are now open for Undergraduate and Postgraduate cohorts commencing August 2027.',
  },
  {
    id: 'adm-2',
    title: 'Merit & Need-Based Crea Scholars Endowment Grant (Up to 100% Tuition Waiver)',
    date: 'November 2026',
    badge: 'Scholarship',
    summary:
      'Top 5% entrance rankers and economically disadvantaged high-achieving scholars are eligible for full or partial tuition waivers.',
  },
  {
    id: 'adm-3',
    title: 'Early Admission Round – Personal Interviews for MBA & BBA (Honors)',
    date: 'January 2027',
    badge: 'Schedule',
    summary:
      'Shortlisted candidates for Management Studies Round-1 interviews will receive slot invitations via the Admissions Portal.',
  },
];

export const APPLICATION_STEPS = [
  {
    step: '01',
    title: 'Online Registration & Profile',
    description: 'Create an applicant account on the Crea Admissions Portal and verify email and mobile credentials.',
  },
  {
    step: '02',
    title: 'Program Selection & Entrance Scores',
    description: 'Select up to three preferred programs and enter JEE Main / State CET / GATE / CAT / CRET scores.',
  },
  {
    step: '03',
    title: 'Document Upload & Fee Payment',
    description: 'Upload scanned academic transcripts, identity proof, and pay the non-refundable application fee of ₹1,200.',
  },
  {
    step: '04',
    title: 'Merit List & Personal Interview',
    description: 'Check provisional merit ranks (and attend PI/Group Assessment for Management & Doctoral tracks).',
  },
  {
    step: '05',
    title: 'Seat Confirmation & Campus Enrollment',
    description: 'Verify original documents on campus, remit Semester-I tuition, and receive your Crea Scholar ID.',
  },
];

export const IMPORTANT_DATES: ImportantDate[] = [
  { milestone: 'Online Application Portal Opens', ugDate: '01 December 2026', pgDate: '01 December 2026', status: 'Open' },
  { milestone: 'Early Merit & Scholarship Consideration Deadline', ugDate: '15 March 2027', pgDate: '28 February 2027', status: 'Upcoming' },
  { milestone: 'Round-1 Entrance / Interview Assessment', ugDate: 'As per JEE / CET Calendar', pgDate: '18 – 24 March 2027', status: 'Upcoming' },
  { milestone: 'Provisional Merit List Publication', ugDate: '12 June 2027', pgDate: '20 April 2027', status: 'Upcoming' },
  { milestone: 'Document Verification & Seat Allotment', ugDate: '18 – 30 June 2027', pgDate: '02 – 15 May 2027', status: 'Upcoming' },
  { milestone: 'Orientation & Commencement of Classes', ugDate: '02 August 2027', pgDate: '02 August 2027', status: 'Upcoming' },
];

export const FEE_STRUCTURE: FeeRow[] = [
  {
    program: 'B.Tech (All Engineering Disciplines)',
    tuitionPerYear: '₹1,68,000',
    labAndDevFee: '₹22,000',
    totalAnnual: '₹1,90,000',
    scholarshipNote: 'Up to 100% tuition waiver for top JEE/CET merit & EWS scholars',
  },
  {
    program: 'BBA (Honors) Business Analytics & Tech Mgmt.',
    tuitionPerYear: '₹1,15,000',
    labAndDevFee: '₹15,000',
    totalAnnual: '₹1,30,000',
    scholarshipNote: '25%–50% merit scholarship for 92%+ Class XII aggregate',
  },
  {
    program: 'M.Tech (All Specializations)',
    tuitionPerYear: '₹1,25,000',
    labAndDevFee: '₹18,000',
    totalAnnual: '₹1,43,000',
    scholarshipNote: 'GATE Stipend / Teaching Assistantship of ₹12,400/month available',
  },
  {
    program: 'Master of Business Administration (MBA)',
    tuitionPerYear: '₹2,10,000',
    labAndDevFee: '₹25,000',
    totalAnnual: '₹2,35,000',
    scholarshipNote: 'Merit awards for 90+ percentile CAT / XAT / GMAT applicants',
  },
  {
    program: 'M.Sc. Applied Physics & Nanomaterials',
    tuitionPerYear: '₹72,000',
    labAndDevFee: '₹12,000',
    totalAnnual: '₹84,000',
    scholarshipNote: 'Departmental research assistantship grants available',
  },
  {
    program: 'Campus Hostel & Dining (Optional Residential)',
    tuitionPerYear: '₹76,000 (Twin)',
    labAndDevFee: '₹48,000 (Dining)',
    totalAnnual: '₹1,24,000',
    scholarshipNote: 'Single room option available at ₹94,000 + ₹48,000 dining',
  },
];

export const REQUIRED_DOCUMENTS = [
  'Class X & Class XII Mark Sheets and Passing Certificates (Original + 2 attested copies)',
  'Entrance Examination Scorecard (JEE Main / State CET / GATE / CAT / XAT / CRET)',
  'Undergraduate Degree & All Semester Transcripts (for Postgraduate & Ph.D. applicants)',
  'Transfer / Leaving Certificate & Migration Certificate from last attended institution',
  'Valid Government Photo ID (Aadhaar Card / Passport) and 4 passport-size photographs',
  'Category, Caste Validity & Non-Creamy Layer / EWS Income Certificate (if claiming reservation or scholarship)',
  'Medical Fitness Certificate & Anti-Ragging Undertaking Affidavit',
];

export const ADMISSION_FAQS: AdmissionFAQ[] = [
  {
    question: 'Does Crea College hold autonomous status for curriculum and examinations?',
    answer:
      'Yes. Crea College was conferred UGC Autonomous Status in 2016 and holds NAAC A+ accreditation. We design our own NEP-aligned syllabi, offer Honors and Minor degree tracks, and conduct continuous internal plus end-semester evaluations while degrees are awarded under the parent State Technological University.',
  },
  {
    question: 'Can engineering students pursue a Minor in Management or AI alongside their major?',
    answer:
      'Yes. Starting Semester IV, B.Tech students with a CGPA of 7.5+ can opt for a 20-credit Minor in Artificial Intelligence, VLSI Design, Electric Mobility, or Technology Management.',
  },
  {
    question: 'Are hostel accommodations guaranteed for outstation first-year students?',
    answer:
      'All outstation first-year UG and PG students who submit their residential application before June 25 are guaranteed on-campus hostel accommodation on a priority basis.',
  },
  {
    question: 'How do I apply for merit or need-based scholarships?',
    answer:
      'Scholarship screening is integrated into the standard admission application. Applicants seeking need-based Crea Endowment Support upload family income documentation during Step 3.',
  },
  {
    question: 'Can prospective students and parents book a guided campus tour?',
    answer:
      'Yes. Guided academic and laboratory tours operate Monday through Saturday at 10:30 AM and 3:00 PM. You can schedule a visit through our Contact page or Admission Enquiry form.',
  },
];

// PLACEMENTS DATA (Explicitly marked as Demonstration Data per requirements)
export const PLACEMENT_HIGHLIGHTS = [
  { label: 'Placement Rate (Eligible Cohort)', value: '94.2%', note: 'Demo Data • Class of 2026' },
  { label: 'Average Annual Package', value: '₹11.8 LPA', note: 'Demo Data • +12% YoY' },
  { label: 'Median Annual Package', value: '₹9.6 LPA', note: 'Demo Data • Across All Branches' },
  { label: 'Highest Annual Package', value: '₹42.5 LPA', note: 'Demo Data • International / Product' },
  { label: 'Recruiting Organizations', value: '185+', note: 'Demo Data • Core, Tech & Consulting' },
  { label: 'Paid Summer Internships', value: '410+', note: 'Demo Data • Pre-Placement Offers: 38%' },
];

export const BRANCH_PLACEMENT_STATS = [
  { department: 'Computer Engineering', placedPct: '97.4%', avgPackage: '₹14.6 LPA', highestPackage: '₹42.5 LPA', offers: '214' },
  { department: 'Information Technology', placedPct: '96.1%', avgPackage: '₹13.2 LPA', highestPackage: '₹36.0 LPA', offers: '138' },
  { department: 'Electronics & Telecommunication', placedPct: '92.8%', avgPackage: '₹10.9 LPA', highestPackage: '₹28.5 LPA', offers: '126' },
  { department: 'Mechanical Engineering', placedPct: '89.5%', avgPackage: '₹8.8 LPA', highestPackage: '₹19.2 LPA', offers: '112' },
  { department: 'Civil Engineering', placedPct: '85.0%', avgPackage: '₹7.6 LPA', highestPackage: '₹15.0 LPA', offers: '54' },
  { department: 'Management Studies (MBA)', placedPct: '95.8%', avgPackage: '₹12.4 LPA', highestPackage: '₹26.4 LPA', offers: '132' },
];

export const PLACEMENT_PROCESS_STEPS = [
  {
    phase: 'Phase 1 • Semesters III–V',
    title: 'Foundational Aptitude & Technical Readiness',
    detail: 'Structured credit courses in algorithmic thinking, quantitative reasoning, domain labs, and executive communication.',
  },
  {
    phase: 'Phase 2 • Semester VI',
    title: 'Industry Mentorship & Summer Internship Drive',
    detail: 'Mock technical panels with alumni engineers, resume clinics, and 8–12 week paid corporate/research internships.',
  },
  {
    phase: 'Phase 3 • Semester VII',
    title: 'Pre-Placement Offers (PPOs) & Core Campus Drives',
    detail: 'Day-Zero and Tier-1 recruiters conduct assessments, architectural interviews, and leadership group rounds.',
  },
  {
    phase: 'Phase 4 • Semester VIII',
    title: '6-Month Capstone Co-Op & Career Transition',
    detail: 'Final-semester scholars transition into full-time engineering or management roles through extended industry co-ops.',
  },
];

export const TRAINING_MODULES = [
  {
    title: 'Systems & Coding Mastery Track',
    hours: '120 Hours',
    topics: 'Data structures, low-level design, distributed systems case studies, and competitive coding assessments.',
  },
  {
    title: 'Core Engineering & Silicon Track',
    hours: '90 Hours',
    topics: 'Verilog/RTL coding, SPICE circuit debugging, FEA/CFD tool certification, and structural BIM modeling.',
  },
  {
    title: 'Executive Case & Consulting Prep',
    hours: '80 Hours',
    topics: 'Guesstimates, financial statement modeling, product management teardowns, and boardroom communication.',
  },
];

export const PLACEMENT_STORIES = [
  {
    name: 'Aarav Kulkarni',
    batch: 'B.Tech Computer Engineering, 2026 (Demo Profile)',
    company: 'Meridian Systems',
    role: 'Systems Software Engineer',
    package: '₹42.5 LPA (Demo)',
    initials: 'AK',
    quote:
      'Working inside Crea’s Distributed Systems Studio and publishing research on edge scheduling gave me the depth to clear five rounds of architecture interviews seamlessly.',
  },
  {
    name: 'Ishita Banerjee',
    batch: 'M.Tech VLSI & Embedded Systems, 2026 (Demo Profile)',
    company: 'Astra Semiconductors',
    role: 'SoC Physical Design Engineer',
    package: '₹28.5 LPA (Demo)',
    initials: 'IB',
    quote:
      'Participating in an actual 180nm silicon tape-out during my postgraduate thesis set my portfolio apart from thousands of applicants nationwide.',
  },
  {
    name: 'Siddharth Rao',
    batch: 'B.Tech Mechanical Engineering, 2026 (Demo Profile)',
    company: 'Vanguard Mobility',
    role: 'EV Thermal Systems Engineer',
    package: '₹19.2 LPA (Demo)',
    initials: 'SR',
    quote:
      'My summer internship via the Placement Cell and three years with the SAE EV racing team directly translated into a Pre-Placement Offer.',
  },
  {
    name: 'Meghna Nair',
    batch: 'MBA Quantitative Finance, 2026 (Demo Profile)',
    company: 'Veritas Capital Tech',
    role: 'Quantitative Risk Associate',
    package: '₹26.4 LPA (Demo)',
    initials: 'MN',
    quote:
      'Combining Bloomberg terminal labs with Python econometrics electives made the transition into institutional risk analytics effortless.',
  },
];
