export interface NewsEventItem {
  slug: string;
  title: string;
  type: 'News' | 'Event' | 'Research Spotlight' | 'Achievement';
  date: string;
  department: string;
  author: string;
  venue?: string;
  time?: string;
  image: string;
  summary: string;
  content: string[];
  highlights: string[];
}

export interface NoticeCircular {
  id: string;
  refNo: string;
  title: string;
  category: 'Academic' | 'Examinations' | 'Admissions' | 'Scholarships' | 'Placements';
  date: string;
  issuedBy: string;
  priority: 'Urgent' | 'Important' | 'Standard';
  summary: string;
}

export interface DownloadResource {
  id: string;
  title: string;
  category: 'Prospectus & Brochures' | 'Academic Calendars' | 'Syllabi & Curriculum' | 'Forms & Affidavits';
  fileType: string;
  fileSize: string;
  updated: string;
  description: string;
  documentBody: string;
}

export interface AlumniProfile {
  name: string;
  batch: string;
  degree: string;
  role: string;
  organization: string;
  location: string;
  initials: string;
  story: string;
}

export const NEWS_AND_EVENTS: NewsEventItem[] = [
  {
    slug: 'crea-launches-sovereign-ai-and-vlsi-research-tower',
    title: 'Crea College Inaugurates ₹18 Crore Sovereign AI & Semiconductor Research Wing',
    type: 'News',
    date: '28 November 2026',
    department: 'Computer Engineering & ENTC',
    author: 'Office of Institutional Communications',
    image: '/images/computer-lab.jpg',
    summary:
      'Equipped with multi-GPU training clusters and Cadence/Synopsys ASIC tape-out seats, the new wing expands undergraduate and doctoral research capacity by 40%.',
    content: [
      'Crea College formally inaugurated its 18,000 sq. ft. Sovereign AI & Semiconductor Design Wing on Friday in the presence of industry fellows, alumni researchers, and academic board members.',
      'The new facility integrates an on-premise multi-GPU compute cluster dedicated to healthcare and multilingual Indic AI models alongside a 60-seat VLSI RTL-to-GDSII verification studio supported under national semiconductor manpower initiatives.',
      'Speaking at the dedication ceremony, Principal Prof. (Dr.) Meera Deshmukh emphasized that undergraduate scholars will gain direct mentored access to these resources beginning in their fourth semester.',
    ],
    highlights: [
      '120 petaFLOPS FP8 AI training capacity for faculty and student fellows',
      'Direct fabrication pipeline for student-designed RISC-V & sensor ASICs',
      'Open to interdisciplinary research teams across all seven departments',
    ],
  },
  {
    slug: 'annual-convocation-and-founders-symposium-2027',
    title: '28th Annual Convocation & Institutional Founders’ Symposium',
    type: 'Event',
    date: '24 January 2027',
    department: 'Institute-Wide',
    author: 'Office of the Registrar',
    venue: 'Chanakya Convocation Auditorium, Main Campus',
    time: '9:30 AM – 4:30 PM IST',
    image: '/images/auditorium.jpg',
    summary:
      'Celebrating the graduating Class of 2026 with Gold Medal honors, distinguished alumni addresses, and the Chancellor’s Research Showcase.',
    content: [
      'Crea College cordially invites graduating scholars, parents, faculty, and alumni to the 28th Annual Convocation ceremony hosted at the Chanakya Convocation Auditorium.',
      'More than 940 undergraduate, postgraduate, and doctoral scholars will receive their degrees and academic honors. The morning convocation will be followed by an afternoon Research & Capstone Exhibition in the Innovation Centre.',
      'Graduating students must complete gown registration and academic clearance via the Registrar’s portal on or before 10 January 2027.',
    ],
    highlights: [
      'Keynote Address by Chief Guest from the National Science Advisory Board',
      'Presentation of Chancellor’s Gold Medal & Best Doctoral Thesis Awards',
      'Live broadcast link for international families and alumni chapters',
    ],
  },
  {
    slug: 'createch-national-hackathon-and-innovation-conclave',
    title: 'CreaTech 2027: 36-Hour National Engineering & Sustainability Hackathon',
    type: 'Event',
    date: '14–15 February 2027',
    department: 'Crea Innovation Centre & ACM Chapter',
    author: 'Dean of Innovation Office',
    venue: 'Crea Innovation & Prototyping Centre',
    time: 'Starts 8:00 AM (14 Feb) – Finale 6:00 PM (15 Feb)',
    image: '/images/innovation-centre.jpg',
    summary:
      'Over 80 student teams from 45 universities compete on ClimateTech, Accessible Healthcare, and Autonomous Robotics tracks with ₹6 Lakhs in grants.',
    content: [
      'Registrations are open for CreaTech 2027, Crea College’s flagship 36-hour buildathon bringing together software engineers, embedded hardware makers, and product designers.',
      'Participants will receive round-the-clock access to 3D printers, GPU sandboxes, and mentorship from 25 visiting engineers and venture founders.',
      'Top three winning prototypes automatically qualify for pre-incubation stipends inside the Crea Venture Studio.',
    ],
    highlights: [
      '₹6,00,000 total prize and prototype micro-grant pool',
      '4 Problem Tracks: MedTech AI, Clean Grid, Autonomous Mobility & Civic FinTech',
      'Direct fast-track internship interviews with 8 partner engineering firms',
    ],
  },
  {
    slug: 'meity-grant-awarded-for-wearable-ecg-neuromorphic-chip',
    title: 'ENTC & Computer Engineering Team Awarded ₹92 Lakh National Chip-Design Grant',
    type: 'Research Spotlight',
    date: '12 November 2026',
    department: 'Electronics & Telecommunication',
    author: 'Research & Development Cell',
    image: '/images/computer-lab.jpg',
    summary:
      'Dr. Arvind Narayanrao and Dr. Ananya Chatterjee receive multi-year funding to build ultra-low-power neuromorphic cardiac arrhythmia chips.',
    content: [
      'A joint research team led by Prof. (Dr.) Arvind Narayanrao and Dr. Ananya Chatterjee has secured a ₹92 Lakh grant to design and fabricate an ultra-low-power neuromorphic ASIC for continuous wearable ECG anomaly detection.',
      'Unlike cloud-reliant wearables, the Crea-designed chip executes spiking neural inference locally under 400 microwatts, enabling multi-week battery autonomy for rural cardiac screening.',
    ],
    highlights: [
      'Supports 4 M.Tech fellows and 6 undergraduate research interns',
      'Clinical validation partnership with Regional Cardiac Care Institute',
      'Target 65nm silicon tape-out scheduled for Q4 2027',
    ],
  },
  {
    slug: 'sae-baja-electric-atv-national-podium',
    title: 'Crea Motorsport Electric All-Terrain Vehicle Secures National Podium',
    type: 'Achievement',
    date: '19 October 2026',
    department: 'Mechanical Engineering',
    author: 'Student Affairs & SAE Chapter',
    image: '/images/innovation-centre.jpg',
    summary:
      'The 28-member student engineering team ranked 3rd Overall and 1st in Engineering Design among 110 competing engineering colleges.',
    content: [
      'Built entirely inside Crea College’s Centre for Robotics & Mechatronics over nine months, the team’s lightweight chromoly-frame electric ATV passed rigorous endurance, gradient climb, and suspension tests.',
      'Judges commended the team’s custom thermal battery enclosure and regenerative braking telemetry unit.',
    ],
    highlights: [
      '1st Place Nationally in Engineering Design Evaluation',
      '2nd Place in Acceleration & Maneuverability Events',
      '14% lighter chassis architecture compared to previous season',
    ],
  },
  {
    slug: 'international-conference-on-resilient-infrastructure',
    title: 'International Symposium on Green Concrete & Resilient Urban Infrastructure',
    type: 'Event',
    date: '06–07 March 2027',
    department: 'Civil Engineering',
    author: 'Department of Civil Engineering',
    venue: 'Executive Lecture Theater & Heavy Structures Hall',
    time: '9:00 AM – 5:00 PM IST',
    image: '/images/library.jpg',
    summary:
      'Call for papers and practitioner panels exploring low-carbon geopolymer concretes, urban flood digital twins, and seismic retrofitting.',
    content: [
      'The Department of Civil Engineering invites researchers, structural consultants, and municipal planners to the 2027 International Symposium on Climate-Resilient Urban Infrastructure.',
      'Selected peer-reviewed manuscripts will be published in indexed conference proceedings, alongside live demonstrations on our 2000 kN Universal Testing Machine.',
    ],
    highlights: [
      'Keynote addresses by urban resilience scholars from TU Delft and IIT Roorkee',
      'Live NABL lab demonstration on ultrasonic non-destructive bridge health monitoring',
    ],
  },
];

export const NOTICES_CIRCULARS: NoticeCircular[] = [
  {
    id: 'n-01',
    refNo: 'CREA/REG/2026-27/114',
    title: 'Academic Calendar & Odd-to-Even Semester Registration Schedule (AY 2026–27)',
    category: 'Academic',
    date: '01 Dec 2026',
    issuedBy: 'Office of the Dean (Academics)',
    priority: 'Important',
    summary: 'Course elective registration window for Even Semester opens 14 Dec 2026 via the Student ERP Portal.',
  },
  {
    id: 'n-02',
    refNo: 'CREA/ADM/2027/008',
    title: 'Notification: Admissions Open for B.Tech, BBA, M.Tech, MBA & Ph.D. (2027–28)',
    category: 'Admissions',
    date: '30 Nov 2026',
    issuedBy: 'Directorate of Admissions',
    priority: 'Urgent',
    summary: 'Applications invited online. Early Merit Scholarship consideration closes 15 March 2027.',
  },
  {
    id: 'n-03',
    refNo: 'CREA/COE/2026/089',
    title: 'End-Semester Theory & Practical Examination Timetable – December 2026 Session',
    category: 'Examinations',
    date: '25 Nov 2026',
    issuedBy: 'Controller of Examinations',
    priority: 'Urgent',
    summary: 'Hall tickets available for download from 05 Dec 2026 after library & laboratory no-dues clearance.',
  },
  {
    id: 'n-04',
    refNo: 'CREA/SCH/2026/042',
    title: 'Applications Invited for Crea Endowment Merit-cum-Means Scholarship Renewal',
    category: 'Scholarships',
    date: '21 Nov 2026',
    issuedBy: 'Student Welfare & Scholarship Cell',
    priority: 'Important',
    summary: 'Continuing recipients with CGPA >= 8.0 must submit renewal transcripts before 20 Dec 2026.',
  },
  {
    id: 'n-05',
    refNo: 'CREA/TPO/2026/172',
    title: 'Pre-Placement Orientation & Summer Internship Portal Registration (2028 Cohort)',
    category: 'Placements',
    date: '18 Nov 2026',
    issuedBy: 'Training & Placement Cell',
    priority: 'Standard',
    summary: 'Third-year B.Tech and first-year MBA students must verify resumes and coding profiles by 28 Dec 2026.',
  },
  {
    id: 'n-06',
    refNo: 'CREA/LIB/2026/019',
    title: 'Extended 24/7 Central Library Access During Winter Examination Period',
    category: 'Academic',
    date: '14 Nov 2026',
    issuedBy: 'Vikram Sarabhai Central Library',
    priority: 'Standard',
    summary: 'Reading Atrium Levels 1 & 2 remain open round-the-clock from 01 Dec to 24 Dec 2026 with night shuttle service.',
  },
  {
    id: 'n-07',
    refNo: 'CREA/REG/2026/103',
    title: 'Call for Applications: Crea Undergraduate Proof-of-Concept Seed Grant (Spring Cycle)',
    category: 'Academic',
    date: '09 Nov 2026',
    issuedBy: 'Dean of Research & Innovation',
    priority: 'Standard',
    summary: 'Student teams may propose hardware or software prototypes for micro-grants up to ₹1,50,000.',
  },
  {
    id: 'n-08',
    refNo: 'CREA/COE/2026/076',
    title: 'Guidelines for Re-Evaluation & Photocopy Inspection of Answer Scripts',
    category: 'Examinations',
    date: '02 Nov 2026',
    issuedBy: 'Controller of Examinations',
    priority: 'Standard',
    summary: 'Online grievance and photocopy requests accepted within 7 working days of result declaration.',
  },
];

export const DOWNLOAD_RESOURCES: DownloadResource[] = [
  {
    id: 'dl-prospectus',
    title: 'Crea College Institutional Prospectus 2027–28',
    category: 'Prospectus & Brochures',
    fileType: 'Official Brochure (TXT/Print)',
    fileSize: '4.2 MB (Print Ready)',
    updated: 'December 2026',
    description: 'Comprehensive overview of academic schools, departments, campus life, scholarships, and admission pathways.',
    documentBody: `CREA COLLEGE — OFFICIAL INSTITUTIONAL PROSPECTUS (2027–28)
====================================================================
"Building Knowledge. Creating Opportunities. Shaping Futures."
NAAC A+ Accredited • NBA Tier-I • UGC Autonomous Institution

1. OVERVIEW
Established in 1998, Crea College offers Undergraduate (B.Tech, BBA), Postgraduate (M.Tech, MBA, M.Sc.), and Doctoral (Ph.D.) programs across seven departments.

2. DEPARTMENTS
- Computer Engineering (COMP)
- Information Technology (IT)
- Mechanical Engineering (MECH)
- Civil Engineering (CIVIL)
- Electronics & Telecommunication (ENTC)
- Management Studies (MGMT)
- Science & Humanities (SCIH)

3. ADMISSIONS CONTACT
Crea Knowledge Campus, Sector 14, Academic Avenue, Pune – 411045
Email: admissions@creacollege.edu.in | Tel: +91 (020) 2748 9150
`,
  },
  {
    id: 'dl-calendar',
    title: 'Academic Calendar 2026–27 (All UG, PG & Ph.D. Programs)',
    category: 'Academic Calendars',
    fileType: 'Official Circular',
    fileSize: '640 KB',
    updated: 'November 2026',
    description: 'Semester commencement dates, continuous assessment windows, convocation, and examination schedules.',
    documentBody: `CREA COLLEGE — ACADEMIC CALENDAR 2026–27
====================================================================
ODD SEMESTER: 03 August 2026 – 22 December 2026
EVEN SEMESTER: 04 January 2027 – 22 May 2027
CONVOCATION: 24 January 2027
TECH HACKATHON (CREATECH): 14–15 February 2027
SUMMER INTERNSHIP TERM: 01 June 2027 – 25 July 2027
`,
  },
  {
    id: 'dl-btech-syllabus',
    title: 'B.Tech Autonomous Curriculum & NEP Credit Structure (R-2026)',
    category: 'Syllabi & Curriculum',
    fileType: 'Curriculum Handbook',
    fileSize: '2.8 MB',
    updated: 'October 2026',
    description: '160-credit B.Tech framework detailing core courses, Honors/Minor tracks, and 6-month senior capstone.',
    documentBody: `CREA COLLEGE — B.TECH AUTONOMOUS CURRICULUM STRUCTURE (R-2026)
====================================================================
Total Credits Required: 160 Credits (180 Credits with Honors/Minor)
- Foundational Sciences & Mathematics: 24 Credits
- Engineering Core & Studio Labs: 68 Credits
- Departmental Electives: 24 Credits
- Open & Multidisciplinary Electives: 12 Credits
- Humanities, Ethics & Management: 12 Credits
- Internships & Senior Capstone Project: 20 Credits
`,
  },
  {
    id: 'dl-mba-brochure',
    title: 'MBA & BBA (Honors) Management Admissions Information Bulletin',
    category: 'Prospectus & Brochures',
    fileType: 'Program Bulletin',
    fileSize: '1.9 MB',
    updated: 'November 2026',
    description: 'Specialization tracks in Quantitative Finance, Business Analytics, Operations, and Technology Management.',
    documentBody: `CREA SCHOOL OF MANAGEMENT & LEADERSHIP — ADMISSIONS BULLETIN
====================================================================
Programs: BBA (Honors) [60 Seats] | MBA [120 Seats] | Ph.D. Management
Specializations: Business Analytics, Quantitative Finance, Operations & Supply Chain, Tech Product Management.
Facilities: Bloomberg & Quantitative Finance Terminal Room, Case Study Amphitheater.
`,
  },
  {
    id: 'dl-fee-policy',
    title: 'Approved Fee Structure, Refund Policy & Scholarship Guidelines 2027–28',
    category: 'Forms & Affidavits',
    fileType: 'Statutory Schedule',
    fileSize: '510 KB',
    updated: 'December 2026',
    description: 'Itemized tuition, laboratory fees, hostel charges, and UGC-compliant fee refund rules.',
    documentBody: `CREA COLLEGE — FEE STRUCTURE & SCHOLARSHIP POLICY (2027–28)
====================================================================
- B.Tech Annual Total: ₹1,90,000
- BBA (Honors) Annual Total: ₹1,30,000
- M.Tech Annual Total: ₹1,43,000
- MBA Annual Total: ₹2,35,000
- M.Sc. Annual Total: ₹84,000
Scholarships: Up to 100% Tuition Waiver under Crea Scholars Endowment Grant.
`,
  },
  {
    id: 'dl-hostel-form',
    title: 'Residential Hostel Application & Medical Declaration Form',
    category: 'Forms & Affidavits',
    fileType: 'Application Form',
    fileSize: '420 KB',
    updated: 'November 2026',
    description: 'Required residential admission packet for first-year and continuing hostel scholars.',
    documentBody: `CREA COLLEGE — RESIDENTIAL HOSTEL APPLICATION FORM
====================================================================
Applicant Name: ___________________________
Program & Admission ID: ___________________
Room Preference: [ ] Twin Sharing (₹76,000/yr)  [ ] Single Room (₹94,000/yr)
Emergency Contact & Medical Notes: ____________________________________
Submit at Student Housing Office or upload via Admissions Portal.
`,
  },
  {
    id: 'dl-research-handbook',
    title: 'Doctoral (Ph.D.) Ordinance & Seed Grant Application Guidelines',
    category: 'Syllabi & Curriculum',
    fileType: 'Research Ordinance',
    fileSize: '1.1 MB',
    updated: 'September 2026',
    description: 'Regulations covering CRET admission, coursework credits, fellowship stipends, and patent filing.',
    documentBody: `CREA COLLEGE — DOCTORAL RESEARCH & SEED GRANT GUIDELINES
====================================================================
Full-time Ph.D. Institutional Fellowship: ₹37,000 (Years 1–2) / ₹42,000 (Years 3–5).
International Conference Travel Support: Up to ₹1,20,000 per scholar.
Patent Filing Fee Coverage: 100% borne by Crea IP Facilitation Cell.
`,
  },
];

export const ALUMNI_STORIES: AlumniProfile[] = [
  {
    name: 'Dr. Kavya Subramanian',
    batch: 'Class of 2009',
    degree: 'B.Tech Computer Engineering',
    role: 'Principal AI Architect',
    organization: 'Helix Research Labs',
    location: 'Bengaluru & Zurich',
    initials: 'KS',
    story:
      'My undergraduate thesis on compiler optimization at Crea sparked a lifelong love for systems research, leading to a doctorate in Switzerland and now mentoring 40+ engineers.',
  },
  {
    name: 'Rohan Deshmukh',
    batch: 'Class of 2013',
    degree: 'B.Tech Mechanical Engineering',
    role: 'Co-Founder & CTO',
    organization: 'VoltGrid Clean Mobility',
    location: 'Pune, India',
    initials: 'RD',
    story:
      'What began in Crea’s Innovation Centre workshop as a student solar-kart prototype grew into a Series-B electric fleet powertrain venture employing 18 Crea alumni.',
  },
  {
    name: 'Anjali Menon',
    batch: 'Class of 2016',
    degree: 'MBA Strategy & Operations',
    role: 'Vice President, Digital Infrastructure',
    organization: 'Northstar Advisory',
    location: 'Singapore',
    initials: 'AM',
    story:
      'Studying management inside a deeply engineering-driven campus gave me a rare fluency across product teams and boardroom strategy.',
  },
  {
    name: 'Vikramjit Singh',
    batch: 'Class of 2011',
    degree: 'B.Tech Civil Engineering',
    role: 'Lead Bridge Structural Specialist',
    organization: 'Metro Rail Transit Authority',
    location: 'New Delhi, India',
    initials: 'VS',
    story:
      'Hours spent testing full-scale beams in Crea’s Heavy Structures Hall gave me the practical confidence to oversee elevated urban transit corridors.',
  },
];

export const ALUMNI_CHAPTERS = [
  { city: 'Pune (Home Campus Chapter)', members: '6,400+ Alumni', lead: 'Rohan Deshmukh (’13)', meetups: 'Quarterly Campus Homecoming' },
  { city: 'Bengaluru Tech Chapter', members: '3,800+ Alumni', lead: 'Dr. Kavya Subramanian (’09)', meetups: 'Bi-Monthly Founder & Tech Salons' },
  { city: 'Mumbai & Western Corridor', members: '2,900+ Alumni', lead: 'Nikhil Patankar (’12)', meetups: 'Annual Finance & Infra Roundtable' },
  { city: 'North America (Bay Area & NY)', members: '1,450+ Alumni', lead: 'Shreya Kulkarni (’14)', meetups: 'Annual Fall Mentor Summit' },
  { city: 'Europe & UK Chapter', members: '680+ Alumni', lead: 'Arjun Verma (’15)', meetups: 'Spring Research & Career Mixer' },
];
