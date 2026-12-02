export interface LabFacility {
  name: string;
  area: string;
  capacity: string;
  equipment: string[];
  description: string;
}

export interface ResearchProject {
  title: string;
  agency: string;
  grant: string;
  status: 'Ongoing' | 'Completed';
  lead: string;
}

export interface DepartmentEvent {
  title: string;
  date: string;
  type: string;
  summary: string;
}

export interface Department {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  school: string;
  established: string;
  tagline: string;
  image: string;
  overview: string;
  vision: string;
  mission: string[];
  hod: {
    name: string;
    designation: string;
    qualifications: string;
    email: string;
    office: string;
    initials: string;
    message: string;
  };
  stats: {
    facultyCount: number;
    phdFaculty: number;
    labsCount: number;
    publications: string;
    studentIntake: string;
  };
  programsOffered: {
    name: string;
    degree: string;
    duration: string;
    intake: string;
  }[];
  labs: LabFacility[];
  projects: ResearchProject[];
  eventsAndAchievements: DepartmentEvent[];
}

export const DEPARTMENTS: Department[] = [
  {
    slug: 'computer-engineering',
    code: 'COMP',
    name: 'Computer Engineering',
    shortName: 'Computer Engg.',
    school: 'School of Computing & Informatics',
    established: '1998',
    tagline: 'Advancing systems architecture, artificial intelligence, and trustworthy computing.',
    image: '/images/computer-lab.jpg',
    overview:
      'The Department of Computer Engineering is Crea College’s flagship academic unit, integrating rigorous theoretical computer science with large-scale systems engineering. Students engage in compiler design, distributed cloud architectures, machine learning, and cybersecurity from their sophomore year through studio-based laboratories.',
    vision:
      'To be a nationally recognized center of excellence in computer engineering education, foundational AI research, and ethical software systems.',
    mission: [
      'Deliver an industry-benchmarked curriculum combining algorithmic rigor with hands-on systems engineering.',
      'Foster interdisciplinary research across Machine Intelligence, High-Performance Computing, and Zero-Trust Security.',
      'Cultivate engineering leaders capable of building resilient, inclusive, and sustainable digital infrastructure.',
    ],
    hod: {
      name: 'Prof. (Dr.) Rajeshwar Iyer',
      designation: 'Professor & Head of Department',
      qualifications: 'Ph.D. (IIT Delhi), M.Tech (IIT Roorkee), 21 Years Experience',
      email: 'hod.comp@creacollege.edu.in',
      office: 'Block A, Level 3, Room 302',
      initials: 'RI',
      message:
        'Computing is no longer an isolated discipline—it is the language through which modern science, medicine, and commerce operate. Our department trains students not merely to use frameworks, but to invent the next generation of computing abstractions.',
    },
    stats: {
      facultyCount: 44,
      phdFaculty: 32,
      labsCount: 10,
      publications: '420+ Indexed Papers',
      studentIntake: '180 UG / 36 PG',
    },
    programsOffered: [
      { name: 'B.Tech in Computer Engineering', degree: 'Undergraduate', duration: '4 Years', intake: '180 Seats' },
      { name: 'B.Tech (Honors) in Artificial Intelligence & Machine Learning', degree: 'Undergraduate Honors', duration: '4 Years', intake: '60 Seats' },
      { name: 'M.Tech in Distributed Systems & AI', degree: 'Postgraduate', duration: '2 Years', intake: '36 Seats' },
      { name: 'Ph.D. in Computer Science & Engineering', degree: 'Doctoral', duration: '3–5 Years', intake: 'Research Scholars' },
    ],
    labs: [
      {
        name: 'NVIDIA & High-Performance AI Research Lab',
        area: '2,400 sq. ft.',
        capacity: '60 Workstations',
        equipment: ['DGX-class Multi-GPU Cluster', 'Dual-4K CUDA Workstations', '100GbE InfiniBand Fabric'],
        description: 'Dedicated to deep learning model training, computer vision, and foundation model fine-tuning.',
      },
      {
        name: 'Systems, Compilers & Cybersecurity Range',
        area: '1,950 sq. ft.',
        capacity: '64 Nodes',
        equipment: ['Isolated Cyber-Range Sandbox', 'Hardware Security Modules', 'RISC-V FPGA Dev Kits'],
        description: 'Supports OS kernel development, penetration testing simulations, and hardware-assisted cryptography.',
      },
      {
        name: 'Cloud Native & Distributed Systems Studio',
        area: '1,800 sq. ft.',
        capacity: '60 Workstations',
        equipment: ['On-Premise Kubernetes Cluster', 'Edge IoT Gateways', 'Telemetry Observability Stack'],
        description: 'Hands-on environment for microservices, DevSecOps pipelines, and fault-tolerant systems.',
      },
    ],
    projects: [
      {
        title: 'Federated Clinical Imaging Diagnostics for Rural Primary Health Centers',
        agency: 'Department of Science & Technology (DST)',
        grant: '₹68.5 Lakhs',
        status: 'Ongoing',
        lead: 'Dr. Rajeshwar Iyer & Dr. Neha Patwardhan',
      },
      {
        title: 'Lightweight Post-Quantum Cryptography for Automotive V2X Networks',
        agency: 'SERB Core Research Grant',
        grant: '₹44.2 Lakhs',
        status: 'Ongoing',
        lead: 'Dr. Sameer Gokhale',
      },
      {
        title: 'Multilingual Indic Code-Mixed Speech Corpus & ASR Engine',
        agency: 'Industry Consortium Grant',
        grant: '₹32.0 Lakhs',
        status: 'Completed',
        lead: 'Prof. Aditi Verma',
      },
    ],
    eventsAndAchievements: [
      {
        title: 'ICPC Asia West Regional Finalists',
        date: 'November 2026',
        type: 'Student Achievement',
        summary: 'Two Crea College teams ranked in the top 15 at the ICPC Asia West Regional Programming Contest.',
      },
      {
        title: 'Annual CreaTech Systems Symposium',
        date: 'January 2027',
        type: 'Academic Conference',
        summary: 'Two-day symposium featuring keynote researchers on trustworthy AI and sovereign cloud infrastructure.',
      },
      {
        title: 'Smart India Hackathon National Winners',
        date: 'September 2026',
        type: 'National Award',
        summary: 'Team "CreaKernel" won First Prize in the Ministry of Jal Shakti hardware-software problem statement.',
      },
    ],
  },
  {
    slug: 'information-technology',
    code: 'IT',
    name: 'Information Technology',
    shortName: 'Info. Technology',
    school: 'School of Computing & Informatics',
    established: '2001',
    tagline: 'Designing enterprise software architectures, data ecosystems, and human-centered platforms.',
    image: '/images/computer-lab.jpg',
    overview:
      'The Department of Information Technology emphasizes software architecture, enterprise data engineering, human-computer interaction, and cloud-scale digital products. Close partnerships with technology leaders ensure students graduate with production-grade full-stack and data literacy.',
    vision:
      'To nurture agile technologists and researchers who architect scalable, human-centric digital solutions for global enterprises and society.',
    mission: [
      'Provide experiential learning in software engineering, data analytics, and UX design.',
      'Promote open-source contribution, product entrepreneurship, and agile engineering culture.',
      'Conduct applied research in Knowledge Graphs, FinTech Platforms, and Educational Technology.',
    ],
    hod: {
      name: 'Prof. (Dr.) Sunita Narayanan',
      designation: 'Professor & Head of Department',
      qualifications: 'Ph.D. (NIT Surathkal), M.E. (Pune University), 19 Years Experience',
      email: 'hod.it@creacollege.edu.in',
      office: 'Block A, Level 4, Room 405',
      initials: 'SN',
      message:
        'Information Technology sits at the intersection of deep engineering and user empathy. Our studios encourage students to treat every line of code as an ethical commitment to reliability and clarity.',
    },
    stats: {
      facultyCount: 32,
      phdFaculty: 22,
      labsCount: 7,
      publications: '285+ Indexed Papers',
      studentIntake: '120 UG / 24 PG',
    },
    programsOffered: [
      { name: 'B.Tech in Information Technology', degree: 'Undergraduate', duration: '4 Years', intake: '120 Seats' },
      { name: 'M.Tech in Data Engineering & Cloud Architecture', degree: 'Postgraduate', duration: '2 Years', intake: '24 Seats' },
      { name: 'Ph.D. in Information Systems', degree: 'Doctoral', duration: '3–5 Years', intake: 'Research Scholars' },
    ],
    labs: [
      {
        name: 'Enterprise Cloud & DevOps Studio',
        area: '1,900 sq. ft.',
        capacity: '60 Workstations',
        equipment: ['Multi-Cloud Sandbox Accounts', 'CI/CD Pipeline Runners', 'Container Orchestration Lab'],
        description: 'Dedicated to scalable web services, infrastructure-as-code, and site reliability engineering.',
      },
      {
        name: 'Data Engineering & Visual Analytics Lab',
        area: '1,750 sq. ft.',
        capacity: '56 Workstations',
        equipment: ['Apache Spark Cluster', 'Graph Database Nodes', 'UX Eye-Tracking Rig'],
        description: 'Used for streaming analytics, enterprise BI systems, and usability testing.',
      },
    ],
    projects: [
      {
        title: 'Digital Twin Platform for Municipal Water Distribution Networks',
        agency: 'Smart City Innovation Mission',
        grant: '₹52.0 Lakhs',
        status: 'Ongoing',
        lead: 'Dr. Sunita Narayanan',
      },
      {
        title: 'Accessible Screen-Reader Mathematics Parser for Visually Impaired Learners',
        agency: 'AICTE RPS Grant',
        grant: '₹24.5 Lakhs',
        status: 'Completed',
        lead: 'Dr. Pranav Joshi',
      },
    ],
    eventsAndAchievements: [
      {
        title: 'Crea Open Source Summit',
        date: 'October 2026',
        type: 'Annual Conclave',
        summary: 'Over 600 student developers contributed pull requests to 18 civic-tech open-source repositories.',
      },
      {
        title: 'ACM Best Student Chapter Recognition',
        date: 'August 2026',
        type: 'Recognition',
        summary: 'Honored for exemplary community coding bootcamps and peer-mentorship programs.',
      },
    ],
  },
  {
    slug: 'mechanical-engineering',
    code: 'MECH',
    name: 'Mechanical Engineering',
    shortName: 'Mechanical Engg.',
    school: 'School of Core Engineering',
    established: '1998',
    tagline: 'Pioneering precision manufacturing, autonomous robotics, and sustainable thermal systems.',
    image: '/images/innovation-centre.jpg',
    overview:
      'One of Crea College’s founding departments, Mechanical Engineering integrates classical thermo-fluids, solid mechanics, and design with modern digital manufacturing, additive fabrication, EV powertrains, and mechatronics.',
    vision:
      'To lead engineering education and translational research in intelligent manufacturing, sustainable energy, and autonomous mechanical systems.',
    mission: [
      'Strengthen core competency in design, thermal engineering, materials, and automation.',
      'Integrate CAD/CAE simulation with physical prototyping inside our 12,000 sq. ft. workshops.',
      'Partner with automotive, aerospace, and clean-energy industries on live capstone engineering.',
    ],
    hod: {
      name: 'Prof. (Dr.) Harishchandra Patil',
      designation: 'Professor & Head of Department',
      qualifications: 'Ph.D. (IIT Madras), M.Tech (VNIT Nagpur), 24 Years Experience',
      email: 'hod.mech@creacollege.edu.in',
      office: 'Block B, Ground Floor, Room 104',
      initials: 'HP',
      message:
        'From electric vehicle thermal management to industrial cobots, mechanical engineers shape the physical world. Our labs put industrial-grade CNC, FEA, and robotics hardware directly in students’ hands.',
    },
    stats: {
      facultyCount: 38,
      phdFaculty: 26,
      labsCount: 9,
      publications: '360+ Indexed Papers',
      studentIntake: '120 UG / 24 PG',
    },
    programsOffered: [
      { name: 'B.Tech in Mechanical Engineering', degree: 'Undergraduate', duration: '4 Years', intake: '120 Seats' },
      { name: 'M.Tech in Robotics & Smart Manufacturing', degree: 'Postgraduate', duration: '2 Years', intake: '24 Seats' },
      { name: 'Ph.D. in Mechanical & Energy Systems', degree: 'Doctoral', duration: '3–5 Years', intake: 'Research Scholars' },
    ],
    labs: [
      {
        name: 'Centre for Robotics, Mechatronics & Additive Mfg.',
        area: '3,600 sq. ft.',
        capacity: '45 Scholars',
        equipment: ['6-Axis Industrial Cobot Arms', 'Metal & Polymer 3D Printers', '5-Axis CNC Machining Center'],
        description: 'Supports rapid hardware prototyping, kinematics validation, and flexible automation cells.',
      },
      {
        name: 'EV Powertrain & Thermal Sciences Laboratory',
        area: '2,800 sq. ft.',
        capacity: '40 Scholars',
        equipment: ['Chassis Dynamometer', 'Battery Thermal Test Bench', 'High-Speed PIV Flow Visualizer'],
        description: 'Dedicated to battery cooling architectures, CFD validation, and hybrid propulsion systems.',
      },
    ],
    projects: [
      {
        title: 'Phase-Change Liquid Cooling Modules for High-Density EV Battery Packs',
        agency: 'ARDB / Industry Co-Funded',
        grant: '₹78.0 Lakhs',
        status: 'Ongoing',
        lead: 'Dr. Harishchandra Patil',
      },
      {
        title: 'Autonomous Solar-Powered Agricultural Precision Weeder',
        agency: 'NABARD Agri-Tech Grant',
        grant: '₹35.5 Lakhs',
        status: 'Completed',
        lead: 'Dr. Rohan Malhotra',
      },
    ],
    eventsAndAchievements: [
      {
        title: 'SAE BAJA National Overall 3rd Rank',
        date: 'July 2026',
        type: 'National Competition',
        summary: 'Crea Racing Team’s electric ATV earned Best Engineering Design and 3rd Overall nationally.',
      },
      {
        title: 'International Symposium on Green Manufacturing',
        date: 'February 2027',
        type: 'Symposium',
        summary: 'Hosting 30+ industry chief engineers and researchers on circular economy manufacturing.',
      },
    ],
  },
  {
    slug: 'civil-engineering',
    code: 'CIVIL',
    name: 'Civil Engineering',
    shortName: 'Civil Engg.',
    school: 'School of Core Engineering',
    established: '2000',
    tagline: 'Engineering resilient cities, climate-adaptive structures, and sustainable water systems.',
    image: '/images/hero-campus.jpg',
    overview:
      'The Department of Civil Engineering prepares infrastructure leaders versed in structural resilience, geotechnical engineering, smart transportation, and environmental sustainability. Students learn through full-scale structural testing and BIM digital construction studios.',
    vision:
      'To advance civil infrastructure engineering toward climate-resilient, low-carbon, and equitable urban habitats.',
    mission: [
      'Impart sound fundamentals in structural mechanics, geotechnics, hydraulics, and environmental systems.',
      'Adopt Building Information Modeling (BIM), GIS, and drone surveying across core coursework.',
      'Conduct impactful consultancy and R&D in green concrete, seismic retrofitting, and watershed management.',
    ],
    hod: {
      name: 'Prof. (Dr.) Madhavi Kulkarni',
      designation: 'Professor & Head of Department',
      qualifications: 'Ph.D. (IIT Roorkee), M.E. (COEP), 22 Years Experience',
      email: 'hod.civil@creacollege.edu.in',
      office: 'Block C, Level 1, Room 112',
      initials: 'MK',
      message:
        'As cities confront rapid urbanization and climate stress, civil engineers hold an extraordinary civic duty. We combine field testing with digital twins so our graduates build infrastructure meant to endure centuries.',
    },
    stats: {
      facultyCount: 28,
      phdFaculty: 19,
      labsCount: 7,
      publications: '215+ Indexed Papers',
      studentIntake: '60 UG / 18 PG',
    },
    programsOffered: [
      { name: 'B.Tech in Civil Engineering', degree: 'Undergraduate', duration: '4 Years', intake: '60 Seats' },
      { name: 'M.Tech in Structural & Resilient Infrastructure', degree: 'Postgraduate', duration: '2 Years', intake: '18 Seats' },
      { name: 'Ph.D. in Civil & Environmental Engineering', degree: 'Doctoral', duration: '3–5 Years', intake: 'Research Scholars' },
    ],
    labs: [
      {
        name: 'Heavy Structures & Seismic Testing Hall',
        area: '3,200 sq. ft.',
        capacity: '40 Scholars',
        equipment: ['2000 kN Universal Testing Machine', 'Biaxial Shake Table', 'Non-Destructive Ultrasonic Array'],
        description: 'Full-scale beam, column, and masonry seismic evaluation and structural health monitoring.',
      },
      {
        name: 'GIS, Surveying & BIM Digital Twin Studio',
        area: '1,650 sq. ft.',
        capacity: '50 Workstations',
        equipment: ['RTK LiDAR Survey Drones', 'Robotic Total Stations', 'Revit / Civil 3D Enterprise Suite'],
        description: 'Geospatial mapping, smart corridor planning, and 5D infrastructure lifecycle modeling.',
      },
    ],
    projects: [
      {
        title: 'Carbon-Negative Geopolymer Concrete Using Industrial Fly-Ash & Slag',
        agency: 'Ministry of Housing & Urban Affairs',
        grant: '₹54.0 Lakhs',
        status: 'Ongoing',
        lead: 'Dr. Madhavi Kulkarni',
      },
      {
        title: 'Urban Flood Resilience Mapping for Western Ghats River Basins',
        agency: 'State Water Resources Board',
        grant: '₹29.0 Lakhs',
        status: 'Ongoing',
        lead: 'Dr. Nikhil Deshpande',
      },
    ],
    eventsAndAchievements: [
      {
        title: 'NABL Accreditation for Concrete Testing Lab',
        date: 'June 2026',
        type: 'Accreditation',
        summary: 'Departmental material testing facility awarded NABL ISO/IEC 17025 certification.',
      },
      {
        title: 'National Sustainable Habitat Design Conclave',
        date: 'January 2027',
        type: 'Workshop',
        summary: 'Hands-on urban hydrology and net-zero campus architecture competition.',
      },
    ],
  },
  {
    slug: 'electronics-telecommunication',
    code: 'ENTC',
    name: 'Electronics & Telecommunication',
    shortName: 'Electronics & Telecom',
    school: 'School of Core Engineering',
    established: '1998',
    tagline: 'Driving VLSI silicon design, 6G wireless communications, and embedded intelligence.',
    image: '/images/computer-lab.jpg',
    overview:
      'The Department of Electronics & Telecommunication bridges physical hardware and intelligent communication systems. With industry-backed VLSI EDA suites, RF anechoic testbeds, and embedded SoC laboratories, students master chip-to-cloud engineering.',
    vision:
      'To emerge as a premier hub for semiconductor design, next-generation wireless networks, and embedded cyber-physical systems.',
    mission: [
      'Deliver rigorous education in analog/digital VLSI, signal processing, RF engineering, and IoT.',
      'Equip learners with industry-standard Cadence, Synopsys, and Ansys HFSS design toolchains.',
      'Drive translational research in biomedical sensors, 5G/6G antennas, and edge AI accelerators.',
    ],
    hod: {
      name: 'Prof. (Dr.) Arvind Narayanrao',
      designation: 'Professor & Head of Department',
      qualifications: 'Ph.D. (IIT Kharagpur), M.Tech (IIT Bombay), 23 Years Experience',
      email: 'hod.entc@creacollege.edu.in',
      office: 'Block B, Level 2, Room 208',
      initials: 'AN',
      message:
        'As India’s semiconductor and telecom ecosystems undergo historic expansion, our graduates enter the workforce with tape-out-ready VLSI skills and deep hardware-software co-design intuition.',
    },
    stats: {
      facultyCount: 34,
      phdFaculty: 25,
      labsCount: 8,
      publications: '310+ Indexed Papers',
      studentIntake: '120 UG / 24 PG',
    },
    programsOffered: [
      { name: 'B.Tech in Electronics & Telecommunication', degree: 'Undergraduate', duration: '4 Years', intake: '120 Seats' },
      { name: 'M.Tech in VLSI & Embedded Systems', degree: 'Postgraduate', duration: '2 Years', intake: '24 Seats' },
      { name: 'Ph.D. in Microelectronics & Communications', degree: 'Doctoral', duration: '3–5 Years', intake: 'Research Scholars' },
    ],
    labs: [
      {
        name: 'VLSI & Semiconductor Design Centre',
        area: '2,100 sq. ft.',
        capacity: '60 Workstations',
        equipment: ['Cadence Virtuoso & Innovus', 'Synopsys Verification Suite', 'Xilinx UltraScale+ FPGAs'],
        description: 'Full RTL-to-GDSII ASIC design flow, physical verification, and FPGA hardware acceleration.',
      },
      {
        name: 'RF, Microwave & 5G/6G Antenna Lab',
        area: '1,850 sq. ft.',
        capacity: '35 Scholars',
        equipment: ['40 GHz Vector Network Analyzer', 'Mini Anechoic Chamber', 'Software-Defined Radio Array'],
        description: 'High-frequency phased-array antenna synthesis, millimeter-wave testing, and SDR prototyping.',
      },
    ],
    projects: [
      {
        title: 'Low-Power Edge AI Neuromorphic ASIC Accelerator for Wearable ECG Monitoring',
        agency: 'MeitY Chips-to-Startup (C2S) Programme',
        grant: '₹92.0 Lakhs',
        status: 'Ongoing',
        lead: 'Dr. Arvind Narayanrao & Dr. Ananya Chatterjee',
      },
      {
        title: 'Reconfigurable Intelligent Surface (RIS) Panels for Indoor 6G Coverage',
        agency: 'DST-SERB',
        grant: '₹41.0 Lakhs',
        status: 'Ongoing',
        lead: 'Dr. Shalini Menon',
      },
    ],
    eventsAndAchievements: [
      {
        title: '180nm ASIC Tape-Out by Undergraduate & M.Tech Cohort',
        date: 'October 2026',
        type: 'Research Milestone',
        summary: 'Student-designed low-power sensor interface IC accepted for multi-project wafer fabrication.',
      },
      {
        title: 'IEEE Signal Processing Society Winter School',
        date: 'December 2026',
        type: 'Academic Event',
        summary: 'Five-day intensive workshop on radar signal processing and biomedical telemetry.',
      },
    ],
  },
  {
    slug: 'management-studies',
    code: 'MGMT',
    name: 'Management Studies',
    shortName: 'Management Studies',
    school: 'Crea School of Management & Leadership',
    established: '2006',
    tagline: 'Cultivating analytical business leaders, ethical strategists, and technology entrepreneurs.',
    image: '/images/library.jpg',
    overview:
      'The Department of Management Studies bridges quantitative rigor with real-world enterprise leadership. Offering BBA and MBA programs embedded within a premier technological campus, students gain unmatched fluency in Business Analytics, FinTech, Operations, and Technology Product Management.',
    vision:
      'To develop globally minded, ethically grounded business leaders who transform technology and capital into enduring societal value.',
    mission: [
      'Blend Harvard-style case pedagogy with quantitative analytics, financial modeling, and live consulting.',
      'Foster cross-disciplinary product management ventures alongside Crea College engineering scholars.',
      'Advance scholarly research in sustainable supply chains, behavioral finance, and digital governance.',
    ],
    hod: {
      name: 'Prof. (Dr.) Rohini Sengupta',
      designation: 'Professor & Dean, Management Studies',
      qualifications: 'Ph.D. (IIM Calcutta), MBA (XLRI), 20 Years Experience',
      email: 'hod.mgmt@creacollege.edu.in',
      office: 'Management Wing, Level 2, Room 201',
      initials: 'RS',
      message:
        'Modern organizations demand managers who can read a balance sheet, interpret a machine learning pipeline, and lead diverse teams with empathy. That dual fluency is Crea Management’s defining strength.',
    },
    stats: {
      facultyCount: 24,
      phdFaculty: 18,
      labsCount: 4,
      publications: '190+ Indexed Papers',
      studentIntake: '60 BBA / 120 MBA',
    },
    programsOffered: [
      { name: 'BBA (Honors) in Business Analytics & Tech Management', degree: 'Undergraduate', duration: '3/4 Years', intake: '60 Seats' },
      { name: 'MBA (Finance, Business Analytics, Operations, Marketing)', degree: 'Postgraduate', duration: '2 Years', intake: '120 Seats' },
      { name: 'Ph.D. in Management & Economics', degree: 'Doctoral', duration: '3–5 Years', intake: 'Research Scholars' },
    ],
    labs: [
      {
        name: 'Bloomberg & Quantitative Finance Terminal Room',
        area: '1,600 sq. ft.',
        capacity: '48 Terminals',
        equipment: ['Financial Market Data Feeds', 'Algorithmic Risk Simulators', 'Econometric Modeling Suite'],
        description: 'Real-time portfolio analysis, corporate valuation workshops, and derivatives simulation.',
      },
      {
        name: 'Case Study Amphitheater & Executive Boardroom',
        area: '2,200 sq. ft.',
        capacity: '80 Participants',
        equipment: ['Horseshoe Tiered Seating', 'Hybrid Telepresence Array', 'Behavioral Decision Lab'],
        description: 'Facilitates Socratic case discussions, boardroom negotiations, and corporate leadership summits.',
      },
    ],
    projects: [
      {
        title: 'Micro-Credit Default Resilience Among Rural Women-Led Micro-Enterprises',
        agency: 'ICSSR Major Research Project',
        grant: '₹22.0 Lakhs',
        status: 'Ongoing',
        lead: 'Dr. Rohini Sengupta',
      },
      {
        title: 'Carbon-Transparent Supply Chain Auditing for Mid-Market Manufacturers',
        agency: 'Industry ESG Consortium',
        grant: '₹18.5 Lakhs',
        status: 'Completed',
        lead: 'Prof. Ashwin Bhatia',
      },
    ],
    eventsAndAchievements: [
      {
        title: 'Crea Leadership & Economic Conclave 2026',
        date: 'November 2026',
        type: 'Annual Summit',
        summary: 'CXOs from 14 Fortune 500 enterprises addressed 400+ management and engineering scholars.',
      },
      {
        title: 'National Case Competition Champions',
        date: 'September 2026',
        type: 'Award',
        summary: 'MBA Strategy cohort won First Place at the Inter-University FinTech Valuation Challenge.',
      },
    ],
  },
  {
    slug: 'science-humanities',
    code: 'SCIH',
    name: 'Science & Humanities',
    shortName: 'Science & Humanities',
    school: 'School of Foundational Sciences & Liberal Inquiry',
    established: '1998',
    tagline: 'Anchoring engineering and management in pure mathematics, physics, chemistry, and human inquiry.',
    image: '/images/library.jpg',
    overview:
      'The Department of Science & Humanities forms the intellectual bedrock of Crea College. Housing Applied Mathematics, Engineering Physics, Materials Chemistry, Economics, and Technical Communication, it ensures every student builds rigorous analytical foundations and ethical literacy.',
    vision:
      'To inspire scientific curiosity, mathematical clarity, and humanistic reflection across every academic program at Crea College.',
    mission: [
      'Deliver foundational courses in calculus, linear algebra, quantum physics, green chemistry, and professional ethics.',
      'Lead interdisciplinary research in Nanomaterials, Applied Cryptography Mathematics, and Science Communication.',
      'Equip first-year scholars through personalized faculty mentoring and communication clinics.',
    ],
    hod: {
      name: 'Prof. (Dr.) Devendra Sharma',
      designation: 'Professor & Head of Department',
      qualifications: 'Ph.D. in Condensed Matter Physics (TIFR), 25 Years Experience',
      email: 'hod.scih@creacollege.edu.in',
      office: 'Academic Core, Level 1, Room 108',
      initials: 'DS',
      message:
        'Great engineers and leaders stand on deep mastery of first principles. In Science & Humanities, we teach students why equations hold, how matter behaves, and how ideas shape civilization.',
    },
    stats: {
      facultyCount: 36,
      phdFaculty: 31,
      labsCount: 6,
      publications: '340+ Indexed Papers',
      studentIntake: 'Foundation & Doctoral',
    },
    programsOffered: [
      { name: 'B.Tech Minor in Computational Mathematics & Physics', degree: 'Interdisciplinary Minor', duration: '2 Years', intake: 'Open Elective' },
      { name: 'M.Sc. in Applied Physics & Nanomaterials', degree: 'Postgraduate', duration: '2 Years', intake: '30 Seats' },
      { name: 'Ph.D. in Mathematics, Physics & Chemistry', degree: 'Doctoral', duration: '3–5 Years', intake: 'Research Scholars' },
    ],
    labs: [
      {
        name: 'Advanced Photonics & Nanomaterials Research Lab',
        area: '2,000 sq. ft.',
        capacity: '32 Scholars',
        equipment: ['UV-Vis & FTIR Spectrometers', 'Thin-Film Spin Coaters', 'Laser Interferometry Bench'],
        description: 'Supports semiconductor optics experiments, solar cell characterization, and nanomaterial synthesis.',
      },
      {
        name: 'Language, Rhetoric & Communication Studio',
        area: '1,400 sq. ft.',
        capacity: '50 Scholars',
        equipment: ['Acoustic Seminar Booths', 'Academic Writing Clinic', 'Phonetics & Presentation Lab'],
        description: 'Develops technical writing, policy argumentation, and global leadership communication.',
      },
    ],
    projects: [
      {
        title: 'Perovskite-Silicon Tandem Photovoltaic Stability Under Tropical Humidity',
        agency: 'DST-SERB',
        grant: '₹49.0 Lakhs',
        status: 'Ongoing',
        lead: 'Dr. Devendra Sharma',
      },
      {
        title: 'Algebraic Graph Theory Models for Resilient Power Grid Topology',
        agency: 'NBHM Research Grant',
        grant: '₹19.5 Lakhs',
        status: 'Ongoing',
        lead: 'Dr. Nandini Rao',
      },
    ],
    eventsAndAchievements: [
      {
        title: 'National Science Day Exhibition & Lecture Series',
        date: 'February 2027',
        type: 'Institute Event',
        summary: 'Over 1,200 visiting school and university students explored quantum optics and green chemistry demos.',
      },
      {
        title: 'Springer Best Paper Recognition in Applied Mathematics',
        date: 'August 2026',
        type: 'Faculty Honor',
        summary: 'Dr. Nandini Rao recognized for contributions to spectral graph bounds in network resilience.',
      },
    ],
  },
];

export const getDepartmentBySlug = (slug: string | undefined): Department | undefined =>
  DEPARTMENTS.find((d) => d.slug === slug);
