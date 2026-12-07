// Every value below comes from the resume. Empty values (e.g. github) are hidden in the UI.

export const P = {
  name: 'Moulika Guntupalli',
  monogram: 'MG',
  headline: 'Software Engineer | Backend Developer (Java) | Insurance Domain',
  role: 'Backend Developer (Java)',
  domain: 'Insurance Domain',
  location: 'Hyderabad, India',
  phone: '+91-8008779406',
  email: 'moulikasrinivas45@gmail.com',
  linkedin: 'https://www.linkedin.com/in/moulika-guntupalli-0ab569188',
  linkedinLabel: 'linkedin.com/in/moulika-guntupalli-0ab569188',
  github: '', // not on the resume - set to a URL to show GitHub buttons
  years: 5,
  heroSummary:
    'Backend Developer with 5 years of experience on enterprise and insurance applications where performance, scalability, and reliability matter. Proficient in Java and Spring Boot for backend applications, microservices, and RESTful web services, with hands-on Apache Kafka for asynchronous, real-time data processing.',
  summary:
    'Backend Developer with 5 years of experience working on enterprise and insurance applications where performance, scalability, and reliability matter. Proficient in Java and Spring Boot for developing backend applications, microservices, and RESTful web services. Hands-on experience with Apache Kafka for asynchronous and real-time data processing. Familiar with CI/CD pipelines, DevOps practices, Agile delivery, code reviews, testing, and production support. Strong problem-solving, communication, collaboration, and attention to detail with a focus on delivering high-quality software solutions.',
};

export const FOCUS_DOMAINS = ['Backend Engineering', 'Microservices', 'Event-driven Architecture', 'REST APIs', 'Insurance Domain'];
export const CORE_TECH = ['Java', 'Spring Boot', 'Apache Kafka', 'RESTful Web Services', 'MySQL', 'PostgreSQL', 'JUnit', 'CI/CD', 'Angular 22.3'];

export const IMPACT = [
  'Reduced API response time',
  'Improved production stability',
  'Fewer production defects via JUnit tests and peer reviews',
  'More resilient message processing with Kafka retry and Dead Letter Topics',
];

export interface Role {
  id: string; company: string; role: string; dates: string; location?: string; logo: string;
  project: string; bullets: string[];
}

export const EXPERIENCE: Role[] = [
  {
    id: 'tcs', logo: 'tcs', company: 'Tata Consultancy Services (TCS)', role: 'Java Developer', dates: 'Sep 2023 – Oct 2026', location: 'India',
    project: 'USAA Insurance Platform',
    bullets: [
      'Developed and enhanced Java and Spring Boot microservices for enterprise insurance workflows, improving scalability and reliability.',
      'Designed and implemented RESTful APIs for service-to-service integration, validation, and backend data processing.',
      'Integrated Apache Kafka for asynchronous event-driven communication and real-time processing between microservices.',
      'Worked with Kafka retry and Dead Letter Topic mechanisms to isolate failed events, support controlled retries, and improve message-processing resilience.',
      'Supported migration of failed-event handling to a shared event remediation approach, including API integration and retry flow changes.',
      'Enhanced backend data models and API payloads when new business fields were required, coordinating schema, validation, mapping, and downstream compatibility.',
      'Optimized backend logic and investigated performance bottlenecks to reduce API response time and improve production stability.',
      'Wrote JUnit tests and participated in peer code reviews to maintain code quality and reduce production defects.',
      'Worked with CI/CD and release processes across development and production environments, supporting deployment validation and issue resolution.',
      'Participated in Agile/Scrum ceremonies, collaborated with QA, developers, leads, and stakeholders, and provided timely status updates.',
    ],
  },
  {
    id: 'sharpgurus', logo: 'sharpgurus', company: 'SharpGurus IT Pvt Ltd', role: 'Software Engineer', dates: 'Jan 2023 – May 2023',
    project: 'IT Services Platform',
    bullets: [
      'Integrated backend services and APIs into application workflows to improve system functionality.',
      'Analyzed and fixed performance issues, improving response time and application reliability.',
    ],
  },
  {
    id: 'scriptbees', logo: 'scriptbees', company: 'ScriptBees IT Pvt Ltd', role: 'Software Engineer', dates: 'Dec 2021 – Dec 2022',
    project: 'Volty IoT Vehicle Tracking',
    bullets: [
      'Developed backend modules and APIs for vehicle-tracking workflows and validated service responses.',
      'Resolved application issues and improved processing efficiency through backend enhancements and testing.',
    ],
  },
];

export interface Project {
  id: string; title: string; domain: string; timeline: string; company: string; accent: string; logo: string;
  summary: string; impact: string; stack: string[]; flow: string[]; flowNote: string;
  design: string[]; challenges: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'usaa', logo: 'tcs', title: 'USAA Insurance Platform', domain: 'Enterprise', timeline: 'Sep 2023 – Oct 2026', company: 'Tata Consultancy Services (TCS)', accent: '#4F46E5',
    summary: 'Enterprise insurance workflows built as Java and Spring Boot microservices that talk to each other through REST APIs and Kafka events.',
    impact: 'Improved scalability and reliability, cut API response time and improved production stability.',
    stack: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'Apache Kafka', 'JUnit', 'CI/CD', 'Git'],
    flow: ['Microservice', 'REST API', 'Kafka event', 'Consumer', 'Retry', 'Dead Letter Topic', 'Event remediation'],
    flowNote: 'Conceptual flow assembled from the resume: events, retries, dead-letter isolation, shared remediation.',
    design: [
      'Java and Spring Boot microservices for enterprise insurance workflows.',
      'RESTful APIs for service-to-service integration, validation, and backend data processing.',
      'Apache Kafka for asynchronous event-driven communication and real-time processing between microservices.',
      'Kafka retry and Dead Letter Topic mechanisms to isolate failed events and support controlled retries.',
      'Failed-event handling migrated to a shared event remediation approach, with API integration and retry flow changes.',
      'JUnit tests, peer code reviews, and CI/CD release processes across development and production environments.',
    ],
    challenges: [
      'Isolating failed events without blocking message processing, while still allowing controlled retries.',
      'Moving failed-event handling to a shared remediation approach, including API integration and retry flow changes.',
      'Adding new business fields to data models and API payloads while keeping schema, validation, mapping, and downstream consumers compatible.',
      'Investigating performance bottlenecks to reduce API response time and improve production stability.',
    ],
  },
  {
    id: 'volty', logo: 'scriptbees', title: 'Volty IoT Vehicle Tracking', domain: 'IoT', timeline: 'Dec 2021 – Dec 2022', company: 'ScriptBees IT Pvt Ltd', accent: '#10B981',
    summary: 'Backend modules and APIs powering vehicle-tracking workflows, with validated service responses.',
    impact: 'Resolved application issues and improved processing efficiency through backend enhancements and testing.',
    stack: ['Backend Modules', 'API Development', 'API Validation', 'Testing'],
    flow: ['Vehicle tracking workflow', 'Backend modules', 'APIs', 'Response validation'],
    flowNote: 'Conceptual flow assembled from the resume bullets for this project.',
    design: [
      'Backend modules developed for vehicle-tracking workflows.',
      'APIs exposed for those workflows, with service responses validated.',
      'Backend enhancements paired with testing to improve processing efficiency.',
    ],
    challenges: ['Resolving application issues in vehicle-tracking flows and improving processing efficiency.'],
  },
  {
    id: 'itsp', logo: 'sharpgurus', title: 'IT Services Platform', domain: 'Backend', timeline: 'Jan 2023 – May 2023', company: 'SharpGurus IT Pvt Ltd', accent: '#D97706',
    summary: 'Backend services and APIs integrated into application workflows to extend system functionality.',
    impact: 'Fixed performance issues, improving response time and application reliability.',
    stack: ['Backend Services', 'API Integration', 'Performance Tuning'],
    flow: ['Application workflow', 'Backend services', 'APIs', 'Performance fixes'],
    flowNote: 'Conceptual flow assembled from the resume bullets for this project.',
    design: [
      'Backend services and APIs integrated into application workflows.',
      'Performance issues analyzed and fixed to improve response time and reliability.',
    ],
    challenges: ['Analyzing and fixing performance issues to improve response time and application reliability.'],
  },
];

export const SKILL_CATEGORIES = ['Backend & Microservices', 'Languages', 'Frontend', 'Databases & Messaging', 'Cloud & DevOps', 'Testing, Tools & Process'] as const;
export type SkillCategory = (typeof SKILL_CATEGORIES)[number];
export interface Skill { name: string; cat: SkillCategory; ctx: string; }

export const SKILLS: Skill[] = [
  { name: 'Spring Boot', cat: 'Backend & Microservices', ctx: 'Backend applications, microservices, and RESTful web services.' },
  { name: 'Microservices Architecture', cat: 'Backend & Microservices', ctx: 'Enterprise insurance workflows at TCS, integrated service to service.' },
  { name: 'RESTful Web Services', cat: 'Backend & Microservices', ctx: 'Designed and implemented RESTful APIs for integration and validation.' },
  { name: 'API Development', cat: 'Backend & Microservices', ctx: 'Evolved API payloads when new business fields were required.' },
  { name: 'Asynchronous Processing', cat: 'Backend & Microservices', ctx: 'Event-driven communication and real-time processing between microservices.' },
  { name: 'OOP', cat: 'Backend & Microservices', ctx: 'Core design concept behind the Java backend work.' },
  { name: 'SDLC', cat: 'Backend & Microservices', ctx: 'Delivery from development through production support.' },
  { name: 'Java', cat: 'Languages', ctx: 'Primary language for enterprise insurance microservices.' },
  { name: 'JavaScript', cat: 'Languages', ctx: 'Frontend scripting alongside HTML5, CSS3, and Bootstrap.' },
  { name: 'Angular 22.3', cat: 'Frontend', ctx: 'Framework used to build this portfolio (Angular 22.3.2, standalone components and signals).' },
  { name: 'HTML5', cat: 'Frontend', ctx: 'Frontend markup skill.' },
  { name: 'CSS3', cat: 'Frontend', ctx: 'Frontend styling skill.' },
  { name: 'Bootstrap', cat: 'Frontend', ctx: 'Frontend UI framework skill.' },
  { name: 'Apache Kafka', cat: 'Databases & Messaging', ctx: 'Asynchronous event-driven communication between microservices.' },
  { name: 'Event-driven Architecture', cat: 'Databases & Messaging', ctx: 'Real-time processing between microservices on the USAA platform.' },
  { name: 'Kafka Retry & DLT / DLQ', cat: 'Databases & Messaging', ctx: 'Isolated failed events and supported controlled retries.' },
  { name: 'MySQL', cat: 'Databases & Messaging', ctx: 'Relational database skill for backend data processing.' },
  { name: 'PostgreSQL', cat: 'Databases & Messaging', ctx: 'Relational database skill for backend data processing.' },
  { name: 'CI/CD Pipelines', cat: 'Cloud & DevOps', ctx: 'Release processes across development and production environments.' },
  { name: 'Deployment & Release Practices', cat: 'Cloud & DevOps', ctx: 'Supported deployment validation and issue resolution.' },
  { name: 'Git', cat: 'Cloud & DevOps', ctx: 'Version control for collaborative development.' },
  { name: 'GitHub', cat: 'Cloud & DevOps', ctx: 'Source hosting and collaboration.' },
  { name: 'JUnit', cat: 'Testing, Tools & Process', ctx: 'Wrote JUnit tests to maintain quality and reduce production defects.' },
  { name: 'Unit Testing', cat: 'Testing, Tools & Process', ctx: 'Paired with backend enhancements to verify behavior.' },
  { name: 'API Validation', cat: 'Testing, Tools & Process', ctx: 'Validated service responses on vehicle-tracking APIs.' },
  { name: 'Agile / Scrum', cat: 'Testing, Tools & Process', ctx: 'Took part in ceremonies and gave timely status updates.' },
  { name: 'Code Reviews', cat: 'Testing, Tools & Process', ctx: 'Peer reviews to maintain code quality.' },
  { name: 'JIRA', cat: 'Testing, Tools & Process', ctx: 'Part of the day-to-day tooling.' },
  { name: 'Postman', cat: 'Testing, Tools & Process', ctx: 'Part of the day-to-day tooling.' },
  { name: 'IntelliJ IDEA', cat: 'Testing, Tools & Process', ctx: 'Part of the day-to-day tooling.' },
  { name: 'Spring Tool Suite', cat: 'Testing, Tools & Process', ctx: 'Part of the day-to-day tooling.' },
  { name: 'VS Code', cat: 'Testing, Tools & Process', ctx: 'Part of the day-to-day tooling.' },
];

export interface Credential { kind: 'Education' | 'Highlight'; title: string; sub: string; icon: string; tone: 'gold' | 'emerald'; logo?: string; }
export const CREDENTIALS: Credential[] = [
  { kind: 'Education', title: 'MSIT', sub: 'Master of Science in Information Technology · JNTU Kakinada', icon: 'cap', tone: 'gold', logo: 'jntu' },
  { kind: 'Education', title: 'B.Tech (CSE)', sub: 'Bachelor of Technology in Computer Science · KL University', icon: 'cap', tone: 'gold', logo: 'kl' },
  { kind: 'Highlight', title: '5 years', sub: 'Backend work on enterprise and insurance applications', icon: 'briefcase', tone: 'emerald' },
  { kind: 'Highlight', title: 'Kafka resilience', sub: 'Retry and Dead Letter Topic flows to isolate failed events', icon: 'shield', tone: 'emerald' },
  { kind: 'Highlight', title: 'Event remediation', sub: 'Supported migration to a shared failed-event remediation approach', icon: 'layers', tone: 'emerald' },
  { kind: 'Highlight', title: 'Quality focus', sub: 'JUnit tests and peer code reviews to reduce production defects', icon: 'check', tone: 'emerald' },
];

export const RESUME_SKILLS: [string, string][] = [
  ['Backend', 'Java, Spring Boot, Microservices, RESTful Web Services, API Development'],
  ['Messaging', 'Apache Kafka, Event-driven Architecture, Kafka Retry, Dead Letter Topic (DLT/DLQ)'],
  ['Testing', 'JUnit, Unit Testing, API Validation'],
  ['CI/CD & DevOps', 'CI/CD Pipelines, Git, GitHub, deployment and release practices'],
  ['Tools', 'JIRA, VS Code, IntelliJ IDEA, Postman, Spring Tool Suite'],
  ['Databases', 'MySQL, PostgreSQL'],
  ['Frontend', 'HTML5, CSS3, Bootstrap, JavaScript'],
  ['Concepts', 'OOP, Microservices Architecture, Asynchronous Processing, SDLC'],
  ['Methodologies', 'Agile/Scrum, collaborative development, code reviews'],
];

export const EDUCATION = [
  'Master of Science in Information Technology (MSIT) - JNTU Kakinada',
  'Bachelor of Technology (CSE) - KL University',
];

export type SectionId = 'experience' | 'projects' | 'skills' | 'credentials' | 'resume' | 'contact';
export const ORDER = {
  recruiter: ['experience', 'credentials', 'resume', 'projects', 'skills', 'contact'] as SectionId[],
  engineer: ['projects', 'skills', 'experience', 'credentials', 'resume', 'contact'] as SectionId[],
};
