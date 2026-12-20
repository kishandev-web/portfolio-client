import type {
  ApproachItem,
  ExperienceItem,
  NavLinkItem,
  ProjectItem,
  SkillGroup,
} from '../types/portfolio';
import { profileConfig } from '../config/profile';

export const navLinks: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const heroHighlights = [
  { label: '1.6+ Years Experience', detail: 'Full-Stack / MERN dev' },
  { label: 'Full-Stack Delivery', detail: 'React.js, Node.js, TS' },
  { label: 'Proficient in Backend', detail: 'APIs, auth & databases' },
  { label: 'Payment Integrations', detail: 'Stripe, Flutterwave, PayFast, Authorize.Net' },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    index: '01',
    title: 'Backend Development',
    subtitle: 'Strong backend proficiency — building resilient APIs, auth flows, and business logic.',
    items: [
      { name: 'Node.js', level: 'Core', note: 'Server runtime & async workflows' },
      { name: 'Express.js', level: 'Core', note: 'Routing, middleware & REST services' },
      { name: 'TypeScript', level: 'Core', note: 'Typed domain logic & maintainable APIs' },
      { name: 'JavaScript', level: 'Core', note: 'ES6+ backend & full-stack code' },
      { name: 'REST API Development', level: 'Core', note: 'Resource design & validation' },
      { name: 'Authentication & Authorization', level: 'Core', note: 'Role-based access control' },
      { name: 'JWT', level: 'Production', note: 'Stateless session & token flows' },
      { name: 'Socket.IO', level: 'Working', note: 'Real-time event communication' },
      { name: 'Third-Party API Integration', level: 'Production', note: 'External service orchestration' },
      { name: 'Stripe', level: 'Production', note: 'Payments, checkout & subscriptions' },
      { name: 'Flutterwave', level: 'Production', note: 'Multi-currency payment gateway integration' },
      { name: 'PayFast', level: 'Production', note: 'Payment gateway & transaction callbacks' },
      { name: 'Authorize.Net', level: 'Production', note: 'Card payment processing & API flows' },
      { name: 'SMTP / Email Integration', level: 'Production', note: 'Transactional email delivery' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Development',
    subtitle: 'Working across modern UI frameworks to connect APIs cleanly with user workflows.',
    items: [
      { name: 'React.js', level: 'Production', note: 'Component-driven interfaces' },
      { name: 'Redux', level: 'Working', note: 'Centralized application state' },
      { name: 'HTML5', level: 'Production', note: 'Semantic accessible markup' },
      { name: 'CSS3', level: 'Production', note: 'Layout, flexbox & grid' },
      { name: 'Tailwind CSS', level: 'Production', note: 'Utility-first design systems' },
      { name: 'JavaScript (ES6+)', level: 'Core', note: 'Modern client-side logic' },
      { name: 'Responsive Web Design', level: 'Production', note: 'Desktop, tablet & mobile' },
    ],
  },
  {
    id: 'databases',
    index: '03',
    title: 'Databases',
    subtitle: 'Data modeling, schema structure, and query operations across document and relational engines.',
    items: [
      { name: 'MongoDB', level: 'Core', note: 'Document modeling & aggregations' },
      { name: 'Mongoose', level: 'Core', note: 'Schemas, hooks & validation' },
      { name: 'PostgreSQL', level: 'Production', note: 'Relational schema design & SQL' },
      { name: 'MS SQL', level: 'Working', note: 'Enterprise relational queries' },
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Tools & Technologies',
    subtitle: 'Day-to-day workflow tooling for testing, source control, containerization, and deployment.',
    items: [
      { name: 'Git', level: 'Core', note: 'Version control & branching' },
      { name: 'GitHub', level: 'Core', note: 'Collaboration & pull requests' },
      { name: 'Postman', level: 'Core', note: 'API testing & collections' },
      { name: 'Docker', level: 'Working', note: 'Containerized dev environments' },
      { name: 'Render', level: 'Ecosystem', note: 'Backend service hosting' },
      { name: 'Netlify', level: 'Ecosystem', note: 'Frontend deployments' },
      { name: 'VS Code', level: 'Core', note: 'Primary development IDE' },
    ],
  },
];

export const approaches: ApproachItem[] = [
  {
    index: '01',
    title: 'Backend Engineering',
    description:
      'Building scalable APIs and structured server-side business logic designed for clarity, predictability, and long-term maintainability.',
    tags: ['Node.js', 'Express.js', 'TypeScript'],
    iconName: 'server',
  },
  {
    index: '02',
    title: 'Database Architecture',
    description:
      'Designing efficient document and relational data models, indexing strategies, and reliable query patterns across MongoDB and SQL engines.',
    tags: ['MongoDB', 'PostgreSQL', 'MS SQL'],
    iconName: 'database',
  },
  {
    index: '03',
    title: 'API Development',
    description:
      'Crafting clean, well-validated REST APIs with consistent contracts, structured error handling, and seamless frontend consumption.',
    tags: ['REST', 'Validation', 'Error Handling'],
    iconName: 'code',
  },
  {
    index: '04',
    title: 'Authentication & Security',
    description:
      'Implementing token-based authentication, multi-role access control (RBAC), and protected routes across admin, provider, and customer panels.',
    tags: ['JWT', 'RBAC', 'Security Headers'],
    iconName: 'shield',
  },
  {
    index: '05',
    title: 'Full-Stack Integration',
    description:
      'Connecting React.js interfaces cleanly with backend services, state management, and real-time events for cohesive end-to-end delivery.',
    tags: ['React.js', 'Redux', 'Socket.IO'],
    iconName: 'layers',
  },
  {
    index: '06',
    title: 'Third-Party & Payment Integrations',
    description:
      'Integrating multiple payment gateways, subscription billing, transactional email services, and external APIs directly into core product workflows.',
    tags: ['Stripe', 'Flutterwave', 'PayFast', 'Authorize.Net'],
    iconName: 'plug',
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'mern-internship',
    role: 'Full-Stack Development Intern',
    companyPlaceholder: profileConfig.currentCompany,
    periodPlaceholder: profileConfig.internshipDates,
    durationLabel: '3 Months',
    summary:
      'Started my journey at Live Deftsoft Informatics with a hands-on 3-month internship (from 23 July 2025), contributing to full-stack web development workflows before converting to a full-time role in the same company.',
    responsibilities: [
      'Assisted in building and testing REST APIs using Node.js and Express.js.',
      'Worked on MongoDB and SQL database queries, schemas, and CRUD workflows.',
      'Supported React.js frontend integration with backend services.',
      'Collaborated with senior developers on debugging, code reviews, and feature delivery.',
    ],
    stack: ['Node.js', 'Express.js', 'React.js', 'MongoDB', 'JavaScript', 'Git'],
  },
  {
    id: 'software-engineer',
    role: 'Full-Stack Developer (Software Engineer) / MERN Stack',
    companyPlaceholder: profileConfig.currentCompany,
    periodPlaceholder: profileConfig.employmentDates,
    durationLabel: 'Current Role',
    summary:
      'After completing the internship, joined Live Deftsoft Informatics full-time as a Full-Stack / MERN Stack Developer (Software Engineer) with strong backend proficiency across healthcare, freelancing marketplace, and service-provider platforms.',
    responsibilities: [
      'Developing end-to-end full-stack web applications using React.js, Node.js, Express.js, and TypeScript.',
      'Building RESTful APIs and implementing scalable server-side business logic.',
      'Designing and managing MongoDB and SQL databases.',
      'Developing authentication, JWT, and role-based authorization systems.',
      'Integrating React.js frontend interfaces cleanly with backend APIs.',
      'Working with TypeScript for maintainable and structured application code.',
      'Integrating multiple payment gateways including Stripe, Flutterwave, PayFast, and Authorize.Net.',
      'Collaborating with frontend developers, project managers, and clients.',
      'Debugging issues and improving application performance.',
    ],
    stack: [
      'MERN Stack',
      'TypeScript',
      'MongoDB',
      'PostgreSQL',
      'Stripe',
      'Flutterwave',
      'PayFast',
      'Authorize.Net',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'vizmo-vision',
    index: '01',
    title: 'Vismo Vision / Donum Visums',
    subtitle: 'Healthcare Vision Screening Platform & Admin Operations',
    category: 'Healthcare / Vision Screening Platform',
    badge: 'Flagship Production Platform',
    description:
      'A healthcare platform focused on vision screening that helps users undergo different vision-related screening tests and view their screening results, supported by a dedicated administrative control panel.',
    highlightsLabel: 'My Backend & Platform Contributions',
    contributions: [
      'Developed backend APIs using Node.js, Express.js, and TypeScript.',
      'Worked on backend architecture and MongoDB database integration.',
      'Developed the admin panel backend functionality.',
      'Implemented authentication and role-based access for admin, provider, and patient users.',
      'Developed provider and patient management APIs.',
      'Worked on screening session management and screening result handling.',
      'Integrated Stripe payment and subscription-related functionality.',
      'Implemented email-based communication and integrations.',
      'Supported real-time application functionality.',
    ],
    stack: [
      'Node.js',
      'Express.js',
      'TypeScript',
      'MongoDB',
      'RBAC',
      'Stripe',
      'Socket.IO',
      'SMTP',
    ],
    links: [
      { label: 'Visit Website', href: 'https://donumvismus.com/', kind: 'primary' },
      { label: 'Visit Admin Panel', href: 'https://admin.donumvismus.com/', kind: 'secondary' },
    ],
    layoutVariant: 'flagship',
  },
  {
    id: 'skills-and-trade',
    index: '02',
    title: 'Skills and Trade',
    subtitle: 'Two-Sided Freelancing & Service Marketplace',
    category: 'Freelancing / Service Marketplace',
    badge: 'Marketplace Workflow System',
    description:
      'A freelancing marketplace similar in concept to Upwork, connecting clients with service providers. Clients can create jobs or projects, while freelancers and providers can explore opportunities, apply for projects, and submit quotations.',
    highlightsLabel: 'My Contributions',
    contributions: [
      'Developed backend APIs and business logic.',
      'Worked on client and service-provider workflows.',
      'Implemented job and project management functionality.',
      'Developed application and quotation-related workflows.',
      'Integrated PayFast payment gateway workflows.',
      'Worked on database operations and API integrations.',
      'Supported communication between frontend and backend systems.',
    ],
    stack: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'React.js', 'PayFast', 'Authentication'],
    links: [
      { label: 'Visit Website', href: 'https://www.skillsandtrade.com/', kind: 'primary' },
    ],
    layoutVariant: 'reversed',
  },
  {
    id: 'dom-cantoroyale',
    index: '03',
    title: 'Domcanto Royal',
    subtitle: 'Multi-Category Service Provider & Quotation Marketplace',
    category: 'Service Provider Marketplace',
    badge: 'Multi-Vendor Platform',
    description:
      'A service-provider marketplace that connects customers with businesses and vendors across multiple service categories, helping customers discover vendors, compare service providers, and request quotations.',
    categories: [
      'Gastronomy',
      'Construction',
      'Dentistry',
      'General Mechanics',
      'Other Professional Services',
    ],
    highlightsLabel: 'My Contributions',
    contributions: [
      'Developed backend APIs and application functionality.',
      'Worked on service category management.',
      'Implemented vendor and business profile-related functionality.',
      'Developed service quotation workflows.',
      'Integrated Stripe payment gateway functionality.',
      'Supported customer and vendor interactions.',
      'Worked on vendor selection based on ratings and customer requirements.',
      'Integrated frontend and backend functionality.',
    ],
    stack: ['Node.js', 'Express.js', 'REST APIs', 'Stripe', 'Database Ops', 'Quotations', 'Frontend Integration'],
    links: [
      { label: 'Visit Website', href: 'https://domcantoroyal.com/user', kind: 'primary' },
    ],
    layoutVariant: 'editorial',
  },
];
