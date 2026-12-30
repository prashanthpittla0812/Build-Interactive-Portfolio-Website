import knowledgexShot from "../assets/projects/knowledgex.webp";
import supplysphereShot from "../assets/projects/supplysphere.webp";

// All portfolio text lives here. Edit this file to update the site and the assistant.
// Sources: Prashanth's resume (src/imports/prashanth-pittla-resume.pdf) and the public repositories linked below.

export const profile = {
  name: "Prashanth Pittla",
  headline: "Full-Stack Developer | AI/ML Engineer",
  summary:
    "I build web applications end to end, and AI features that read documents, transcribe speech and answer questions.",
  email: "prashanthpittla0812@gmail.com",
  phone: "+91 72870 90812",
  phoneHref: "tel:+917287090812",
  linkedin: "https://linkedin.com/in/prashanth-pittla",
  github: "https://github.com/prashanthpittla0812",
  location: "Hyderabad, India",
};

export const about = {
  intro:
    "I'm an Associate Software Engineer at Motivity Labs in Hyderabad. I work across full-stack development, computer vision and AI integration, using React, TypeScript, Python, FastAPI and PostgreSQL.",
  journey:
    "I started with responsive web apps at Acuwin Solutions in 2024, then built speech and OCR features at Viswam.ai / Swecha. Now I work on face recognition features and test them as thoroughly as I build them.",
  cards: [
    {
      id: "fullstack",
      title: "Full-stack development",
      text: "React and TypeScript front ends, REST APIs in FastAPI, and data in PostgreSQL and MongoDB.",
    },
    {
      id: "ai",
      title: "AI/ML engineering",
      text: "Face recognition and liveness detection, speech and text recognition, and retrieval-augmented assistants.",
    },
    {
      id: "practice",
      title: "Testing and quality",
      text: "Functional, regression, API and authorization testing, with defects tracked in Azure DevOps.",
    },
    {
      id: "education",
      title: "Education",
      text: "B.Tech in Computer Science & Engineering at ICFAI University, Hyderabad, 2022 to 2026, with a CGPA of 8.33.",
    },
  ],
};

export type Job = {
  role: string;
  company: string;
  initials: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    role: "Associate Software Engineer",
    company: "Motivity Labs",
    initials: "ML",
    period: "May 2026 – Present",
    summary: "Face recognition features, from model research to testing.",
    points: [
      "Researched and benchmarked models for face detection, recognition and liveness detection, including YOLOv8n-face, ArcFace and MiniFASNetV2.",
      "Built face recognition system features end to end, including live camera streaming, REST API integration and attendance modules.",
      "Ran functional, UI, regression, API, integration, authorization and data-validation testing.",
      "Designed test cases from user stories, and tracked defects in Azure DevOps.",
      "Worked with development and QA teams to investigate issues and validate fixes.",
    ],
    stack: ["YOLOv8", "ArcFace", "REST APIs", "Azure DevOps", "Functional testing", "Regression testing", "API testing", "Authorization testing"],
  },
  {
    role: "AI/ML Engineer",
    company: "Viswam.ai / Swecha",
    initials: "VS",
    period: "Jan 2026 – May 2026",
    summary: "AI-powered application features, from models to interface.",
    points: [
      "Developed AI-powered features end to end using React, TypeScript, Python, FastAPI and PostgreSQL.",
      "Integrated speech recognition and OCR models into backend services.",
      "Built and shipped REST APIs and frontend components in a Docker-based workflow.",
    ],
    stack: ["React", "TypeScript", "Python", "FastAPI", "REST APIs", "PostgreSQL", "ASR", "OCR", "Docker"],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Acuwin Solutions Pvt. Ltd.",
    initials: "AS",
    period: "Jun 2024 – Aug 2024",
    summary: "Responsive web applications in a team environment.",
    points: [
      "Built and maintained responsive web applications using HTML, CSS, JavaScript, React and MongoDB.",
      "Debugged production issues and took part in peer code reviews.",
    ],
    stack: ["React", "JavaScript", "HTML", "CSS", "MongoDB"],
  },
];

export type Project = {
  id: string;
  title: string;
  period: string;
  context: string;
  summary: string;
  problem: string;
  solution: string;
  details: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  image?: string;
  art?: "speech" | "face" | "hospital" | "forgery";
};

const GH = profile.github;

export const projects: Project[] = [
  {
    id: "knowledgex",
    title: "KnowledgeX Copilot",
    period: "May 2026 – Present",
    context: "Team project",
    summary: "A university analytics and learning assistant that answers questions from course material.",
    problem: "Course knowledge is spread across documents and recordings, so students struggle to find answers quickly.",
    solution: "Uploaded documents and audio are converted to text, indexed, and used by a chatbot to answer questions.",
    details: [
      "Retrieval-augmented chatbot for academic and institutional questions.",
      "Text recognition (OCR) and speech recognition (ASR) pipelines for uploaded files.",
      "Role-based access for students, faculty and administrators.",
      "Email verification for institutional accounts.",
      "Quiz generation, study plans and attendance tracking.",
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "LangChain", "ChromaDB", "Generative AI", "RAG", "OCR", "ASR"],
    repo: `${GH}/KnowledgeX-Copilot-University-Analytics-and-Learning-Assistant`,
    demo: "https://knowledge-x-copilot-university-anal.vercel.app",
    image: knowledgexShot,
  },
  {
    id: "speech",
    title: "Telugu Speech-to-Text SaaS",
    period: "Jan 2026 – May 2026",
    context: "Company project, Viswam.ai / Swecha",
    summary: "A multi-tenant platform that transcribes Telugu speech.",
    problem: "Spoken Telugu has to be turned into text before software can store, search or process it.",
    solution: "A web platform where separate organizations can transcribe audio using the Swecha Gonthuka speech model.",
    details: [
      "React and TypeScript front end with a FastAPI backend.",
      "Celery and Redis run transcription jobs in the background.",
      "Multi-tenant data stored in PostgreSQL.",
      "Services packaged with Docker.",
    ],
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Celery", "Redis", "Docker", "ASR"],
    art: "speech",
  },
  {
    id: "frs",
    title: "Face Recognition and Attendance System",
    period: "May 2026 – Present",
    context: "Company project, Motivity Labs",
    summary: "Attendance management using live cameras and face recognition.",
    problem: "Manual attendance is slow, and photos or screens can be used to fool simple face checks.",
    solution: "Live camera streams feed attendance modules, with research into liveness detection to tell real faces from fakes.",
    details: [
      "Integrated live camera streams, attendance modules and backend REST APIs.",
      "Worked on role-based portals for different users.",
      "Benchmarked YOLOv8n-face, ArcFace and MiniFASNetV2 for production use.",
      "This is company work, so code and screenshots aren't shown here.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "REST APIs", "YOLOv8", "ArcFace"],
    art: "face",
  },
  {
    id: "supplysphere",
    title: "SupplySphere",
    period: "May 2026",
    context: "Full-stack project",
    summary: "A supply chain platform for inventory, orders, shipments and invoices.",
    problem: "Supply chain teams lose time when stock, orders and deliveries live in separate tools.",
    solution: "One application with role-based access for admins, warehouse managers, vendors and delivery staff.",
    details: [
      "FastAPI backend with separate modules for inventory, orders, shipments, invoices and vendors.",
      "Token-based sign-in, rate limiting and audit logs.",
      "React and TypeScript front end with analytics charts.",
      "Automated workflows for the frontend and backend on GitHub.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "REST APIs", "Docker"],
    repo: `${GH}/SupplySphere`,
    demo: "https://supply-sphere-five.vercel.app",
    image: supplysphereShot,
  },
  {
    id: "forgery",
    title: "Copy-Move Forgery Detection",
    period: "Feb 2025 – Apr 2025",
    context: "Academic project",
    summary: "Finds regions of an image that were copied and pasted within the same image.",
    problem: "Copy-move edits reuse pixels from the same photo, so they are hard to spot by eye.",
    solution: "The image is split into overlapping blocks, and blocks that match at a consistent offset are flagged.",
    details: [
      "Each 8×8 block is described by its quantized DCT coefficients.",
      "Blocks are sorted so that similar ones sit together and can be compared.",
      "Matches that share the same shift are kept, which filters out coincidences.",
      "Validated on multiple datasets, with an F1 check built into the tool.",
    ],
    stack: ["Python", "OpenCV", "NumPy"],
    repo: `${GH}/mittu0812`,
    art: "forgery",
  },
  {
    id: "hospital",
    title: "Hospital Management System",
    period: "Mar 2023 – Apr 2023",
    context: "Web application",
    summary: "Manages patients, doctors, appointments and billing in one place.",
    problem: "Hospital administration relies on repeated manual record keeping.",
    solution: "A web application on a structured SQL database that automates core hospital operations.",
    details: [
      "Modules for patients, appointments, doctors and billing.",
      "SQL schema designed for structured, efficient data management.",
    ],
    stack: ["SQL"],
    art: "hospital",
  },
];

export const moreProjects = [
  {
    title: "AI Knowledge Assistant",
    text: "Answers questions over text, PDFs, images and audio, with source citations.",
    href: `${GH}/AI_Agent`,
    action: "View code",
  },
  {
    title: "Attendance Notifier",
    text: "Lets teachers mark absences and message parents, with no server or sign-up.",
    href: "https://prashanthpittla0812.github.io/attendance-notifier/",
    action: "Open app",
  },
];

export const skillGroups = [
  { label: "Programming languages", skills: ["Python", "JavaScript", "TypeScript", "SQL", "C"] },
  { label: "Frontend", skills: ["React", "HTML", "CSS", "Tailwind CSS", "Vite", "shadcn/ui"] },
  { label: "Backend", skills: ["FastAPI", "REST APIs", "SQLAlchemy", "Celery", "Authentication"] },
  { label: "AI and machine learning", skills: ["Generative AI", "RAG", "OCR", "ASR", "OpenCV", "NumPy", "YOLOv8", "ArcFace", "ONNX", "TensorRT", "CUDA"] },
  { label: "Databases", skills: ["PostgreSQL", "MongoDB", "SQLite", "Redis"] },
  { label: "Cloud and DevOps", skills: ["AWS", "Docker", "CI/CD", "Azure DevOps"] },
  { label: "Testing", skills: ["Functional testing", "Regression testing", "API testing", "Authorization testing"] },
  { label: "Development tools", skills: ["Git", "GitHub", "GitLab", "Postman", "VS Code", "Jupyter"] },
];

export const education = [
  { title: "B.Tech, Computer Science & Engineering", place: "ICFAI University, Hyderabad", period: "2022 – 2026", score: "8.33", scoreLabel: "CGPA" },
  { title: "Higher Secondary: Maths, Physics & Chemistry", place: "Narayana College", period: "2022", score: "9.46", scoreLabel: "CGPA" },
  { title: "Secondary School", place: "Sri SaiRam High School", period: "2020", score: "9.80", scoreLabel: "CGPA" },
];

export const certification = {
  title: "AWS Academy Graduate: Cloud Foundations",
  place: "Amazon Web Services",
  period: "Apr 2025",
  score: "900 / 900",
  topics: ["IAM", "EC2", "S3", "VPC", "Load Balancing", "Auto Scaling", "Lambda"],
};

/** Where a skill shows up in the experience, projects and certification above. */
export function usedIn(skill: string): string[] {
  const has = (stack: string[]) => stack.includes(skill);
  return [
    ...experience.filter((e) => has(e.stack)).map((e) => e.company),
    ...projects.filter((p) => has(p.stack) || (skill === "Authentication" && ["knowledgex", "supplysphere"].includes(p.id))).map((p) => p.title),
    ...(skill === "AWS" ? [certification.title] : []),
  ];
}
