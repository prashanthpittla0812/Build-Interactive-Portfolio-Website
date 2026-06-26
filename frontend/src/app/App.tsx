import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bot, Mic, MessageSquare, X, Send, ChevronDown,
  Github, Linkedin, Mail, Download, Phone, MapPin, Calendar,
  Award, Trophy, Star, Code, Zap, Sparkles, Cpu, Layers,
  Shield, ArrowRight, Volume2, Menu, CheckCircle2, FolderGit2,
  GitBranch, Brain,
} from "lucide-react";
import resumePdf from "../imports/Resume__1_.pdf";
import profileImage from "../imports/profile.jpg";

// ─────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const EXPERIENCES = [
  {
    role: "Software Engineer Intern",
    company: "Motivity Labs",
    location: "Hyderabad",
    period: "May 2026 – Present",
    current: true,
    color: "from-cyan-500 to-blue-500",
    highlights: [
      "Developing enterprise web applications using React, FastAPI, and PostgreSQL",
      "Building and maintaining RESTful APIs with focus on scalability and performance",
      "Collaborating through GitLab workflows, code reviews, and Agile practices",
      "Utilizing Docker and CI/CD pipelines for deployment and environment management",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Viswam.ai / Swecha",
    location: "Hyderabad",
    period: "Jan 2026 – May 2026",
    current: false,
    color: "from-violet-500 to-purple-500",
    highlights: [
      "Developed backend services for speech technology solutions using Python, FastAPI, and PostgreSQL",
      "Worked with GitLab, CI/CD pipelines, and Docker-based deployments",
      "Contributed to open-source projects through bug fixes, UI improvements, and performance optimization",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Acuwin Solutions Pvt. Ltd.",
    location: "Hyderabad",
    period: "Jun 2024 – Aug 2024",
    current: false,
    color: "from-fuchsia-500 to-pink-500",
    highlights: [
      "Developed responsive web applications using HTML, CSS, JavaScript, React, and MongoDB",
      "Collaborated on feature development and code reviews in a team environment",
    ],
  },
];

const PROJECTS = [
  {
    title: "KnowledgeX Copilot",
    subtitle: "University Analytics & Learning Assistant",
    period: "May 2026 – Present",
    description:
      "AI-powered university analytics and learning assistant with RAG-based chatbot, multimodal document processing, and enterprise-grade authentication.",
    technologies: ["React", "FastAPI", "PostgreSQL", "Generative AI", "RAG", "OCR", "ASR"],
    highlights: [
      "Built a RAG-based chatbot for answering academic and institutional queries",
      "Integrated OCR and ASR pipelines to process uploaded documents and audio files",
      "Implemented RBAC authentication with SMTP-based institutional email verification",
    ],
    gradient: "from-cyan-500 to-violet-500",
    accentClass: "text-cyan-400",
  },
  {
    title: "Copy-Move Forgery Detection",
    subtitle: "Academic Project — Digital Image Forensics",
    period: "Feb 2025 – Apr 2025",
    description:
      "AI-based image forgery detection system using computer vision and pattern recognition to identify copy-move tampering in digital images.",
    technologies: ["Python", "OpenCV", "NumPy", "Computer Vision"],
    highlights: [
      "Designed block-matching and pattern-recognition techniques for tampering detection",
      "Validated the system using multiple datasets to improve reliability and accuracy",
    ],
    gradient: "from-violet-500 to-fuchsia-500",
    accentClass: "text-violet-400",
  },
];

const EDUCATION = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    institution: "ICFAI Hyderabad",
    period: "2022 – 2026",
    score: "CPI: 8.33",
    color: "from-cyan-500 to-blue-500",
  },
  {
    degree: "HSC — Mathematics, Physics & Chemistry",
    institution: "Narayana College",
    period: "2022",
    score: "Score: 9.46",
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    degree: "SSC — General Curriculum",
    institution: "Sri SaiRam High School",
    period: "2020",
    score: "Score: 9.80",
    color: "from-emerald-500 to-teal-500",
  },
];

const SKILL_CATEGORIES = [
  { label: "Languages", color: "cyan", skills: ["Python", "JavaScript", "SQL", "C", "HTML", "CSS"] },
  { label: "Frontend & Backend", color: "violet", skills: ["React.js", "FastAPI", "REST APIs", "Tailwind CSS"] },
  { label: "Databases", color: "blue", skills: ["PostgreSQL", "MongoDB"] },
  { label: "AI / ML", color: "fuchsia", skills: ["Generative AI", "RAG", "OCR", "ASR", "OpenCV", "NumPy"] },
  { label: "Tools & DevOps", color: "emerald", skills: ["GitHub", "GitLab", "Docker", "CI/CD", "Postman", "Azure DevOps", "VS Code", "Jupyter Notebook"] },
  { label: "Concepts", color: "amber", skills: ["Full Stack Development", "OOP", "Computer Vision", "Authentication & Authorization"] },
];

const ACHIEVEMENTS = [
  { icon: Trophy, title: "AWS Cloud Foundations", desc: "Perfect score 900/900 — Certified by Amazon Web Services", color: "from-amber-500 to-orange-500" },
  { icon: Code, title: "Open Source Contributor", desc: "Active contributions to Swecha open-source speech technology projects", color: "from-emerald-500 to-teal-500" },
  { icon: Zap, title: "3 Internship Roles", desc: "Professional experience across Motivity Labs, Viswam.ai, and Acuwin Solutions", color: "from-cyan-500 to-blue-500" },
  { icon: Star, title: "CGPA 8.33 / 10", desc: "Consistent academic excellence at ICFAI Hyderabad (2022–2026)", color: "from-violet-500 to-fuchsia-500" },
];

const CERT_SKILLS = ["IAM", "EC2", "S3", "VPC", "Load Balancing", "Auto Scaling", "AWS Lambda"];

// ─────────────────────────────────────────────────────────────
// PILL COLOR MAP
// ─────────────────────────────────────────────────────────────

const PILL: Record<string, string> = {
  cyan: "bg-cyan-500/10 border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20",
  violet: "bg-violet-500/10 border-violet-500/30 text-violet-300 hover:bg-violet-500/20",
  blue: "bg-blue-500/10 border-blue-500/30 text-blue-300 hover:bg-blue-500/20",
  fuchsia: "bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-300 hover:bg-fuchsia-500/20",
  emerald: "bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20",
  amber: "bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20",
};

// ─────────────────────────────────────────────────────────────
// SHARED COMPONENTS
// ─────────────────────────────────────────────────────────────

function SectionHeader({ title, gradient }: { title: string; gradient: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <h2
        className={`text-3xl md:text-5xl font-black mb-4 bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}
        style={{ fontFamily: "'Orbitron', sans-serif" }}
      >
        {title}
      </h2>
      <div className={`w-20 h-0.5 bg-gradient-to-r ${gradient} mx-auto rounded-full`} />
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-black/75 backdrop-blur-2xl border-b border-white/8 shadow-xl shadow-black/50" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <span
          className="text-lg font-black bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent cursor-pointer"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          PP
        </span>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-sm text-gray-400 hover:text-cyan-400 transition-colors duration-200 font-medium tracking-wide"
            >
              {link.label}
            </button>
          ))}
          <a
            href={resumePdf}
            download="Prashanth_Pittla_Resume.pdf"
            className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 text-sm font-medium hover:bg-cyan-500/20 hover:border-cyan-400/70 transition-all duration-300"
          >
            Resume
          </a>
        </div>

        <button
          className="md:hidden text-gray-400 hover:text-white transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/90 backdrop-blur-2xl border-t border-white/8 px-6 py-4 space-y-1"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="block w-full text-left text-gray-300 hover:text-cyan-400 py-2.5 text-sm border-b border-white/5 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ─────────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────────

function Hero() {
  const particles = Array.from({ length: 55 }, (_, i) => ({
    id: i,
    x: ((i * 41 + 17) % 100),
    y: ((i * 67 + 31) % 100),
    size: (i % 3) + 1,
    color:
      i % 3 === 0
        ? "rgba(34,211,238,0.55)"
        : i % 3 === 1
        ? "rgba(139,92,246,0.55)"
        : "rgba(217,70,239,0.45)",
    duration: 4 + (i % 5),
    delay: (i % 10) * 0.35,
  }));

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_20%_20%,rgba(34,211,238,0.07)_0%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_80%_80%,rgba(139,92,246,0.1)_0%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(217,70,239,0.04)_0%,transparent_100%)]" />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.025)_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size * 2 + 1,
            height: p.size * 2 + 1,
            background: p.color,
            boxShadow: `0 0 ${p.size * 6}px ${p.color}`,
          }}
          animate={{ y: [0, -44, 0], opacity: [0.3, 1, 0.3], scale: [1, 1.6, 1] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-medium mb-10"
        >
          <motion.div
            className="w-2 h-2 rounded-full bg-emerald-400"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <Sparkles className="w-3.5 h-3.5" />
          Available for Opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          className="font-black mb-6 leading-none tracking-tight"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <span className="block text-5xl md:text-7xl lg:text-8xl bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent drop-shadow-2xl mb-2">
            Prashanth
          </span>
          <span className="block text-4xl md:text-6xl lg:text-7xl text-white/85">Pittla</span>
        </motion.h1>

        {/* Role tags */}
        <motion.div
          className="flex flex-wrap gap-3 justify-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          {[
            { label: "Full Stack Developer", cls: "bg-cyan-500/10 border-cyan-500/35 text-cyan-300" },
            { label: "AI Engineer", cls: "bg-violet-500/10 border-violet-500/35 text-violet-300" },
            { label: "Backend Developer", cls: "bg-fuchsia-500/10 border-fuchsia-500/35 text-fuchsia-300" },
          ].map((t) => (
            <span key={t.label} className={`px-4 py-1.5 rounded-full text-sm font-medium border ${t.cls}`}>
              {t.label}
            </span>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-base md:text-lg text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Building scalable web applications and AI-powered solutions. Currently
          interning at{" "}
          <span className="text-cyan-400 font-semibold">Motivity Labs</span>, Hyderabad.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          {[
            { href: "https://linkedin.com/in/prashanth-pittla", Icon: Linkedin, hover: "hover:bg-cyan-500/15 hover:border-cyan-400/50 hover:text-cyan-400" },
            { href: "https://github.com/prashanthpittla", Icon: Github, hover: "hover:bg-violet-500/15 hover:border-violet-400/50 hover:text-violet-400" },
            { href: "mailto:prashanthpittla0812@gmail.com", Icon: Mail, hover: "hover:bg-fuchsia-500/15 hover:border-fuchsia-400/50 hover:text-fuchsia-400" },
          ].map(({ href, Icon, hover }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 transition-all duration-300 ${hover}`}
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}

          <a
            href={resumePdf}
            download="Prashanth_Pittla_Resume.pdf"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 hover:from-cyan-400 hover:to-violet-400 text-white font-semibold text-sm shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300"
          >
            <Download className="w-4 h-4" />
            Resume
          </a>

          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/15 hover:bg-white/10 hover:border-white/25 text-white font-semibold text-sm transition-all duration-300"
          >
            Contact Me
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          <span className="text-xs tracking-widest uppercase font-mono">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// ABOUT
// ─────────────────────────────────────────────────────────────

function About() {
  const stats = [
    { label: "Internships", value: "3", colorClass: "text-cyan-400" },
    { label: "CGPA", value: "8.33", colorClass: "text-violet-400" },
    { label: "Projects", value: "2+", colorClass: "text-fuchsia-400" },
    { label: "AWS Score", value: "900", colorClass: "text-emerald-400" },
  ];

  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="About Me" gradient="from-cyan-400 via-violet-400 to-fuchsia-400" />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              I am an undergraduate B.Tech CSE student at{" "}
              <span className="text-cyan-400 font-semibold">ICFAI Hyderabad</span>, passionate about
              building impactful software and AI-powered systems. Currently working as a
              Software Engineer Intern at{" "}
              <span className="text-violet-400 font-semibold">Motivity Labs</span>.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              I specialize in full-stack development using{" "}
              <span className="text-fuchsia-400 font-semibold">React, FastAPI, and PostgreSQL</span>, with
              growing expertise in Generative AI, RAG architectures, and computer vision. I love
              contributing to open source and building products that solve real problems.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {["Open Source", "AI Systems", "Backend Engineering", "DevOps"].map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/12 text-gray-400">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="p-7 rounded-2xl bg-white/4 border border-white/8 hover:border-white/18 backdrop-blur-sm text-center transition-all duration-300"
              >
                <div className={`text-4xl font-black mb-2 ${s.colorClass}`} style={{ fontFamily: "'Orbitron', sans-serif" }}>
                  {s.value}
                </div>
                <div className="text-sm text-gray-400 font-medium">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// EDUCATION
// ─────────────────────────────────────────────────────────────

function Education() {
  return (
    <section id="education" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.05)_0%,transparent_70%)]" />
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeader title="Education" gradient="from-emerald-400 via-cyan-400 to-blue-400" />

        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/60 via-violet-500/40 to-emerald-500/40" />

          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative pl-14 mb-8 last:mb-0"
            >
              <div className={`absolute left-3 top-5 w-4 h-4 rounded-full bg-gradient-to-br ${edu.color} ring-4 ring-[#03010d] shadow-lg -translate-x-1/2`} />
              <motion.div
                whileHover={{ x: 6 }}
                className="p-6 rounded-2xl bg-white/4 border border-white/8 hover:border-white/18 backdrop-blur-sm transition-all duration-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base md:text-lg font-bold text-white mb-1">{edu.degree}</h3>
                    <p className={`text-sm font-semibold bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}>
                      {edu.institution}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="block text-xs text-gray-500 font-mono mb-2">{edu.period}</span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/12 border border-emerald-500/30 text-emerald-300">
                      {edu.score}
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// EXPERIENCE
// ─────────────────────────────────────────────────────────────

function Experience() {
  return (
    <section id="experience" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader title="Experience" gradient="from-violet-400 via-fuchsia-400 to-pink-400" />

        <div className="space-y-6">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -5 }}
              className="relative p-6 md:p-8 rounded-2xl bg-white/4 border border-white/8 hover:border-white/18 backdrop-blur-sm group transition-all duration-400 overflow-hidden"
            >
              {/* Left accent bar */}
              <div className={`absolute left-0 top-4 bottom-4 w-0.5 bg-gradient-to-b ${exp.color} rounded-r-full`} />
              {/* Hover glow */}
              <div className={`absolute -top-20 -right-20 w-56 h-56 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-5 rounded-full blur-3xl transition-opacity duration-700`} />

              <div className="relative z-10">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-1.5">
                      <h3 className="text-lg md:text-xl font-bold text-white">{exp.role}</h3>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/12 border border-emerald-500/30 text-emerald-300 animate-pulse">
                          Current
                        </span>
                      )}
                    </div>
                    <p className={`font-semibold text-sm bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                      {exp.company}
                    </p>
                  </div>
                  <div className="text-xs text-gray-500 space-y-1 font-mono text-right">
                    <div className="flex items-center gap-1.5 justify-end">
                      <Calendar className="w-3 h-3" /> {exp.period}
                    </div>
                    <div className="flex items-center gap-1.5 justify-end">
                      <MapPin className="w-3 h-3" /> {exp.location}
                    </div>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.color} mt-2 flex-shrink-0`} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// PROJECTS
// ─────────────────────────────────────────────────────────────

function Projects() {
  return (
    <section id="projects" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.04)_0%,transparent_70%)]" />
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader title="Projects" gradient="from-amber-400 via-orange-400 to-rose-400" />

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              whileHover={{ y: -8 }}
              className="relative p-8 rounded-2xl bg-white/4 border border-white/8 hover:border-white/18 backdrop-blur-sm group transition-all duration-400 overflow-hidden flex flex-col"
            >
              <div className={`absolute -top-20 -right-20 w-72 h-72 bg-gradient-to-br ${proj.gradient} opacity-8 group-hover:opacity-15 rounded-full blur-3xl transition-opacity duration-700`} />

              <div className="relative z-10 flex flex-col flex-1">
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${proj.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <FolderGit2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-white mb-0.5 leading-snug">{proj.title}</h3>
                    <p className="text-xs text-gray-500 italic">{proj.subtitle}</p>
                    <p className="text-xs text-gray-600 font-mono mt-0.5">{proj.period}</p>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-5">{proj.description}</p>

                <ul className="space-y-2 mb-6 flex-1">
                  {proj.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2 text-gray-400 text-sm">
                      <ArrowRight className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${proj.accentClass}`} />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {proj.technologies.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/6 border border-white/10 text-gray-300 hover:border-white/22 transition-colors">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// SKILLS
// ─────────────────────────────────────────────────────────────

function Skills() {
  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="Technical Skills" gradient="from-blue-400 via-indigo-400 to-violet-400" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-white/4 border border-white/8 hover:border-white/18 backdrop-blur-sm transition-all duration-300"
            >
              <h3 className={`text-xs font-bold uppercase tracking-widest mb-4 font-mono ${PILL[cat.color].split(" ")[2]}`}>
                {cat.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-default transition-all duration-200 ${PILL[cat.color]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// AI TECHNOLOGIES
// ─────────────────────────────────────────────────────────────

function AITechSection() {
  const items = [
    { Icon: Brain, label: "Generative AI", desc: "LLM integration & prompt engineering" },
    { Icon: Layers, label: "RAG Architecture", desc: "Retrieval-Augmented Generation pipelines" },
    { Icon: Cpu, label: "OCR Pipeline", desc: "Optical Character Recognition integration" },
    { Icon: Volume2, label: "ASR Systems", desc: "Automatic Speech Recognition backends" },
    { Icon: Shield, label: "Computer Vision", desc: "OpenCV-based detection & analysis" },
    { Icon: GitBranch, label: "ML Workflows", desc: "Model integration in production systems" },
  ];

  return (
    <section className="py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/20 to-transparent" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.035)_1px,transparent_1px)] bg-[size:44px_44px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader title="AI Technologies" gradient="from-violet-400 via-fuchsia-400 to-pink-400" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ scale: 1.04, y: -4 }}
              className="flex items-center gap-4 p-5 rounded-xl bg-white/4 border border-white/8 hover:border-violet-400/35 hover:bg-violet-500/5 group transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-violet-500/15 border border-violet-400/25 flex items-center justify-center flex-shrink-0 group-hover:bg-violet-500/30 transition-all duration-300">
                <item.Icon className="w-5 h-5 text-violet-300" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white mb-0.5">{item.label}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// CERTIFICATIONS
// ─────────────────────────────────────────────────────────────

function Certifications() {
  return (
    <section id="certifications" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader title="Certifications" gradient="from-emerald-400 via-teal-400 to-cyan-400" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          whileHover={{ y: -4 }}
          className="relative p-8 md:p-10 rounded-2xl bg-white/4 border border-white/8 hover:border-emerald-400/35 backdrop-blur-sm group transition-all duration-400 overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-emerald-500/8 to-cyan-500/8 rounded-full blur-3xl group-hover:opacity-150 transition-opacity duration-700" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-start gap-6 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-emerald-500/25 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1">AWS Academy Graduate</h3>
                <p className="text-emerald-400 font-semibold mb-1">Cloud Foundations</p>
                <p className="text-gray-400 text-sm">Amazon Web Services</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/12 border border-emerald-500/30 self-start">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300 text-sm font-bold">900 / 900</span>
              </div>
            </div>

            <div className="border-t border-white/6 pt-6">
              <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mb-4">Skills Acquired</p>
              <div className="flex flex-wrap gap-2">
                {CERT_SKILLS.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/8 border border-emerald-500/22 text-emerald-300 hover:bg-emerald-500/18 transition-colors">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// ACHIEVEMENTS
// ─────────────────────────────────────────────────────────────

function Achievements() {
  return (
    <section id="achievements" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,70,239,0.04)_0%,transparent_70%)]" />
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader title="Achievements" gradient="from-amber-400 via-rose-400 to-fuchsia-400" />

        <div className="grid md:grid-cols-2 gap-5">
          {ACHIEVEMENTS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="flex items-center gap-5 p-6 rounded-2xl bg-white/4 border border-white/8 hover:border-white/18 backdrop-blur-sm group transition-all duration-300 overflow-hidden relative"
            >
              <div className={`absolute -top-10 -right-10 w-36 h-36 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-7 rounded-full blur-2xl transition-opacity duration-500`} />
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <div className="relative z-10">
                <h3 className="font-bold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// CONTACT
// ─────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const contactInfo = [
    { Icon: Mail, label: "Email", value: "prashanthpittla0812@gmail.com", href: "mailto:prashanthpittla0812@gmail.com" },
    { Icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/prashanth-pittla", href: "https://linkedin.com/in/prashanth-pittla" },
    { Icon: Phone, label: "Phone", value: "+91 7287090812", href: "tel:+917287090812" },
    { Icon: MapPin, label: "Location", value: "Hyderabad, India", href: "#" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name: "", email: "", message: "" }); }, 3000);
  };

  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="Get In Touch" gradient="from-cyan-400 via-blue-400 to-indigo-400" />

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <p className="text-gray-400 mb-6 leading-relaxed">
              Open to exciting opportunities in Full Stack Development, AI, and Backend Engineering.
              I would love to connect and discuss how I can contribute.
            </p>
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                target={info.href.startsWith("http") ? "_blank" : undefined}
                rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ x: 6 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/4 border border-white/8 hover:border-cyan-400/35 hover:bg-cyan-500/5 group transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-500/12 border border-cyan-500/25 flex items-center justify-center group-hover:bg-cyan-500/25 transition-all duration-300 flex-shrink-0">
                  <info.Icon className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{info.label}</p>
                  <p className="text-sm text-white font-medium">{info.value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {(["name", "email"] as const).map((field) => (
                <div key={field}>
                  <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-widest font-mono">
                    {field}
                  </label>
                  <input
                    type={field === "email" ? "email" : "text"}
                    value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    required
                    placeholder={field === "name" ? "Your name" : "your@email.com"}
                    className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-cyan-400/50 focus:bg-cyan-500/5 transition-all duration-300"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-widest font-mono">
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-cyan-400/50 focus:bg-cyan-500/5 transition-all duration-300 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 hover:from-cyan-400 hover:to-violet-400 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
              >
                <Send className="w-4 h-4" />
                {sent ? "Message Sent! ✓" : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-white/6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span
          className="text-sm font-black bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Prashanth Pittla
        </span>
        <p className="text-sm text-gray-600">© 2026 · Built with React & Tailwind CSS</p>
        <div className="flex items-center gap-4">
          <a href="https://linkedin.com/in/prashanth-pittla" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 transition-colors">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="https://github.com/prashanthpittla" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-violet-400 transition-colors">
            <Github className="w-4 h-4" />
          </a>
          <a href="mailto:prashanthpittla0812@gmail.com" className="text-gray-500 hover:text-fuchsia-400 transition-colors">
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────
// AI WIDGET — VOICE MODE
// ─────────────────────────────────────────────────────────────

type VoiceStatus = "idle" | "listening" | "thinking" | "speaking";

function VoiceMode({ onBack }: { onBack: () => void }) {
  const [status, setStatus] = useState<VoiceStatus>("idle");
  const [audioData, setAudioData] = useState<number[]>(Array(22).fill(3));
  
  const mediaStream = useRef<MediaStream | null>(null);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);
  const audioContext = useRef<AudioContext | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const animationFrame = useRef<number>();
  
  const isSpeaking = useRef(false);
  const silenceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const statusRef = useRef(status);

  useEffect(() => { statusRef.current = status; }, [status]);

  const processAudio = async (audioBlob: Blob) => {
    try {
      const formData = new FormData();
      formData.append("audio", audioBlob, "recording.webm");
      const sttRes = await fetch("http://localhost:8001/api/voice/speech-to-text", {
        method: "POST",
        body: formData,
      });
      if (!sttRes.ok) throw new Error("STT failed");
      const { text } = await sttRes.json();
      
      if (!text || text.trim() === "") {
         if (statusRef.current === "thinking") startListeningSession();
         return; 
      }

      const sessionId = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);
      const chatRes = await fetch("http://localhost:8001/api/chat", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
           messages: [{ role: "user", content: text }],
           session_id: sessionId
         })
      });
      if (!chatRes.ok) throw new Error("Chat failed");
      
      const reader = chatRes.body?.getReader();
      const decoder = new TextDecoder();
      let assistantResponse = "";
      
      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");
          for (const line of lines) {
            if (line.startsWith("data: ") && !line.includes("[DONE]")) {
              try {
                const data = JSON.parse(line.substring(6));
                if (data.content) assistantResponse += data.content;
              } catch(e) {}
            }
          }
        }
      }
      
      if (statusRef.current !== "thinking") return;
      
      statusRef.current = "speaking";
      setStatus("speaking");
      const ttsFormData = new FormData();
      ttsFormData.append("text", assistantResponse || "I am not sure what to say.");
      const ttsRes = await fetch("http://localhost:8001/api/voice/text-to-speech", {
        method: "POST",
        body: ttsFormData,
      });
      if (!ttsRes.ok) throw new Error("TTS failed");
      
      const audioBlobRes = await ttsRes.blob();
      const audioUrl = URL.createObjectURL(audioBlobRes);
      
      const speakingInterval = setInterval(() => {
         setAudioData(Array.from({ length: 22 }).map(() => 3 + Math.random() * 20));
      }, 100);
      
      const audio = new Audio(audioUrl);
      audio.onended = () => {
         clearInterval(speakingInterval);
         setAudioData(Array(22).fill(3));
         URL.revokeObjectURL(audioUrl);
         if (statusRef.current === "speaking") {
            startListeningSession();
         }
      };
      audio.play();
      
    } catch (error) {
      console.error("Voice pipeline error:", error);
      if (statusRef.current === "thinking" || statusRef.current === "speaking") {
         startListeningSession();
      }
    }
  };

  const startListeningSession = () => {
    if (!mediaStream.current) return;
    statusRef.current = "listening";
    setStatus("listening");
    setAudioData(Array(22).fill(3));
    audioChunks.current = [];
    isSpeaking.current = false;
    if (silenceTimer.current) {
        clearTimeout(silenceTimer.current);
        silenceTimer.current = null;
    }

    if (!mediaRecorder.current) {
        mediaRecorder.current = new MediaRecorder(mediaStream.current);
        mediaRecorder.current.ondataavailable = (e) => {
          if (e.data.size > 0) audioChunks.current.push(e.data);
        };
        mediaRecorder.current.onstop = () => {
           if (statusRef.current === "listening") {
              statusRef.current = "thinking";
              setStatus("thinking");
              setAudioData(Array(22).fill(3));
              const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
              processAudio(audioBlob);
           }
        };
    }
    mediaRecorder.current.start();
  };

  const startVoice = async () => {
    if (status !== "idle") return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStream.current = stream;
      
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        audioContext.current = new AudioCtx();
        analyser.current = audioContext.current.createAnalyser();
        const source = audioContext.current.createMediaStreamSource(stream);
        source.connect(analyser.current);
        analyser.current.fftSize = 256; 
        const bufferLength = analyser.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        
        const updateWaveform = () => {
          if (analyser.current) {
            analyser.current.getByteFrequencyData(dataArray);
            
            if (statusRef.current === "listening") {
               let sum = 0;
               for(let i=0; i<bufferLength; i++) sum += dataArray[i];
               const average = sum / bufferLength;
               
               if (average > 10) { 
                   if (!isSpeaking.current) isSpeaking.current = true;
                   if (silenceTimer.current) {
                       clearTimeout(silenceTimer.current);
                       silenceTimer.current = null;
                   }
               } else {
                   if (isSpeaking.current && !silenceTimer.current) {
                       silenceTimer.current = setTimeout(() => {
                           isSpeaking.current = false;
                           silenceTimer.current = null;
                           if (mediaRecorder.current && mediaRecorder.current.state === "recording") {
                               mediaRecorder.current.stop(); 
                           }
                       }, 2000); 
                   }
               }
            }

            if (statusRef.current === "listening") {
                const newAudioData = Array.from({ length: 22 }).map((_, i) => {
                  const index = Math.floor((i / 22) * (bufferLength / 2)); 
                  const value = dataArray[index];
                  return 3 + (value / 255) * 24;
                });
                setAudioData(newAudioData);
            }
            animationFrame.current = requestAnimationFrame(updateWaveform);
          }
        };
        updateWaveform();
      }

      startListeningSession();
    } catch (err) {
      console.error("Microphone access denied", err);
      setStatus("idle");
    }
  };

  const stopVoice = () => {
    statusRef.current = "idle";
    setStatus("idle");
    setAudioData(Array(22).fill(3));
    if (mediaRecorder.current && mediaRecorder.current.state === "recording") {
      mediaRecorder.current.stop();
    }
    if (mediaStream.current) {
      mediaStream.current.getTracks().forEach(t => t.stop());
      mediaStream.current = null;
    }
    if (animationFrame.current) cancelAnimationFrame(animationFrame.current);
    if (audioContext.current && audioContext.current.state !== 'closed') {
      audioContext.current.close();
    }
    if (silenceTimer.current) clearTimeout(silenceTimer.current);
  };

  useEffect(() => {
    return () => stopVoice();
  }, []);

  const gradients: Record<VoiceStatus, string> = {
    idle: "from-cyan-500 to-violet-500",
    listening: "from-red-400 to-rose-500",
    thinking: "from-violet-400 to-fuchsia-500",
    speaking: "from-emerald-400 to-cyan-400",
  };
  const labels: Record<VoiceStatus, string> = {
    idle: "Start Conversation",
    listening: "Listening... (Speak Now)",
    thinking: "Thinking...",
    speaking: "Speaking...",
  };
  const textColors: Record<VoiceStatus, string> = {
    idle: "text-gray-400",
    listening: "text-red-400",
    thinking: "text-violet-400",
    speaking: "text-emerald-400",
  };

  return (
    <div className="flex flex-col items-center h-full">
      <button
        onClick={() => { stopVoice(); onBack(); }}
        className="self-start flex items-center gap-1.5 text-xs text-gray-500 hover:text-white mb-6 transition-colors"
      >
        <X className="w-3.5 h-3.5" /> Back
      </button>

      {/* Avatar */}
      <div className="relative mb-8 flex items-center justify-center">
        {status !== "idle" && (
          <>
            <motion.div
              className={`absolute w-36 h-36 rounded-full bg-gradient-to-r ${gradients[status]}`}
              animate={{ scale: [1, 1.7, 1], opacity: [0.18, 0, 0.18] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className={`absolute w-28 h-28 rounded-full bg-gradient-to-r ${gradients[status]}`}
              animate={{ scale: [1, 1.45, 1], opacity: [0.22, 0, 0.22] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            />
          </>
        )}
        <motion.div
          className={`w-24 h-24 rounded-full bg-gradient-to-br ${gradients[status]} flex items-center justify-center shadow-2xl relative z-10`}
          animate={status !== "idle" ? { scale: [1, 1.06, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Bot className="w-12 h-12 text-white" />
        </motion.div>
      </div>

      <p className="text-base font-bold text-white mb-1" style={{ fontFamily: "'Orbitron', sans-serif" }}>
        Prashanth AI
      </p>
      <p className={`text-sm font-mono mb-6 ${textColors[status]}`}>{labels[status]}</p>

      {/* Waveform */}
      <div className="flex items-center gap-1 h-10 mb-7">
        {audioData.map((h, i) => (
          <div
            key={i}
            className={`w-1 rounded-full bg-gradient-to-t ${gradients[status]} transition-all duration-75 ease-out`}
            style={{ height: `${h}px` }}
          />
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={status === "idle" ? startVoice : stopVoice}
        className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
          status === "idle"
            ? `bg-gradient-to-r ${gradients.idle} text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/45`
            : "bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20"
        }`}
      >
        {status === "idle" ? (
          <span className="flex items-center justify-center gap-2">
            <Mic className="w-4 h-4" /> Start Conversation
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" /> End Conversation
          </span>
        )}
      </motion.button>

      <div className="mt-5 grid grid-cols-3 gap-2 w-full">
        {["Voice Cloning", "Interruptible", "Human-like"].map((f) => (
          <div key={f} className="p-2 rounded-lg bg-white/4 border border-white/8 text-center">
            <p className="text-xs text-gray-500">{f}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// AI WIDGET — CHAT MODE
// ─────────────────────────────────────────────────────────────

type Message = { role: "user" | "assistant"; content: string; id: number };

const SUGGESTED_QUESTIONS = [
  "Tell me about KnowledgeX Copilot",
  "Explain your internship experience",
  "What technologies do you know?",
  "Show your projects",
  "What is your AI experience?",
];

const KNOWLEDGE_SOURCES = [
  { emoji: "📄", label: "Resume" },
  { emoji: "💼", label: "Projects" },
  { emoji: "🐙", label: "GitHub" },
  { emoji: "🔗", label: "LinkedIn" },
  { emoji: "🌐", label: "Portfolio" },
];

function ChatMode({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I am Prashanth's AI assistant. Ask me anything about his projects, skills, internships, or experience!", id: 0 },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;
    
    const userMsg: Message = { role: "user", content: text.trim(), id: idRef.current++ };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const assistantMsgId = idRef.current++;
    setMessages((prev) => [...prev, { role: "assistant", content: "", id: assistantMsgId }]);

    try {
      const sessionId = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);
      const response = await fetch("http://localhost:8001/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
           messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
           session_id: sessionId 
        }),
      });

      if (!response.ok) throw new Error("Failed to fetch");
      const reader = response.body?.getReader();
      const decoder = new TextDecoder("utf-8");
      
      if (reader) {
        let assistantContent = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");
          
          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const dataStr = line.slice(6).trim();
              if (dataStr === "[DONE]") break;
              
              try {
                const data = JSON.parse(dataStr);
                if (data.content) {
                  assistantContent += data.content;
                  setMessages((prev) => prev.map(msg => 
                    msg.id === assistantMsgId ? { ...msg, content: assistantContent } : msg
                  ));
                }
              } catch (e) {
                // Ignore incomplete JSON chunks from split
              }
            }
          }
        }
      }
    } catch (error) {
      console.error(error);
      setMessages((prev) => prev.map(msg => 
        msg.id === assistantMsgId ? { ...msg, content: "Oops, something went wrong. Make sure the backend is running." } : msg
      ));
    } finally {
      setIsTyping(false);
    }
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isTyping]);

  const showSuggested = messages.length <= 1;

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/8 flex-shrink-0">
        <button onClick={onBack} className="text-gray-500 hover:text-white transition-colors">
          <X className="w-4 h-4" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center flex-shrink-0">
          <Bot className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-white" style={{ fontFamily: "'Orbitron', sans-serif" }}>Prashanth AI</p>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <p className="text-xs text-emerald-400">Online</p>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto space-y-3 mb-3 pr-0.5" style={{ scrollbarWidth: "none" }}>
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[88%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-gradient-to-br from-cyan-500 to-violet-500 text-white rounded-br-sm"
                  : "bg-white/7 border border-white/8 text-gray-200 rounded-bl-sm"
              }`}
            >
              {msg.content}
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-white/7 border border-white/8">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-gray-500"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.55, repeat: Infinity, delay: i * 0.13 }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {showSuggested && (
        <div className="mb-3 flex flex-wrap gap-1.5 flex-shrink-0">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              onClick={() => sendMessage(q)}
              className="text-xs px-2.5 py-1.5 rounded-full bg-white/4 border border-white/10 text-gray-500 hover:border-cyan-400/35 hover:text-cyan-300 transition-all duration-200"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      <div className="flex gap-2 flex-shrink-0">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
          placeholder="Ask me anything..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-white/4 border border-white/8 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-cyan-400/45 transition-colors"
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isTyping}
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-500 hover:from-cyan-400 hover:to-violet-400 flex items-center justify-center disabled:opacity-35 disabled:cursor-not-allowed transition-all duration-200 flex-shrink-0"
        >
          <Send className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// AI WIDGET — MODAL
// ─────────────────────────────────────────────────────────────

type AIMode = null | "voice" | "chat";

function AIAssistantModal({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<AIMode>(null);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.88, y: 16 }}
      transition={{ type: "spring", damping: 24, stiffness: 280 }}
      className="absolute bottom-20 right-0 w-[360px] max-w-[calc(100vw-2rem)] h-[570px] flex flex-col bg-[#080815]/96 border border-white/12 rounded-3xl shadow-2xl shadow-black/80 backdrop-blur-2xl overflow-hidden"
    >
      {/* Top shimmer line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/55 to-transparent" />
      {/* Inner glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.04)_0%,transparent_60%)] pointer-events-none" />

      <div className="flex-1 min-h-0 p-6 flex flex-col overflow-hidden">
        {mode === null && (
          <div className="flex flex-col h-full">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-600 hover:text-white transition-colors z-10">
              <X className="w-5 h-5" />
            </button>

            {/* Profile header */}
            <div className="text-center mb-6 flex-shrink-0">
              <div className="relative w-20 h-20 mx-auto mb-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center shadow-xl shadow-violet-500/30 overflow-hidden border-2 border-[#080815]">
                  <img src={profileImage} alt="Prashanth AI" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-emerald-400 border-2 border-[#080815] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
                </div>
              </div>
              <h3 className="text-lg font-black text-white mb-1" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                Prashanth AI
              </h3>
              <p className="text-xs text-gray-400 max-w-[220px] mx-auto">
                Ask me about my projects, skills, internships and experience
              </p>
            </div>

            {/* Mode buttons */}
            <div className="space-y-3 mb-6 flex-shrink-0">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMode("voice")}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-cyan-500/8 border border-cyan-500/25 hover:bg-cyan-500/16 hover:border-cyan-400/50 group transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-cyan-500/25 group-hover:scale-110 transition-transform duration-300">
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-white text-sm">Start Voice Conversation</p>
                  <p className="text-xs text-gray-500">Human-like voice with real-time responses</p>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMode("chat")}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-violet-500/8 border border-violet-500/25 hover:bg-violet-500/16 hover:border-violet-400/50 group transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-violet-500/25 group-hover:scale-110 transition-transform duration-300">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-white text-sm">Chat With Me</p>
                  <p className="text-xs text-gray-500">Ask questions via text chat</p>
                </div>
              </motion.button>
            </div>

            {/* Knowledge sources */}
            <div className="border-t border-white/7 pt-5 flex-shrink-0">
              <p className="text-xs text-gray-600 font-mono uppercase tracking-widest mb-3">Knowledge Sources</p>
              <div className="flex flex-wrap gap-2">
                {KNOWLEDGE_SOURCES.map((src) => (
                  <span key={src.label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/4 border border-white/8 text-xs text-gray-500">
                    {src.emoji} {src.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {mode === "voice" && <VoiceMode onBack={() => setMode(null)} />}
        {mode === "chat" && <ChatMode onBack={() => setMode(null)} />}
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// AI WIDGET — FLOATING BUTTON
// ─────────────────────────────────────────────────────────────

function AIAssistantWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>{open && <AIAssistantModal onClose={() => setOpen(false)} />}</AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        onClick={() => setOpen(!open)}
        className="relative flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 hover:from-cyan-400 hover:to-violet-400 text-white font-semibold text-sm shadow-2xl shadow-violet-500/45 hover:shadow-violet-500/65 transition-all duration-300"
      >
        {/* Pulse ring */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 -z-10"
          animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2.6, repeat: Infinity }}
        />
        <Bot className="w-5 h-5" />
        <span className="hidden sm:inline">Talk To Prashanth AI</span>
        <span className="sm:hidden">AI</span>
      </motion.button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────────────────────

import { Routes, Route } from "react-router";
import AuthPage from "./pages/AuthPage";
import AdminDashboard from "./pages/AdminDashboard";

function PortfolioHome() {
  return (
    <div className="min-h-screen bg-[#03010d] text-white overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Fixed ambient background glows */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-[700px] h-[700px] bg-cyan-500/4 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[700px] h-[700px] bg-violet-500/6 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-fuchsia-500/3 rounded-full blur-[180px]" />
      </div>

      <Navbar />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Projects />
      <Skills />
      <AITechSection />
      <Certifications />
      <Achievements />
      <Contact />
      <Footer />
      <AIAssistantWidget />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioHome />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}
