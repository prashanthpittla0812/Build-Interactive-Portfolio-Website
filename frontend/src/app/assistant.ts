import { certification, education, experience, moreProjects, profile, projects, skillGroups } from "./content";

// Answers come only from content.ts, so the assistant works on any static host
// and cannot invent facts about Prashanth.

const job = (e: (typeof experience)[number]) =>
  `${e.role} at ${e.company} (${e.period})\n${e.points.map((p) => `• ${p}`).join("\n")}`;
const project = (id: string) => {
  const p = projects.find((x) => x.id === id)!;
  const links = [p.demo && `Demo: ${p.demo}`, p.repo && `Code: ${p.repo}`].filter(Boolean).join("\n");
  return `${p.title} (${p.period}). ${p.context}.\n${p.summary} ${p.solution}\nBuilt with ${p.stack.join(", ")}.${links && `\n${links}`}`;
};
const contactText = `Email: ${profile.email}\nPhone: ${profile.phone}\nLinkedIn: ${profile.linkedin.replace("https://", "")}`;

type Topic = { words: string[]; weight: number; answer: () => string };

// Specific topics outweigh general ones: "projects at Motivity" should answer about Motivity.
const topics: Topic[] = [
  { weight: 3, words: ["knowledgex", "copilot", "university"], answer: () => project("knowledgex") },
  { weight: 3, words: ["forgery", "tamper", "copy-move", "image"], answer: () => project("forgery") },
  { weight: 3, words: ["hospital"], answer: () => project("hospital") },
  { weight: 3, words: ["telugu", "voice", "transcription"], answer: () => project("speech") },
  { weight: 3, words: ["face", "facial", "frs", "recognition", "liveness", "yolov8", "arcface"], answer: () => project("frs") },
  { weight: 3, words: ["supplysphere", "supply", "inventory"], answer: () => project("supplysphere") },
  { weight: 3, words: ["motivity"], answer: () => job(experience[0]) },
  { weight: 3, words: ["viswam", "swecha", "open source", "open-source"], answer: () => job(experience[1]) },
  { weight: 3, words: ["acuwin"], answer: () => job(experience[2]) },
  {
    weight: 3,
    words: ["aws", "cloud", "certification", "certifications", "certificate", "certified"],
    answer: () =>
      `${certification.title}, ${certification.period}. Score: ${certification.score}.\nTopics: ${certification.topics.join(", ")}.`,
  },
  {
    weight: 3,
    words: ["salary", "ctc", "notice", "relocate", "relocation", "available", "availability", "join", "joining"],
    answer: () => `That's best discussed with Prashanth directly.\n${contactText}`,
  },
  { weight: 2, words: ["contact", "email", "mail", "phone", "call", "reach", "linkedin", "hire", "interview"], answer: () => contactText },
  { weight: 2, words: ["testing", "qa", "test", "tests", "quality"], answer: () => `At Motivity Labs, Prashanth runs functional, UI, regression, API, integration, authorization and data-validation testing, designs test cases from user stories, and tracks defects in Azure DevOps.` },
  { weight: 2, words: ["resume", "cv"], answer: () => "Use the Download resume button at the top of this page to get the PDF." },
  { weight: 2, words: ["github", "code", "repository"], answer: () => `Prashanth's code is at ${profile.github.replace("https://", "")}.` },
  {
    weight: 2,
    words: ["ai", "ml", "rag", "ocr", "asr", "genai", "generative", "speech", "vision", "machine learning"],
    answer: () =>
      `Prashanth's AI work includes ${skillGroups[3].skills.join(", ")}.\n• KnowledgeX Copilot: a chatbot that answers from documents and audio.\n• Face Recognition and Attendance System: face detection, recognition and liveness models.\n• Telugu Speech-to-Text SaaS: a transcription platform.\n• Copy-Move Forgery Detection: computer vision with OpenCV.`,
  },
  {
    weight: 2,
    words: ["education", "degree", "college", "study", "studied", "cgpa", "gpa", "btech", "b.tech", "graduate", "graduation", "school", "icfai"],
    answer: () => education.map((e) => `• ${e.title}, ${e.place} (${e.period}): ${e.scoreLabel} ${e.score}`).join("\n"),
  },
  { weight: 1, words: ["current", "currently", "now"], answer: () => job(experience[0]) },
  {
    weight: 1.5,
    words: ["experience", "internship", "internships", "intern", "work", "worked", "job", "company", "companies", "role"],
    answer: () => `Prashanth has worked at three companies:\n${experience.map((e) => `• ${e.role}, ${e.company} (${e.period})`).join("\n")}`,
  },
  {
    weight: 1.5,
    words: ["project", "projects", "built", "portfolio"],
    answer: () =>
      [...projects.map((p) => `• ${p.title}: ${p.summary}`), ...moreProjects.map((p) => `• ${p.title}: ${p.text}`)].join("\n"),
  },
  {
    weight: 1.5,
    words: ["skill", "skills", "technology", "technologies", "tech", "stack", "language", "languages", "tools", "python", "react", "fastapi", "javascript", "sql", "postgresql", "mongodb", "typescript", "tailwind", "docker", "database", "databases", "backend", "frontend"],
    answer: () => skillGroups.map((g) => `• ${g.label}: ${g.skills.join(", ")}`).join("\n"),
  },
  { weight: 1, words: ["location", "located", "based", "city", "where", "hyderabad"], answer: () => `Prashanth is based in ${profile.location}.` },
  { weight: 1, words: ["who", "about", "yourself", "summary", "introduce", "prashanth"], answer: () => `${profile.name} is a full-stack developer and AI/ML engineer in ${profile.location}, currently ${experience[0].role} at ${experience[0].company}.` },
  { weight: 0.5, words: ["hi", "hello", "hey"], answer: () => "Hello! Ask me about Prashanth's experience, projects, skills or education." },
];

export const suggestions = [
  "What experience does Prashanth have?",
  "Tell me about KnowledgeX",
  "What AI work has Prashanth done?",
  "How can I contact Prashanth?",
];

export function answer(question: string): string {
  const text = ` ${question.toLowerCase().replace(/[^a-z0-9.\- ]+/g, " ").replace(/\.(?=\s|$)/g, " ").replace(/\s+/g, " ")} `;
  let best: Topic | undefined;
  let bestScore = 0;
  for (const topic of topics) {
    const score = topic.words.filter((w) => text.includes(` ${w} `)).length * topic.weight;
    if (score > bestScore) [best, bestScore] = [topic, score];
  }
  return (
    best?.answer() ??
    `I don't have an answer to that. I can cover experience, projects, skills, education and contact details, or you can email ${profile.email}.`
  );
}
