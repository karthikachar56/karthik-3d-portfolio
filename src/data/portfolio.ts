import truthlensImg from "../assets/art/truthlens.jpg";
import placementAiImg from "../assets/art/placement-ai.jpg";
import kauraHubImg from "../assets/art/kaura-hub.jpg";
import profileImg from "../assets/profile.jpg";

export type ProjectCategory = "AI & Agents" | "EdTech & Campus" | "Full-Stack Systems";

export type MotifType =
  | "prism"
  | "steps"
  | "rings"
  | "quads"
  | "waveform"
  | "frames"
  | "radar"
  | "dossier"
  | "seal"
  | "ledger"
  | "orbit"
  | "timeline"
  | "index"
  | "matrix";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  domainLabel: string;
  featured?: boolean;
  status: "Live" | "Open Source";
  image?: string;
  motif: MotifType;
  accent: string;
}

export const PROFILE = {
  name: "Karthik C M",
  shortName: "KARTHIK",
  role: "Computer Science & Engineering Student · AI & App Developer",
  headlineRole: "Software, Mobile & AI Systems Developer",
  location: "Chikkabanavara, Bengaluru - 560090, Karnataka, India",
  shortLocation: "Bengaluru, India",
  phone: "+91 7411490271",
  phoneRaw: "+917411490271",
  email: "Achark659@gmail.com",
  linkedin: "https://www.linkedin.com/in/karthik-c-m-8735893a0",
  linkedinHandle: "karthik-c-m-8735893a0",
  github: "https://github.com/karthikachar56",
  githubHandle: "karthikachar56",
  website: "https://karthikcm1.vercel.app",
  portrait: profileImg,
  summary:
    "Results-driven and detail-oriented Computer Science and Engineering student (9.0 CGPA) with hands-on experience building AI-driven web and mobile applications, RESTful APIs, and cloud database systems.",
  resumeSummary:
    "Results-driven and detail-oriented Computer Science and Engineering student with a strong academic foundation (CGPA: 9.0) and hands-on experience building AI-driven web and mobile applications. Proven ability to implement modern frontend frameworks, RESTful APIs, cloud databases, and AI pipelines across Vercel, Google Play Store, and Apple App Store. Seeking an entry-level position to contribute to innovative software development, system architecture, or IT solutions.",
  aboutBio: [
    "I am a Bachelor of Technology (B.Tech) Computer Science and Engineering student at Sapthagiri NPS University, Bengaluru (CGPA: 9.0), with hands-on experience building AI-driven web and mobile applications.",
    "Across Python, C, Java, Kotlin, TypeScript, Next.js, FastAPI, and Gemini AI APIs, I design and deploy responsive full-stack platforms, RESTful backends, and cloud-backed student tools across Vercel, Google Play Store, and Apple App Store. I am seeking an entry-level role to contribute to innovative software development, system architecture, or IT solutions.",
  ],
};

export const EDUCATION = [
  {
    institution: "Sapthagiri NPS University",
    location: "Bengaluru, Karnataka",
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    period: "August 2025 – Present (Pursuing)",
    score: "9.0 CGPA",
    highlights: [
      "Core focus on Data Structures & Algorithms, RESTful APIs, UI/UX Design, and Responsive App Development.",
      "Built and deployed campus-oriented web platforms including Student Attendance Management (SAMS), Result Management (SRMS), and SkillBridge.",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    id: "languages",
    code: "01",
    title: "Programming Languages",
    subtitle: "Core computation, systems & mobile logic",
    items: ["Python", "C", "Java", "Kotlin", "TypeScript", "JavaScript"],
  },
  {
    id: "ai-backend",
    code: "02",
    title: "AI, Backend & Databases",
    subtitle: "Real-time intelligence & persistent APIs",
    items: [
      "Gemini API & Live",
      "RESTful APIs",
      "Next.js",
      "FastAPI",
      "Node.js",
      "MongoDB",
      "Supabase",
    ],
  },
  {
    id: "hosting",
    code: "03",
    title: "Hosting & App Distribution",
    subtitle: "Multi-platform web & store pipelines",
    items: ["Vercel", "Google Play Store", "Apple App Store", "Docker"],
  },
  {
    id: "tools",
    code: "04",
    title: "Tools & Methodologies",
    subtitle: "Design craft & AI-accelerated workflows",
    items: [
      "Data Structures & Algorithms",
      "UI/UX & Responsive Design",
      "Antigravity & Windsurf",
      "VS Code",
      "Git & GitHub",
      "MS Office (Excel, Word)",
      "Digital Productivity with AI",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "truthlens",
    index: "01",
    title: "TruthLens",
    tagline: "AI Multimodal Digital Forensics & Deepfake Detection",
    description:
      "Multi-layer digital forensics platform combining SHA-256 & EXIF metadata checks, OpenCV Error Level Analysis (ELA), Gemini Vision reasoning, caption cross-verification, and downloadable PDF forensic dossiers.",
    category: "AI & Agents",
    stack: ["React 19", "TypeScript", "FastAPI", "OpenCV", "Gemini Vision", "Supabase"],
    liveUrl: "https://truthlens-nu-lovat.vercel.app",
    repoUrl: "https://github.com/karthikachar56/truthlens",
    domainLabel: "truthlens-nu-lovat.vercel.app",
    featured: true,
    status: "Live",
    image: truthlensImg,
    motif: "prism",
    accent: "#6ea8c9",
  },
  {
    id: "placement-ai",
    index: "02",
    title: "Placement AI Platform",
    tagline: "AI-Powered Career Preparation System",
    description:
      "Smart career preparation platform enabling adaptive mock interviews, resume scanning, and automated candidate readiness feedback loops for students, built for web, Android, and iOS deployment.",
    category: "AI & Agents",
    stack: ["React", "AI APIs", "Antigravity", "Windsurf", "Mobile Ready"],
    liveUrl: "https://placementai.kaurahub.com/",
    domainLabel: "placementai.kaurahub.com",
    featured: true,
    status: "Live",
    image: placementAiImg,
    motif: "steps",
    accent: "#c9a96e",
  },
  {
    id: "kaura-hub",
    index: "03",
    title: "KAURA Platform",
    tagline: "Student Digital Ecosystem Platform",
    description:
      "Student digital ecosystem uniting academic resources, digital profiles, custom schedules, and campus information grids across responsive web and mobile source builds.",
    category: "EdTech & Campus",
    stack: ["Full-Stack Web", "Android & iOS Ready", "REST APIs", "Vercel"],
    liveUrl: "https://www.kaurahub.com/",
    domainLabel: "kaurahub.com",
    featured: true,
    status: "Live",
    image: kauraHubImg,
    motif: "rings",
    accent: "#88b6cc",
  },
  {
    id: "skillbridge",
    index: "04",
    title: "SkillBridge (SSMS)",
    tagline: "Student Skill Discovery & AI Squad Builder",
    description:
      "College-wide talent discovery platform with 4 role portals (Student, Faculty, Recruiter, Admin), faculty certificate verification queue, AI Squad Builder, and Skill Gap Analyzer.",
    category: "Full-Stack Systems",
    stack: ["Python FastAPI", "React 19", "Tailwind v4", "MongoDB"],
    liveUrl: "https://skillmanagement-weld.vercel.app",
    repoUrl: "https://github.com/karthikachar56/skillmanagement",
    domainLabel: "skillmanagement-weld.vercel.app",
    status: "Live",
    motif: "quads",
    accent: "#6ea8c9",
  },
  {
    id: "voice-khata",
    index: "05",
    title: "Voice Khata (Assistance)",
    tagline: "Multilingual AI Voice Ledger for Kirana Stores",
    description:
      "Voice-first digital udhaar ledger built for noisy retail environments using a 3-tier Gemini AI cascade + Gemini Live WebSocket, <20ms deterministic Indic/English number normalization, and AES-256-GCM encryption.",
    category: "AI & Agents",
    stack: ["Python", "FastAPI", "Gemini Live", "React + Vite", "MongoDB"],
    repoUrl: "https://github.com/karthikachar56/assistance",
    domainLabel: "github.com/karthikachar56/assistance",
    status: "Open Source",
    motif: "waveform",
    accent: "#c9a96e",
  },
  {
    id: "interview-room",
    index: "06",
    title: "AI Interview Room",
    tagline: "Technical & Behavioral Mock Interview Engine",
    description:
      "Simulated technical and behavioral interview platform with real-time candidate tracking, Admin Control Room preview sync, Node/Express backend, and MongoDB persistence.",
    category: "AI & Agents",
    stack: ["Node.js", "Express", "MongoDB", "Docker"],
    liveUrl: "https://interview.kaurahub.com",
    repoUrl: "https://github.com/karthikachar56/interview",
    domainLabel: "interview.kaurahub.com",
    status: "Live",
    motif: "frames",
    accent: "#8aa7b8",
  },
  {
    id: "gyanguru",
    index: "07",
    title: "GyanGuru Alerts",
    tagline: "KEA & NEET Verified Seat Allotment Portal",
    description:
      "Automated state-wise KEA & NEET seat allotment verification engine pulling live updates from official portals and pushing verified alerts to students.",
    category: "Full-Stack Systems",
    stack: ["TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    liveUrl: "https://gyanguru.vercel.app",
    repoUrl: "https://github.com/karthikachar56/gyanguru",
    domainLabel: "gyanguru.vercel.app",
    status: "Live",
    motif: "radar",
    accent: "#72a99c",
  },
  {
    id: "ai-resume-builder",
    index: "08",
    title: "AI Resume Builder",
    tagline: "ATS-Optimized Resume Synthesizer",
    description:
      "Interactive resume creation platform crafting structured, ATS-friendly developer CVs with live preview and instant export.",
    category: "AI & Agents",
    stack: ["React", "Vite", "JavaScript", "ATS Optimizer"],
    liveUrl: "https://airesume.kaurahub.com",
    repoUrl: "https://github.com/karthikachar56/resume-builder",
    domainLabel: "airesume.kaurahub.com",
    status: "Live",
    motif: "dossier",
    accent: "#b99c72",
  },
  {
    id: "certicraft",
    index: "09",
    title: "CertiCraft Studio PRO",
    tagline: "WYSIWYG Certificate Designer & Bulk Exporter",
    description:
      "Interactive certificate studio with click-to-edit templates, HTML5 canvas digital signatures, dynamic circular crests, verification QR codes, and bulk multi-page PDF export.",
    category: "Full-Stack Systems",
    stack: ["JavaScript", "HTML5 Canvas", "QR Generation", "PDF Export"],
    liveUrl: "https://certificate-virid-kappa.vercel.app",
    repoUrl: "https://github.com/karthikachar56/certificate",
    domainLabel: "certificate-virid-kappa.vercel.app",
    status: "Live",
    motif: "seal",
    accent: "#c9a96e",
  },
  {
    id: "sams",
    index: "10",
    title: "SAMS — Attendance Portal",
    tagline: "Sapthagiri NPS University Attendance System",
    description:
      "Campus attendance management system tailored for Sapthagiri NPS University courses, enabling fast student tracking and academic reporting.",
    category: "EdTech & Campus",
    stack: ["Web App", "Database", "Academic Ops", "Vercel"],
    liveUrl: "https://studentattandance.vercel.app",
    domainLabel: "studentattandance.vercel.app",
    status: "Live",
    motif: "ledger",
    accent: "#6ea8c9",
  },
  {
    id: "student-ai-tutor",
    index: "11",
    title: "AI Student Tutor",
    tagline: "Personalized AI Learning Assistant",
    description:
      "Conversational AI tutoring web app helping students clarify technical concepts, debug code, and accelerate self-paced learning.",
    category: "AI & Agents",
    stack: ["AI Chatbot", "Auth Portal", "Vercel"],
    liveUrl: "https://studentaichatbot.vercel.app",
    domainLabel: "studentaichatbot.vercel.app",
    status: "Live",
    motif: "orbit",
    accent: "#7cb0c4",
  },
  {
    id: "event-hub",
    index: "12",
    title: "Campus Event Hub",
    tagline: "Workshop & Hackathon Scheduler",
    description:
      "Community scheduling, invitation grids, and event coordination hub built for university workshops, bootcamps, and hackathons.",
    category: "EdTech & Campus",
    stack: ["Next.js", "Kotlin", "Cloud DB", "Vercel"],
    liveUrl: "https://social-eetirp.vercel.app",
    repoUrl: "https://github.com/karthikachar56/social",
    domainLabel: "social-eetirp.vercel.app",
    status: "Live",
    motif: "timeline",
    accent: "#c29968",
  },
  {
    id: "srms",
    index: "13",
    title: "Result Management (SRMS)",
    tagline: "Fast Academic Grade & Record Query System",
    description:
      "High-speed student result lookup and academic record portal engineered for departmental grading pipelines.",
    category: "Full-Stack Systems",
    stack: ["HTML/JS", "Record Indexing", "Vercel"],
    liveUrl: "https://result-liard.vercel.app/",
    repoUrl: "https://github.com/karthikachar56/srms",
    domainLabel: "result-liard.vercel.app",
    status: "Live",
    motif: "index",
    accent: "#7fa6be",
  },
  {
    id: "mcq-engine",
    index: "14",
    title: "MCQ Assessment Engine",
    tagline: "Automated Technical Quiz Platform",
    description:
      "Interactive multiple-choice technical assessment engine for rapid timed skill evaluation and quiz analytics.",
    category: "EdTech & Campus",
    stack: ["JavaScript", "REST API", "Vercel"],
    liveUrl: "https://mcq-seven-chi.vercel.app",
    repoUrl: "https://github.com/karthikachar56/mcq",
    domainLabel: "mcq-seven-chi.vercel.app",
    status: "Live",
    motif: "matrix",
    accent: "#72a99c",
  },
];

export const CERTIFICATIONS = [
  {
    code: "CERT 01",
    title: "Python Programming Specialist",
    subtitle: "Core Syntax, OOP & Automation",
    description:
      "Deep dive into Python core syntax, object-oriented programming concepts, backend logic, and automation scripts.",
    tags: ["Python", "OOP", "Automation"],
  },
  {
    code: "CERT 02",
    title: "Microsoft Office Specialist (Excel & Word)",
    subtitle: "Data Processing & Documentation",
    description:
      "Professional training in advanced spreadsheets, computational data modeling, executive reporting, and document design.",
    tags: ["Excel", "Word", "Data Modeling"],
  },
  {
    code: "CERT 03",
    title: "Digital Productivity with AI",
    subtitle: "Generative AI & Workflow Optimization",
    description:
      "Training in leveraging generative AI models and prompt engineering to optimize software development workflows, scripting, and task automation.",
    tags: ["Generative AI", "AI APIs", "Prompt Engineering"],
  },
];

export const CHAPTERS = [
  { id: "home", index: "01", label: "Atrium" },
  { id: "about", index: "02", label: "Foundations" },
  { id: "projects", index: "03", label: "Pavilion" },
  { id: "certifications", index: "04", label: "Credentials" },
  { id: "contact", index: "05", label: "Connect" },
];
