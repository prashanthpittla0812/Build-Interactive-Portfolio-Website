import { Brain, ClipboardCheck, Cloud, Code2, Cpu, Database, FileSearch, Infinity as Loop, KeyRound, Mic, Network, RefreshCw, ScanFace, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import {
  siC, siCss, siDocker, siFastapi, siGithub, siGitlab, siHtml5, siJavascript, siJupyter, siMongodb, siNumpy,
  siCelery, siGit, siNvidia, siOnnx, siRedis, siShadcnui, siSqlalchemy, siSqlite, siVite,
  siOpencv, siPostgresql, siPostman, siPython, siReact, siTailwindcss, siTypescript, type SimpleIcon,
} from "simple-icons";

const brands: Record<string, SimpleIcon> = {
  Python: siPython, JavaScript: siJavascript, TypeScript: siTypescript, C: siC, React: siReact, HTML: siHtml5, CSS: siCss,
  "Tailwind CSS": siTailwindcss, FastAPI: siFastapi, OpenCV: siOpencv, NumPy: siNumpy, PostgreSQL: siPostgresql,
  MongoDB: siMongodb, Docker: siDocker, GitHub: siGithub, GitLab: siGitlab, Postman: siPostman, Jupyter: siJupyter,
  Vite: siVite, "shadcn/ui": siShadcnui, SQLAlchemy: siSqlalchemy, Celery: siCelery, Redis: siRedis, SQLite: siSqlite,
  ONNX: siOnnx, TensorRT: siNvidia, CUDA: siNvidia, Git: siGit,
};
const generic: Record<string, LucideIcon> = {
  SQL: Database, "REST APIs": Network, Authentication: KeyRound, "Generative AI": Sparkles, RAG: Brain, OCR: FileSearch,
  ASR: Mic, AWS: Cloud, "CI/CD": Loop, "Azure DevOps": Loop, "VS Code": Code2,
  YOLOv8: Cpu, ArcFace: ScanFace, "Functional testing": ClipboardCheck, "Regression testing": RefreshCw, "API testing": Network,
  "Authorization testing": ShieldCheck,
};

export function SkillIcon({ name }: { name: string }) {
  const brand = brands[name];
  if (brand) return <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden><path d={brand.path} /></svg>;
  const Icon = generic[name] ?? Code2;
  return <Icon size={24} strokeWidth={1.75} aria-hidden />;
}
