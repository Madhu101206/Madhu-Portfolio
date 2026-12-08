export const FEATURED_PROJECTS = [
  {
    id: 'medianalyze',
    title: 'MediAnalyze – Medical Report Analyzer and Patient Education System',
    shortTitle: 'MediAnalyze',
    subtitle: 'Medical Report Analyzer & Patient Education System',
    image: '/images/medianalyze.png',
    imageAlt: 'MediAnalyze diagnostic report analyzer and patient education interface screenshot',
    overview:
      'An intelligent medical report analysis platform designed to help patients understand their diagnostic reports through automated text extraction and simplified explanations. The system processes digital and scanned medical reports and identifies important information to make medical documentation easier to understand.',
    problemStatement:
      'Patients often receive complex laboratory reports containing clinical abbreviations and reference ranges that are difficult to interpret before consulting a physician.',
    objective:
      'Automate extraction of diagnostic report content from digital PDFs and scanned documents, highlight out-of-range parameters, and present simplified explanations for patients alongside role-aware views for doctors.',
    features: [
      'PDF medical report upload',
      'Scanned document processing',
      'OCR-based text extraction',
      'Abnormal parameter highlighting',
      'Simplified medical explanations',
      'Patient-friendly information presentation',
      'Patient and doctor roles',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'OCR', 'NLP'],
    contribution:
      'Designed the full-stack workflow connecting React.js patient/doctor views with Node.js/Express.js APIs, MongoDB persistence, and Python OCR/NLP report processing.',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'heal',
    title: 'HEAL – Health Entry and Analytics Link',
    shortTitle: 'HEAL',
    subtitle: 'Health Entry and Analytics Link',
    image: '/images/heal.png',
    imageAlt: 'HEAL multi-role healthcare data management and analytics dashboard screenshot',
    overview:
      'A healthcare data management and analytics platform designed to organize health-related information across different administrative levels.',
    problemStatement:
      'Healthcare programs across institutional, district, and state tiers require structured role separation to enter, track, and analyze metrics consistently.',
    objective:
      'Provide a centralized web platform supporting hierarchical administrative roles, scheme and metric tracking, analytics dashboards, and integrated chatbot assistance.',
    features: [
      'Role-based access',
      'Faculty, District, State, and Admin roles',
      'Healthcare data management',
      'Scheme and metric tracking',
      'Administrative hierarchy',
      'Dashboard and analytics',
      'Chatbot integration',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    contribution:
      'Built role-based access flows, administrative hierarchy dashboards, scheme tracking modules, and interactive chatbot integration using the MERN stack.',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'studysnap',
    title: 'StudySnap – Student Management System',
    shortTitle: 'StudySnap',
    subtitle: 'Student Management System',
    image: '/images/studysnap.png',
    imageAlt: 'StudySnap academic management and timetable scheduling interface screenshot',
    overview:
      'A web-based student management platform designed to organize academic activities and simplify student-related administration.',
    problemStatement:
      'Students and staff often manage academic performance updates, student activities, and weekly timetables across fragmented manual records.',
    objective:
      'Streamline academic planning and monitoring through a unified MERN web application supporting role-based student and staff workflows.',
    features: [
      'Student management',
      'Staff management',
      'Academic performance tracking',
      'Student activity management',
      'Timetable scheduling',
      'Role-based functionality',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    contribution:
      'Developed the student and staff management modules, academic performance and activity tracking views, and timetable scheduling backend with Express.js and MongoDB.',
    githubUrl: 'https://github.com/Madhu101206/StudySnap',
    liveUrl: null,
  },
  {
    id: 'crop-yield-trend-analysis',
    title: 'Crop Yield Trend Analysis',
    shortTitle: 'Crop Yield Trend Analysis',
    subtitle: 'Agricultural Data Analysis & Trend Modeling',
    image: '/images/crop-analysis.png',
    imageAlt: 'Crop Yield Trend Analysis Python data visualization dashboard screenshot',
    overview:
      'A data analysis project focused on understanding agricultural trends and exploring factors influencing crop yield.',
    problemStatement:
      'Raw historical agricultural records require structured cleaning and exploratory analysis to uncover how environmental and seasonal variables affect crop yields.',
    objective:
      'Clean and analyze historical agricultural datasets, visualize multi-year yield trends, and extract meaningful analytical insights using Python.',
    features: [
      'Agricultural dataset analysis',
      'Data preprocessing',
      'Trend analysis',
      'Data visualization',
      'Insights from agricultural data',
    ],
    technologies: ['Python', 'Data Analysis', 'Machine Learning', 'Matplotlib'],
    contribution:
      'Implemented dataset preprocessing, exploratory trend analysis, and Matplotlib visualizations to surface clear agricultural yield patterns.',
    githubUrl: 'https://github.com/Madhu101206/Crop-Yield-Trend-Analysis',
    liveUrl: null,
  },
];

export const OTHER_PROJECTS = [
  {
    id: 'ai-resume-parsing',
    title: 'AI Resume Parsing and Role Matching',
    summary:
      'Parses uploaded resumes to extract candidate details and skills, matches extracted skills with suitable roles, and presents results using bar graph visualizations.',
    technologies: ['HTML', 'CSS'],
    githubUrl: 'https://github.com/Madhu101206/AI-Powered-Resume-Parsing-Role-Matching',
  },
  {
    id: 'smart-alumni-connect',
    title: 'Smart Alumni Connect',
    summary:
      'A web platform designed to bridge communication, mentorship, and networking opportunities between college alumni and current students.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: null,
  },
  {
    id: 'study-planner',
    title: 'Study Planner',
    summary:
      'A focused academic scheduling tool helping students organize daily study goals, subject milestones, and revision timelines.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    githubUrl: null,
  },
  {
    id: 'circular-management-system',
    title: 'Circular Management System',
    summary:
      'A centralized institutional notice and circular distribution system allowing staff to publish updates and students to track announcements cleanly.',
    technologies: ['React.js', 'Node.js', 'MongoDB'],
    githubUrl: null,
  },
];
