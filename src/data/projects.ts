import { ProjectRecord } from '../types/content';

export const projectsData: ProjectRecord[] = [
  {
    id: 'nl-2-db',
    title: 'Natural Language to SQL (NL2SQL)',
    tagline: 'Ask questions in plain English, get validated read-only SQL and query results.',
    category: 'AI / ML',
    technologies: ['Python', 'FastAPI', 'NVIDIA NIM', 'LangChain', 'LangGraph', 'RAG', 'SQL'],
    description:
      'Turns plain-English questions into SQL queries using FastAPI and NVIDIA NIM. I built a small LangGraph pipeline to pull the right schema context, write the SQL, validate that it is SELECT-only, and run it safely.',
    keyFeatures: [
      'Four-step LangGraph flow: schema lookup, SQL generation, validation, and execution.',
      'SQL guardrails reject anything that is not a read-only SELECT query.',
      'Low-latency inference backed by NVIDIA NIM endpoints.',
    ],
    githubUrl: 'https://github.com/Rudra130/nl-2-db',
    iconType: 'database',
  },
  {
    id: 'log-investigation',
    title: 'AI-Powered Log Investigation System',
    tagline: 'Query production error logs in plain English and get a quick root-cause summary.',
    category: 'Systems',
    technologies: ['Java', 'Spring Boot', 'Spring AI', 'LangGraph', 'SQL'],
    description:
      'Built at Salescode AI so engineers do not have to dig through raw tables by hand for every incident. You pick a time window, ask what failed, and Spring AI pulls matching logs and summarizes the likely cause.',
    keyFeatures: [
      'Read-only log lookup scoped to a selected time range.',
      'Summarizes recurring errors and probable root causes using Spring AI.',
      'SQL proxy layer blocks writes and limits AI queries to SELECT only.',
    ],
    githubUrl: 'https://github.com/Rudra130',
    iconType: 'brain',
  },
  {
    id: 'barternow',
    title: 'BarterNow: AI-Powered Sponsorship Platform',
    tagline: 'Two-sided marketplace matching brands with college and event organizers.',
    category: 'Full-Stack',
    technologies: ['Python', 'FastAPI', 'React', 'Express.js', 'Prisma', 'Razorpay'],
    description:
      'A platform where brands find and pay for event sponsorships in one place. I worked on the recommendation logic matching brand criteria with event audiences, Razorpay webhook handling, and campaign ROI views.',
    keyFeatures: [
      'Recommendation service matching sponsor filters with event audience profiles.',
      'Razorpay integration with idempotent webhooks so retries do not double-charge or drift state.',
      'Campaign dashboard tracking spend, deliverables, and response metrics.',
    ],
    githubUrl: 'https://github.com/Rudra130',
    iconType: 'code',
  },
  {
    id: 'food-delivery',
    title: 'Food Delivery System',
    tagline: 'Multi-vendor ordering app with auth, persistent cart, and order status updates.',
    category: 'Full-Stack',
    technologies: ['React', 'JavaScript', 'Spring Boot', 'Java', 'SQL', 'REST APIs'],
    description:
      'Full-stack ordering platform built with React and Spring Boot. Handles menus across multiple vendors, authentication, cart state, and order state transitions.',
    keyFeatures: [
      'Spring Boot REST API with clear separation between auth, catalog, and order services.',
      'React frontend tracking order progress from placement to delivery.',
      'Transactional checkout with explicit state-machine transitions.',
    ],
    githubUrl: 'https://github.com/Rudra130/Onlinefoodordering',
    liveUrl: 'https://github.com/Rudra130/OnlineFoodOrderingFrontend',
    iconType: 'cutlery',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI & Autonomous Workflows',
    tagline: 'Notebooks and prototypes testing LangGraph tool calling and multi-agent loops.',
    category: 'AI / ML',
    technologies: ['Python', 'Jupyter', 'LangGraph', 'LangChain', 'AI Agents', 'LLMs'],
    description:
      'A sandbox repo where I test multi-agent patterns: supervisor/worker routing, memory between turns, structured outputs, and basic evals to see where agents break.',
    keyFeatures: [
      'Graph setups splitting lookup, analysis, and verification into separate nodes.',
      'Tool calling with strict output schemas instead of free-form text.',
      'Small test harnesses to check whether an agent actually finishes the task.',
    ],
    githubUrl: 'https://github.com/Rudra130/agentic-ai',
    iconType: 'brain',
  },
  {
    id: 'seminar-allocation',
    title: 'Seminar & Auditorium Allocation Platform',
    tagline: 'Campus hall booking app with conflict checks and faculty/student roles.',
    category: 'Full-Stack',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'MERN Stack'],
    description:
      'Built on the MERN stack to stop double-bookings for college seminar halls and auditoriums. Student organizers request slots and faculty admins approve them.',
    keyFeatures: [
      'Server-side overlap check prevents double-booking the same room and slot.',
      'Separate permissions for student organizers and faculty approvers.',
      'Calendar-style view for checking open slots quickly.',
    ],
    githubUrl: 'https://github.com/Rudra130/SeminarAllocationApp',
    iconType: 'code',
  },
  {
    id: 'job-hunter',
    title: 'Job Hunter Automation',
    tagline: 'Scripted pipeline to pull, deduplicate, and track software engineering roles.',
    category: 'Tooling',
    technologies: ['TypeScript', 'Node.js', 'Automation', 'APIs'],
    description:
      'A small TypeScript tool I wrote to save time checking multiple job boards. It collects openings, drops duplicates, filters by stack, and exports them for tracking.',
    keyFeatures: [
      'Deduplicates listings across multiple boards and portal APIs.',
      'Simple rule-based filters for role title and tech stack.',
      'Exportable tracker for application status.',
    ],
    githubUrl: 'https://github.com/Rudra130/job-hunter',
    iconType: 'code',
  },
  {
    id: 'sign-check',
    title: 'SignCheck Verification System',
    tagline: 'FastAPI service comparing handwritten signatures using image preprocessing.',
    category: 'AI / ML',
    technologies: ['Python', 'Computer Vision', 'FastAPI', 'Image Processing'],
    description:
      'A computer vision prototype that cleans up scanned signatures and scores similarity against reference samples over a FastAPI endpoint.',
    keyFeatures: [
      'Thresholding, denoising, and contour extraction before comparison.',
      'Similarity score comparing stroke layout and geometry.',
      'REST API wrapped with FastAPI for easy integration.',
    ],
    githubUrl: 'https://github.com/Rudra130/sign-check',
    iconType: 'brain',
  },
  {
    id: 'event-hub',
    title: 'EventHub Next',
    tagline: 'Event listing and ticketing app built with the Next.js App Router.',
    category: 'Full-Stack',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React'],
    description:
      'An event discovery and RSVP app built to practice Next.js server components, dynamic routes, and responsive Tailwind layouts.',
    keyFeatures: [
      'Next.js App Router with server-rendered event pages.',
      'Responsive dark UI built with Tailwind CSS.',
      'Event creation and attendee registration flows.',
    ],
    githubUrl: 'https://github.com/Rudra130/event-hub-next',
    iconType: 'code',
  },
  {
    id: 'object-detection-yolo',
    title: 'YOLO Real-Time Object Detection',
    tagline: 'Local video and webcam detection demo using pretrained YOLO models.',
    category: 'AI / ML',
    technologies: ['Python', 'YOLO', 'OpenCV', 'PyTorch'],
    description:
      'Runs pretrained YOLO models over webcam feeds and video files with OpenCV to draw live bounding boxes and tune confidence thresholds.',
    keyFeatures: [
      'Webcam and video file inference loop with OpenCV.',
      'Configurable confidence threshold to trim false positives.',
      'Straightforward Python layout for swapping model weights.',
    ],
    githubUrl: 'https://github.com/Rudra130/ObjectDetectionYolo',
    iconType: 'brain',
  },
  {
    id: 'jobsforgeeks',
    title: 'JobsForGeeks',
    tagline: 'Tech, software, and AI job discovery across India and remote roles.',
    category: 'Full-Stack',
    technologies: ['React', 'Vercel', 'Full-Stack'],
    description:
      'Online job discovery and application tracking platform connecting job seekers across India and remote roles with official software, AI, and engineering job openings. Free accounts preview up to 5 latest matching roles, with Pro plans starting at ₹149/month.',
    keyFeatures: [
      'Personalized tech and AI job discovery filtered by stack and experience level.',
      'Application tracking linked directly to official company job postings.',
      'Free tier previewing up to 5 latest matching roles, with Pro subscriptions starting at ₹149/month.',
    ],
    liveUrl: 'https://www.jobsforgeeks.in/',
    iconType: 'code',
  },
  {
    id: 'vitpose',
    title: 'ViTPose vs ResNet',
    category: 'AI / ML',
    iconType: 'brain',
    tagline: 'A closer look at two ways to estimate human pose.',
    technologies: ['Computer Vision', 'ViTPose', 'ResNet'],
    description: 'A research review comparing transformer and convolutional backbones for predicting human keypoints. See the research section for the published comparison and its dataset.',
    keyFeatures: ['Transformer patch representations and convolutional features.', 'Keypoint estimation on MS COCO in the original ViTPose paper.'],
  },
  {
    id: 'rudraos',
    title: 'RudraOS',
    category: 'Full-Stack',
    iconType: 'code',
    tagline: 'An interactive portfolio built in front of you by six animated cursors.',
    technologies: ['Next.js', 'TypeScript', 'GSAP', 'Three.js', 'Vercel AI SDK'],
    description: 'A GSAP timeline coordinates six simulated collaborators as they assemble a live Next.js page. A separate assistant can filter projects and open a recruiter view.',
    keyFeatures: ['Interactive solar navigation built with React Three Fiber.', 'Local commands work without a model or API key.'],
    githubUrl: 'https://github.com/Rudra130/rudra-portfolio',
  },
];

export const featured = ['log-investigation', 'barternow', 'nl-2-db', 'jobsforgeeks', 'vitpose', 'rudraos'];
export const projectNames: Record<string, string> = {
  'log-investigation': 'AI Log Investigation System',
  'barternow': 'BarterNow',
  'nl-2-db': 'NL-2-DB',
};
