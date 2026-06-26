import { motion } from "motion/react";
import { FolderGit2, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";

export function Projects() {
  const projects = [
    {
      title: "KnowledgeX Copilot",
      subtitle: "University Analytics and Learning Assistant",
      period: "May 2026 – Present",
      description: "AI-powered university analytics and learning assistant with RAG-based chatbot and multimodal document processing",
      technologies: ["React", "FastAPI", "PostgreSQL", "Generative AI", "RAG", "OCR", "ASR"],
      highlights: [
        "Built a RAG-based chatbot for answering academic and institutional queries",
        "Integrated OCR and ASR pipelines to process uploaded documents and audio files",
        "Implemented RBAC authentication, authorization, and SMTP-based institutional email verification",
      ],
      gradient: "from-cyan-500 to-violet-500",
    },
    {
      title: "Copy-Move Forgery Detection in Digital Images",
      subtitle: "Academic Project",
      period: "Feb – Apr 2025",
      description: "AI-based image forgery detection system using advanced computer vision and pattern recognition techniques",
      technologies: ["Python", "OpenCV", "NumPy", "Computer Vision"],
      highlights: [
        "Designed block-matching and pattern-recognition techniques for tampering detection",
        "Validated the system using multiple datasets to improve reliability and accuracy",
      ],
      gradient: "from-violet-500 to-fuchsia-500",
    },
  ];

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/10 via-transparent to-purple-950/10" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 mx-auto rounded-full shadow-lg shadow-orange-500/50" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.04, y: -12 }}
              className="bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-orange-400/50 transition-all duration-500 group relative overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-orange-500/20"
            >
              {/* Decorative gradient orb */}
              <div className={`absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-br ${project.gradient} opacity-20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700`} />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className={`bg-gradient-to-br ${project.gradient} w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <FolderGit2 className="w-8 h-8 text-white" />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-gray-400 hover:text-white hover:bg-gradient-to-br hover:from-white/20 hover:to-white/10 backdrop-blur-sm transition-all duration-300"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </Button>
                </div>

                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:via-violet-400 group-hover:to-fuchsia-400 group-hover:bg-clip-text transition-all duration-500">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400 mb-1 italic">{project.subtitle}</p>
                <p className="text-xs text-gray-500 mb-4">{project.period}</p>

                <p className="text-gray-200 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-2 mb-6">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.gradient} mt-2 flex-shrink-0 shadow-sm`} />
                      <p className="text-gray-200 text-sm">{highlight}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-gradient-to-r from-white/10 to-white/5 border border-white/20 rounded-full text-sm text-gray-200 hover:bg-gradient-to-r hover:from-white/20 hover:to-white/10 hover:border-white/30 transition-all duration-300 shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            size="lg"
            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border-white/30 hover:bg-gradient-to-br hover:from-orange-500/20 hover:to-rose-500/20 hover:border-orange-400/50 text-white hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300"
          >
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
