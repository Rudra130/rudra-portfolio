import { ProfileRecord } from '../types/content';

export const identity = {
  brand: 'RudraOS',
  site: 'rudratiwari.me',
  role: 'Backend & AI Engineer',
  introduction: 'I build backend systems, authentication services, and AI tools that help engineers investigate production issues.',
};

export const profileData: ProfileRecord = {
  name: 'Rudra Tiwari',
  nameHindi: 'रुद्र तिवारी',
  titles: ['Software Engineer', 'Backend & AI', 'B.Tech CSE ’26'],
  tagline: 'I build backend services, auth systems, and practical AI tools.',
  quote: 'Good software stays readable six months later.',
  summary:
    'Software Engineer working mostly in Java/Spring Boot, Python/FastAPI, and TypeScript. At Salescode AI I built shared OAuth 2.0/SSO auth across 10 services, added OpenTelemetry tracing, and shipped a self-service config portal so teams stop waiting on backend deploys. Outside work I build AI tools with LangGraph and RAG and practice DSA (1,200+ solved, 1812 LeetCode rating).',
  email: 'rudra.tiwari.4141@gmail.com',
  githubUrl: 'https://github.com/Rudra130',
  linkedinUrl: 'https://www.linkedin.com/in/rudratiwari1306/',
  resumePath: '/assets/resume.pdf',
  avatarPath: '/assets/user-photos/profile/profile-main.webp',
  education: {
    degree: 'B.Tech',
    major: 'Computer Science and Engineering',
    university: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    college: 'ABES Engineering College',
    location: 'Ghaziabad, Uttar Pradesh',
    duration: '2022 – 2026',
    graduationDate: 'May 2026',
    cgpa: '8.02/10',
  },
  experience: {
    company: 'Salescode AI',
    location: 'Gurugram, India',
    role: 'Software Engineer',
    duration: 'Oct 2025 – Sept 2026',
    highlights: [
      'Built Java/Spring Boot microservices and REST APIs for login, onboarding, password recovery, loyalty flows, and service-to-service auth.',
      'Implemented SSO and OAuth 2.0 (token issuance, refresh, revocation, and session validation) as a shared auth layer used by 10 services.',
      'Added OpenTelemetry structured logging and distributed tracing, and automated client onboarding across 7 clients/LOBs, cutting setup time to ~2 hours.',
      'Built an Auth Configuration Portal adopted by 10 LOBs so teams can update login flows, policies, and OTP providers without backend code changes.',
      'Added multi-device login with concurrent session tracking, per-device tokens, and individual device revocation across web, mobile, and tablet.',
    ],
  },
  skills: [
    {
      category: 'Languages',
      skills: ['Java', 'Python', 'SQL', 'JavaScript', 'TypeScript'],
    },
    {
      category: 'Backend & Systems',
      skills: ['Spring Boot', 'Spring AI', 'FastAPI', 'Microservices', 'Kafka', 'Node.js'],
    },
    {
      category: 'Applied AI',
      skills: [
        'LangChain',
        'LangGraph',
        'RAG',
        'Guardrails',
        'OpenAI SDK',
        'MCP',
        'Google ADK',
        'NVIDIA NIM',
        'Chroma / FAISS',
        'Spring AI',
      ],
    },
    {
      category: 'Frontend & UI',
      skills: [
        'React 19',
        'Three.js / R3F',
        'GSAP',
        'Tailwind CSS',
        'Framer Motion',
        'Figma',
      ],
    },
    {
      category: 'Databases & Cache',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
    },
    {
      category: 'Observability',
      skills: ['OpenTelemetry', 'Distributed Tracing', 'Structured Logging'],
    },
    {
      category: 'Tools',
      skills: ['Claude Code', 'Cursor', 'GitHub Copilot'],
    },
  ],
  certifications: [
    {
      name: 'Agentic AI Certified Foundations Associate',
      issuer: 'Oracle University',
      status: 'Verified',
      credentialUrl:
        'https://catalog-education.oracle.com/ords/certview/sharebadge?id=7BA8D764E39E938D6DFDD2DCAB8FB79691641BB4172B812392D5A4DDE37483AB',
      badgeImage: '/assets/certifications/oracle-agentic-ai.png',
      issueDate: 'October 2026',
      validUntil: 'October 2028',
      description:
        'Hands-on exam covering agent loops, tool calling, MCP servers, LangChain, OpenAI Agents SDK, and OCI Enterprise AI Agents.',
      skills: [
        'AI Agents',
        'LangChain',
        'OpenAI Agents SDK',
        'MCP',
        'OCI AI Agents',
        'Oracle AI DB',
      ],
    },
    {
      name: 'Oracle Cloud Infrastructure Certified Generative AI Professional',
      issuer: 'Oracle Cloud Infrastructure',
      status: 'Verified',
      issueDate: '2026',
      description:
        'Covers LLM fundamentals, fine-tuning trade-offs, retrieval pipelines, vector databases, and deploying models on OCI.',
      skills: ['LLMs', 'Fine-Tuning', 'OCI Gen AI', 'Vector DBs', 'RAG'],
    },
  ],
  honors: [
    {
      title: 'National scholarship holder',
      issuer: 'Ministry of Education, Government of India',
      date: 'Mar 2018',
      organization: 'SV Public School - India',
      description:
        'Awarded by the Ministry of Education for academic excellence, this prestigious scholarship recognizes merit and supports continued education for high-performing students.',
    },
  ],
  metrics: {
    experienceMonths: '1 Year',
    leetcodeCount: '600+',
    totalProblemsSolved: '1,200+',
    leetcodeRating: '1812',
    cgpa: '8.02 CGPA',
  },
};
