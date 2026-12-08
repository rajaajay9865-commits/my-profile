import type { Project } from '../types/portfolio.ts';

export const PROFILE = {
  brand: 'Ajay.',
  fullName: 'S. Ajay Esakki Raja',
  roleSubtitle: 'AI & ML Engineering Student | Full-Stack & IoT Developer',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, India',
  email: 'rajaajay9865@gmail.com',
  githubUrl: 'https://github.com/rajaajay9865-commits',
  linkedinUrl: 'https://www.linkedin.com/',
  portraitUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.56.54_AM_e4db0540.jpeg',
  cvDownloadUrl: '/api/cv/download',
  bio: "I'm a second-year B.E. Computer Science and Engineering (AI & ML) student at Dhanalakshmi College of Engineering, Chennai (Affiliated with Anna University). My work sits at the intersection of full-stack web architecture, applied AI and document intelligence, and embedded IoT prototyping—paired with hands-on leadership managing cross-functional student engineering teams and hackathon deliveries.",
};

export const SKILL_GROUPS = [
  {
    category: 'Programming',
    items: 'Java (OOP, Swing GUI, AWT, File I/O, JDBC), C, C++, JavaScript, HTML5, CSS3, SQL',
  },
  {
    category: 'Full-Stack & Databases',
    items: 'Node.js, Express.js, PostgreSQL, MySQL, MongoDB, Git, GitHub, Vercel, GitHub Pages',
  },
  {
    category: 'AI, IoT & Automation',
    items:
      'Agentic AI, Prompt Engineering, Google AI Studio, ESP32, IoT Sensors (SCD30/SCD41, PZEM-004T, PIR), Automation Anywhere, Celonis',
  },
  {
    category: 'Design & Tools',
    items: 'UI/UX Basics, MySQL Workbench, VS Code, Eclipse, Canva, DaVinci Resolve',
  },
];

export const EXPERIENCE_ITEMS = [
  {
    role: 'Project Manager (Team C / Beta Team)',
    organization: 'Profolio Internship',
    period: 'Jul 2026 – Aug 2026',
    summary:
      'Led developers and technical consultants, managed weekly reporting cycles, and tracked project deliverables across milestones.',
  },
  {
    role: 'Virtual Development Intern',
    organization: 'Cognifyz IT Solutions Pvt. Ltd.',
    period: 'Software Engineering',
    summary:
      'Developed and delivered software engineering project tasks meeting technical certification and quality review criteria.',
  },
  {
    role: 'Public Speaking & Workshop Delivery Team',
    organization: 'Google Developer Groups (GDG) on Campus, Dhanalakshmi College of Engineering',
    period: 'Campus Community',
    summary:
      'Facilitated technical sessions, hands-on developer workshops, and peer-led engineering talks on campus.',
  },
  {
    role: 'Team Leader (Team NEURAL KNIGHTS)',
    organization: 'Smart India Hackathon (SIH 2026)',
    period: '2026',
    summary:
      'Led system architecture and cross-discipline execution for an AI-based border surveillance solution.',
  },
];

export const EDUCATION_AND_CERTS = [
  {
    title: 'B.E. Computer Science and Engineering (AI & ML), 2nd Year',
    issuer: 'Dhanalakshmi College of Engineering, Chennai (Affiliated with Anna University)',
    detail: 'Core focus on Artificial Intelligence, Machine Learning, Data Structures, Database Systems, and Full-Stack Engineering.',
    type: 'Degree',
  },
  {
    title: 'Essentials Automation Certification & Citizen Developer Kickstart',
    issuer: 'Automation Anywhere (ICT Academy Learnathon)',
    detail: 'Robotic Process Automation (RPA) workflow design, bot orchestration, and enterprise task automation.',
    type: 'Certification',
  },
  {
    title: 'Connect AI Agent via the Agent Tool',
    issuer: 'Celonis',
    detail: 'Process intelligence integration connecting agentic reasoning workflows with operational automation tools.',
    type: 'Certification',
  },
  {
    title: 'Hands-on Workshop on Trustworthy AI & Agentic AI',
    issuer: 'VIT Chennai',
    detail: 'Applied evaluation of reliable agentic pipelines, prompt safety, and structured AI decision systems.',
    type: 'Workshop',
  },
  {
    title: 'Basic SQL Completion',
    issuer: 'SQL Certification',
    detail: 'Foundational relational database querying, table design, filtering, joins, and structured data management.',
    type: 'Certification',
  },
];

export const SERVICES = [
  {
    id: 'full-stack',
    index: '01',
    title: 'Full-Stack Web Development',
    description:
      'Responsive, database-backed web applications built with clean RESTful architectures, structured SQL and NoSQL data models, and cloud-ready deployment.',
    stack: 'HTML5 · CSS3 · JavaScript · Node.js · Express · PostgreSQL / MySQL / MongoDB · Vercel',
  },
  {
    id: 'ai-nlp',
    index: '02',
    title: 'AI & NLP Applications',
    description:
      'Intelligent document parsing tools, automated topic tagging pipelines, interactive knowledge graphs, and calibrated prompt engineering workflows.',
    stack: 'Agentic AI · Document Parsing · Knowledge Graphs · Prompt Engineering · Google AI Studio',
  },
  {
    id: 'iot-automation',
    index: '03',
    title: 'IoT & Smart Automation',
    description:
      'Connected microcontroller and PLC prototypes uniting real-time environmental telemetry, power monitoring, remote alerts, and enterprise RPA workflows.',
    stack: 'ESP32 · SCD30/SCD41 · PZEM-004T · PIR · Modicon M221 PLC · Automation Anywhere',
  },
];

export const PRESET_THUMBNAILS = [
  {
    label: 'NeuroTag Studio Visual',
    url: '/assets/projects/project_neurotag_studio_1796707459433.jpg',
  },
  {
    label: 'FinVault-AI Visual',
    url: '/assets/projects/project_finvault_ai_1796707458416.jpg',
  },
  {
    label: 'Smart Classroom IoT Visual',
    url: '/assets/projects/project_smart_classroom_iot_1796707459496.jpg',
  },
  {
    label: 'HydroSense 360° Visual',
    url: '/assets/projects/project_hydrosense_360_1796707461474.jpg',
  },
  {
    label: 'English Symposium Visual',
    url: '/assets/projects/project_english_symposium_1796707460656.jpg',
  },
];

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: 1,
    slug: 'neurotag-studio',
    title: 'NeuroTag Studio (Neural Studio)',
    category: 'AI & NLP',
    description:
      'Full-stack academic NLP workbench for automatic topic tagging of student notes, featuring an interactive SVG Knowledge Graph, Flashcard & Quiz Synthesizer, and MySQL/JSON/CSV Schema Exporter.',
    techStack: ['NLP', 'SVG Knowledge Graph', 'JavaScript', 'Node.js', 'MySQL / JSON / CSV', 'GitHub Pages'],
    imageUrl: '/assets/projects/project_neurotag_studio_1796707459433.jpg',
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: 'https://rajaajay9865-commits.github.io',
    highlights: 'Automated note taxonomy, concept graph rendering, and multi-format study schema exports.',
    displayOrder: 1,
  },
  {
    id: 2,
    slug: 'finvault-ai',
    title: 'FinVault-AI',
    category: 'AI & NLP',
    description:
      'AI-powered insurance and investment portfolio web app that parses and summarizes multi-page LIC policies and mutual fund documents into structured financial insights.',
    techStack: ['Agentic AI', 'Document Parsing', 'Prompt Engineering', 'Full-Stack Web', 'Vercel'],
    imageUrl: '/assets/projects/project_finvault_ai_1796707458416.jpg',
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    highlights: 'Multi-page LIC & mutual fund PDF parsing with structured maturity, premium, and coverage summaries.',
    displayOrder: 2,
  },
  {
    id: 3,
    slug: 'timetable-classroom-ventilation',
    title: 'Timetable-Aware Classroom Ventilation & AC Control',
    category: 'IoT & Hardware',
    description:
      'Automated thermal balancing prototype built for the Schneider Electric 2026 program using ESP32, Sensirion SCD30/SCD41 CO2 sensor, PZEM-004T energy meter, PIR sensor, and remote IoT alerts.',
    techStack: ['ESP32', 'Sensirion SCD30/SCD41', 'PZEM-004T', 'PIR Sensor', 'IoT Telemetry'],
    imageUrl: '/assets/projects/project_smart_classroom_iot_1796707459496.jpg',
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    highlights: 'Schneider Electric 2026 prototype balancing classroom air quality and AC power load by timetable occupancy.',
    displayOrder: 3,
  },
  {
    id: 4,
    slug: 'hydrosense-360',
    title: 'HydroSense 360°',
    category: 'IoT & Hardware',
    description:
      'AI- and IoT-enabled precision irrigation and hybrid energy optimization system built around a Schneider Modicon M221 PLC architecture for the Yuva Yodha Energy Tech Hackathon 2026.',
    techStack: ['Modicon M221 PLC', 'IoT Sensors', 'AI Optimization', 'Hybrid Solar-Grid', 'Automation'],
    imageUrl: '/assets/projects/project_hydrosense_360_1796707461474.jpg',
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    highlights: 'Yuva Yodha Energy Tech Hackathon 2026 entry unifying precision water scheduling with hybrid solar power.',
    displayOrder: 4,
  },
  {
    id: 5,
    slug: 'english-symposium-portal',
    title: 'English Symposium Portal',
    category: 'Full-Stack',
    description:
      'Responsive collegiate event website designed and developed for Dhanalakshmi College of Engineering featuring schedules, event guidelines, and seamless student registration navigation.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI/UX', 'GitHub'],
    imageUrl: '/assets/projects/project_english_symposium_1796707460656.jpg',
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    highlights: 'Built for Dhanalakshmi College of Engineering to streamline symposium discovery across mobile and desktop.',
    displayOrder: 5,
  },
];
