export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  tenure: string;
  message: string;
  focusAreas: string[];
  initials: string;
}

export interface InstitutionalStat {
  label: string;
  value: string;
  detail: string;
}

export interface RecruiterPartner {
  id: string;
  name: string;
  sector: string;
  tier: 'Strategic' | 'Core Engineering' | 'Enterprise Tech' | 'Consulting';
  tagline: string;
}

export const INSTITUTION_INFO = {
  name: 'Crea College',
  shortName: 'CREA',
  established: '1998',
  tagline: 'Building Knowledge. Creating Opportunities. Shaping Futures.',
  accreditation: 'NAAC A+ Accredited • NBA Tier-I • Autonomous Institution',
  affiliation: 'Affiliated to State Technological University • Approved by AICTE & UGC',
  address: 'Crea Knowledge Campus, Sector 14, Academic Avenue, Pune – 411045, India',
  phone: '+91 (020) 2748 9100',
  admissionsPhone: '+91 (020) 2748 9150',
  email: 'registrar@creacollege.edu.in',
  admissionsEmail: 'admissions@creacollege.edu.in',
  officeHours: 'Monday – Saturday, 9:00 AM to 5:30 PM IST',
};

export const INSTITUTIONAL_STATS: InstitutionalStat[] = [
  {
    value: '28+',
    label: 'Years of Academic Excellence',
    detail: 'Autonomous curriculum benchmarked to global engineering & management standards',
  },
  {
    value: '4,800+',
    label: 'Enrolled Scholars',
    detail: 'Across undergraduate, postgraduate, and doctoral research tracks',
  },
  {
    value: '260+',
    label: 'Distinguished Faculty',
    detail: 'Over 72% holding doctoral degrees from IITs, NITs, and international universities',
  },
  {
    value: '94.2%',
    label: 'Placement Record (Demo)',
    detail: 'Supported by 185+ recruiting partners across deep-tech, core & consulting',
  },
  {
    value: '48',
    label: 'Specialized Research Labs',
    detail: 'Including AI & Robotics, Smart Grids, Structural Dynamics & FinTech',
  },
  {
    value: '₹42.5L',
    label: 'Highest Annual Package (Demo)',
    detail: 'Demonstration placement figure for Class of 2026 graduate cohorts',
  },
];

export const LEADERSHIP_MEMBERS: LeadershipMember[] = [
  {
    id: 'chancellor',
    name: 'Dr. Arvind Raghavan',
    role: 'Chancellor & Chairman, Board of Governors',
    credentials: 'Ph.D. (MIT), Former Director of National Institute of Industrial Sciences',
    tenure: 'Since 2016',
    initials: 'AR',
    focusAreas: ['Institutional Governance', 'Global Academic Alliances', 'Endowment & Research Strategy'],
    message:
      'Higher education must bridge foundational scientific rigor with humane societal responsibility. At Crea College, we cultivate scholars who question conventions, build durable technologies, and lead institutions with integrity.',
  },
  {
    id: 'principal',
    name: 'Prof. (Dr.) Meera Deshmukh',
    role: 'Principal & Chief Academic Officer',
    credentials: 'Ph.D. in Computer Science (IIT Bombay), FIE, Senior Member IEEE',
    tenure: 'Since 2021',
    initials: 'MD',
    focusAreas: ['Outcome-Based Education', 'Interdisciplinary Curriculum', 'Accreditation & Quality Assurance'],
    message:
      'Our autonomous academic framework empowers students to pair deep disciplinary mastery with minors in emerging domains—from computational biology to sustainable urban infrastructure.',
  },
  {
    id: 'dean-academics',
    name: 'Prof. Siddharth Kulkarni',
    role: 'Dean of Academics & Curriculum Innovation',
    credentials: 'Ph.D. in Mechanical Systems (IISc Bengaluru), M.Tech (IIT Madras)',
    tenure: 'Since 2019',
    initials: 'SK',
    focusAreas: ['NEP-Aligned Credit Architecture', 'Experiential Pedagogy', 'Honors & Minor Tracks'],
    message:
      'Every syllabus at Crea College is reviewed annually with industry fellows and international academic boards so our classrooms reflect the frontier of engineering and management practice.',
  },
  {
    id: 'dean-research',
    name: 'Dr. Ananya Chatterjee',
    role: 'Dean of Research, Innovation & Incubation',
    credentials: 'Ph.D. in Microelectronics (ETH Zurich), 14 Granted Patents',
    tenure: 'Since 2022',
    initials: 'AC',
    focusAreas: ['Sponsored R&D Grants', 'Technology Transfer', 'Crea Venture Studio'],
    message:
      'Through seed grants, patent facilitation, and 24/7 prototyping studios, we treat undergraduate and postgraduate learners alike as co-creators of new intellectual property.',
  },
  {
    id: 'dean-student-affairs',
    name: 'Prof. Vikramaditya Nair',
    role: 'Dean of Student Affairs & Campus Life',
    credentials: 'Ph.D. in Organizational Behavior (IIM Ahmedabad)',
    tenure: 'Since 2020',
    initials: 'VN',
    focusAreas: ['Residential Wellbeing', 'Student Governance', 'Mentorship & Career Readiness'],
    message:
      'A great campus shapes character outside lecture halls as much as inside them. From our 34 student clubs to residential mentoring, every learner finds community and purpose here.',
  },
  {
    id: 'registrar',
    name: 'Dr. Kavita Joshi',
    role: 'Registrar & Controller of Statutory Affairs',
    credentials: 'Ph.D. in Public Policy & Higher Education Administration',
    tenure: 'Since 2018',
    initials: 'KJ',
    focusAreas: ['Academic Governance', 'Examination Integrity', 'Student Records & Transcripts'],
    message:
      'Transparent academic policies, digitized student records, and timely examination governance ensure every learner experiences frictionless institutional support from admission to convocation.',
  },
];

export const RECRUITER_PARTNERS: RecruiterPartner[] = [
  { id: 'meridian', name: 'Meridian Systems', sector: 'Cloud & Distributed AI', tier: 'Strategic', tagline: 'Cloud Infrastructure' },
  { id: 'astra-semi', name: 'Astra Semiconductors', sector: 'VLSI & Silicon Design', tier: 'Core Engineering', tagline: 'Silicon Architecture' },
  { id: 'kinetix', name: 'Kinetix Robotics', sector: 'Autonomous Mechatronics', tier: 'Core Engineering', tagline: 'Industrial Automation' },
  { id: 'veritas-fin', name: 'Veritas Capital Tech', sector: 'Quantitative FinTech', tier: 'Enterprise Tech', tagline: 'Financial Engineering' },
  { id: 'solaris', name: 'Solaris Energy Grid', sector: 'CleanTech & Power Systems', tier: 'Core Engineering', tagline: 'Renewable Infrastructure' },
  { id: 'northstar', name: 'Northstar Advisory', sector: 'Strategy & Digital Transformation', tier: 'Consulting', tagline: 'Management Consulting' },
  { id: 'vanguard-aero', name: 'Vanguard Mobility', sector: 'EV Powertrains & Aero', tier: 'Core Engineering', tagline: 'Next-Gen Mobility' },
  { id: 'helix-data', name: 'Helix Analytics', sector: 'Enterprise Data Platforms', tier: 'Enterprise Tech', tagline: 'Applied Machine Learning' },
];

export const ACCREDITATION_MILESTONES = [
  {
    year: '1998',
    title: 'Foundation of Crea College',
    description: 'Established with three founding engineering disciplines and an inaugural cohort of 180 students.',
  },
  {
    year: '2008',
    title: 'Postgraduate & Doctoral Recognition',
    description: 'Granted recognized Ph.D. research center status and launched M.Tech and MBA programs.',
  },
  {
    year: '2016',
    title: 'Academic Autonomy Conferred',
    description: 'Awarded UGC Autonomous Status, enabling bespoke industry-integrated curricula and flexible credits.',
  },
  {
    year: '2022',
    title: 'NAAC A+ & NBA Tier-I Accreditation',
    description: 'Recognized among top regional institutions with NAAC A+ (CGPA 3.56/4.0) and NBA accreditation.',
  },
  {
    year: '2025',
    title: 'Crea Innovation & Deep-Tech Tower',
    description: 'Inaugurated a 65,000 sq. ft. multidisciplinary research hub housing 12 Centers of Excellence.',
  },
];
