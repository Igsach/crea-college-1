export interface CampusFacility {
  id: string;
  name: string;
  category: 'Academic' | 'Research' | 'Residential & Dining' | 'Athletics & Arts';
  areaOrCapacity: string;
  timings: string;
  image: string;
  summary: string;
  highlights: string[];
}

export interface StudentClub {
  name: string;
  category: 'Technical' | 'Cultural & Arts' | 'Social & Leadership' | 'Sports';
  members: string;
  advisor: string;
  description: string;
  flagshipEvent: string;
}

export interface ResearchCenter {
  name: string;
  leadDepartment: string;
  focus: string;
  funding: string;
  patents: number;
  summary: string;
}

export const CAMPUS_FACILITIES: CampusFacility[] = [
  {
    id: 'library',
    name: 'Vikram Sarabhai Central Library',
    category: 'Academic',
    areaOrCapacity: '42,000 sq. ft. • 650 Reading Seats',
    timings: '8:00 AM – 11:00 PM (24/7 during Examinations)',
    image: '/images/library.jpg',
    summary:
      'A three-level sunlit atrium housing 98,000+ print volumes, IEEE/ACM/Springer digital subscriptions, quiet study carrels, and collaborative media pods.',
    highlights: [
      'Access to 18,000+ peer-reviewed e-journals and NPTEL archival servers',
      'RFID self-checkout kiosks and remote institutional VPN access',
      'Dedicated Doctoral Reading Room and Rare Reference Archive',
    ],
  },
  {
    id: 'computer-labs',
    name: 'Computing & AI Research Laboratories',
    category: 'Research',
    areaOrCapacity: '17 Dedicated Labs • 950+ High-Spec Workstations',
    timings: '8:30 AM – 9:00 PM (Extended Scholar Access)',
    image: '/images/computer-lab.jpg',
    summary:
      'Enterprise-grade computing clusters equipped with multi-GPU deep learning servers, isolated cybersecurity ranges, and Cadence/Synopsys EDA suites.',
    highlights: [
      '10 Gbps redundant campus fiber backbone with Wi-Fi 6E coverage',
      'On-premise Kubernetes & DGX-class GPU compute cluster',
      'Dual-4K ergonomic workstations across glass-walled collaboration bays',
    ],
  },
  {
    id: 'innovation-centre',
    name: 'Crea Innovation & Prototyping Centre',
    category: 'Research',
    areaOrCapacity: '18,500 sq. ft. • 12 Incubated Student Ventures',
    timings: '24/7 Maker Access for Registered Teams',
    image: '/images/innovation-centre.jpg',
    summary:
      'An interdisciplinary hardware and software makerspace enabling students to move from CAD sketches to working prototypes, patents, and seed-funded startups.',
    highlights: [
      'Metal & SLA 3D printers, laser cutters, PCB milling, and 6-axis cobots',
      'Annual ₹50 Lakh Crea Proof-of-Concept Seed Grant pool',
      'In-house Intellectual Property & Patent Filing Facilitation Cell',
    ],
  },
  {
    id: 'auditorium',
    name: 'Chanakya Convocation Auditorium',
    category: 'Academic',
    areaOrCapacity: '1,100-Seat Acoustic Hall + 3 Seminar Amphitheaters',
    timings: 'Events & Academic Conclaves',
    image: '/images/auditorium.jpg',
    summary:
      'Architecturally engineered acoustic auditorium with oak paneling, 4K laser projection, Dolby concert acoustics, and live global broadcast infrastructure.',
    highlights: [
      'Hosts international symposia, annual convocations, and cultural festivals',
      'Simultaneous translation booths and hybrid conference streaming',
      'Adjacent 250-seat Executive Lecture Theater for industry dialogues',
    ],
  },
  {
    id: 'sports',
    name: 'Athletics Complex & Sports Grounds',
    category: 'Athletics & Arts',
    areaOrCapacity: '8.5 Acres • Indoor Pavilion & Olympic Track',
    timings: '6:00 AM – 9:30 PM Daily',
    image: '/images/hero-campus.jpg',
    summary:
      'Comprehensive indoor and outdoor sporting infrastructure nurturing varsity athletes alongside daily campus fitness and wellness.',
    highlights: [
      'Floodlit cricket & football turf, 400m synthetic athletics track',
      'Indoor wooden-court badminton, basketball, squash & table tennis arena',
      'Certified strength & conditioning gymnasium and yoga pavilion',
    ],
  },
  {
    id: 'cafeteria',
    name: 'The Quadrangle Dining & Student Commons',
    category: 'Residential & Dining',
    areaOrCapacity: '550-Seat Dining Hall + Garden Espresso Pavilion',
    timings: '7:30 AM – 10:30 PM Daily',
    image: '/images/hero-campus.jpg',
    summary:
      'Hygienic, nutritionist-planned multi-cuisine dining commons featuring indoor-outdoor seating overlooking the central campus lawns.',
    highlights: [
      'FSSAI Grade-A certified central kitchen with zero-plastic packaging',
      'Regional, continental, and dedicated wellness/millet counters',
      'Evening study café with high-speed Wi-Fi and acoustic booth seating',
    ],
  },
  {
    id: 'hostel',
    name: 'Residential Halls & Scholar Hostels',
    category: 'Residential & Dining',
    areaOrCapacity: '1,650 Beds • Separate Men’s & Women’s Residences',
    timings: '24/7 Warden Supervision & Medical Support',
    image: '/images/hero-campus.jpg',
    summary:
      'Thoughtfully designed residential halls fostering lifelong friendships, quiet academic focus, and safe community living right inside the campus perimeter.',
    highlights: [
      'Single and twin-sharing furnished rooms with balconies and study desks',
      '24/7 solar-heated water, laundry rooms, reading lounges & medical bay',
      'Faculty residential mentors living on campus for academic guidance',
    ],
  },
  {
    id: 'transportation',
    name: 'Campus Shuttle & Fleet Network',
    category: 'Residential & Dining',
    areaOrCapacity: '24 GPS-Tracked Electric & AC Coaches',
    timings: '6:45 AM – 8:00 PM Across 18 City Corridors',
    timingsDetail: '',
    image: '/images/hero-campus.jpg',
    summary:
      'Punctual, zero-hassle commuter transit connecting Crea College with major rail hubs, metro stations, and residential neighborhoods across the city.',
    highlights: [
      'Live GPS bus-tracking app for students and parents',
      '18 dedicated morning and evening routes + late-evening library shuttle',
      'Transitioning fleet with electric campus buggies for intra-campus mobility',
    ],
  },
  {
    id: 'clubs-hub',
    name: 'Student Activity & Cultural Hub',
    category: 'Athletics & Arts',
    areaOrCapacity: '14 Studio Rooms • 34 Active Student Organizations',
    timings: '9:00 AM – 9:30 PM Daily',
    image: '/images/auditorium.jpg',
    summary:
      'Dedicated rehearsal rooms, robotics team garages, photography darkrooms, and student council chambers powering vibrant campus culture.',
    highlights: [
      'Acoustic music practice rooms, fine arts studio & black-box theater',
      'Formula & SAE BAJA mechanical vehicle fabrication bay',
      'Student Editorial Press & Campus Radio Broadcast Studio',
    ],
  },
] as CampusFacility[];

export const STUDENT_CLUBS: StudentClub[] = [
  {
    name: 'Crea ACM & Competitive Coding Guild',
    category: 'Technical',
    members: '420+ Members',
    advisor: 'Prof. Tanvi Deshpande',
    description: 'Weekly algorithmic problem-solving sessions, system design bootcamps, and ICPC training.',
    flagshipEvent: 'CreaCode 36-Hour National Hackathon',
  },
  {
    name: 'Crea Robotics & Autonomous Systems Society',
    category: 'Technical',
    members: '210+ Members',
    advisor: 'Dr. Rohan Malhotra',
    description: 'Builds autonomous rovers, drones, and industrial cobots for national robotics competitions.',
    flagshipEvent: 'RoboVista Autonomous Challenge',
  },
  {
    name: 'IEEE & Semiconductor Interest Group',
    category: 'Technical',
    members: '280+ Members',
    advisor: 'Dr. Shalini Menon',
    description: 'Hands-on PCB soldering clinics, RISC-V FPGA workshops, and research paper reading circles.',
    flagshipEvent: 'Silicon Frontiers Symposium',
  },
  {
    name: 'Crea SAE Motorsport Team',
    category: 'Technical',
    members: '85+ Builders',
    advisor: 'Dr. Harishchandra Patil',
    description: 'Designs, welds, and races electric all-terrain and formula-style student vehicles.',
    flagshipEvent: 'Annual Vehicle Rollout & Track Day',
  },
  {
    name: 'Aarohan Performing Arts & Theatre Ensemble',
    category: 'Cultural & Arts',
    members: '190+ Artists',
    advisor: 'Dr. Eleanor Fernandes',
    description: 'Classical music, contemporary choir, street theatre, and annual dramatic productions.',
    flagshipEvent: 'Aarohan Cultural Fest (3-Day Annual Showcase)',
  },
  {
    name: 'Lumina Photography & Film Society',
    category: 'Cultural & Arts',
    members: '140+ Creators',
    advisor: 'Prof. Aditi Verma',
    description: 'Documentary filmmaking, architectural photography walks, and campus cinema curation.',
    flagshipEvent: 'Frames of Crea Short-Film Festival',
  },
  {
    name: 'Crea Entrepreneurship & Venture Cell (E-Cell)',
    category: 'Social & Leadership',
    members: '310+ Members',
    advisor: 'Prof. Ashwin Bhatia',
    description: 'Connects student founders with alumni angel mentors, pitch clinics, and seed funding.',
    flagshipEvent: 'Founder’s Summit & Demo Day',
  },
  {
    name: 'National Service Scheme (NSS) & Eco-Brigade',
    category: 'Social & Leadership',
    members: '350+ Volunteers',
    advisor: 'Dr. Nikhil Deshpande',
    description: 'Leads rural STEM literacy camps, blood donation drives, and campus zero-waste sustainability.',
    flagshipEvent: 'Annual Rural Education & Clean-Tech Camp',
  },
];

export const RESEARCH_CENTERS: ResearchCenter[] = [
  {
    name: 'Centre for Trustworthy AI & High-Performance Computing',
    leadDepartment: 'Computer Engineering',
    focus: 'Federated clinical AI, multilingual speech models, and verifiable machine learning.',
    funding: '₹2.4 Crore (DST, SERB & Industry)',
    patents: 9,
    summary: 'Operates on-premise multi-GPU compute nodes supporting 18 doctoral and 45 postgraduate fellows.',
  },
  {
    name: 'Centre for VLSI, Neuromorphic Silicon & 6G Systems',
    leadDepartment: 'Electronics & Telecommunication',
    focus: 'Edge AI ASIC accelerators, RISC-V SoCs, and millimeter-wave RIS antennas.',
    funding: '₹1.9 Crore (MeitY C2S & SERB)',
    patents: 7,
    summary: 'Completed three student-faculty multi-project wafer tape-outs at 180nm and 65nm nodes.',
  },
  {
    name: 'Centre for Sustainable Mobility & Precision Robotics',
    leadDepartment: 'Mechanical Engineering',
    focus: 'EV battery thermal control, collaborative robotics, and metal additive fabrication.',
    funding: '₹1.6 Crore (ARDB & Automotive Partners)',
    patents: 11,
    summary: 'Houses full chassis dynamometers, battery calorimeters, and flexible cobot manufacturing cells.',
  },
  {
    name: 'Centre for Climate-Resilient Urban Infrastructure',
    leadDepartment: 'Civil Engineering',
    focus: 'Carbon-negative geopolymer concretes, urban flood digital twins, and seismic retrofitting.',
    funding: '₹1.1 Crore (MoHUA & State Boards)',
    patents: 5,
    summary: 'NABL-accredited heavy structural testing hall providing consultancy for civic bridges and metro corridors.',
  },
];
