import { motion } from "motion/react";
import { Briefcase, Calendar } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      role: "Software Engineer Intern",
      company: "Motivity Labs",
      location: "Hyderabad",
      period: "May 2026 – Present",
      current: true,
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
      period: "January 2026 – May 2026",
      current: false,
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
      period: "June 2024 – August 2024",
      current: false,
      highlights: [
        "Developed responsive web applications using HTML, CSS, JavaScript, React, and MongoDB",
        "Collaborated on feature development and code reviews in a team environment",
      ],
    },
  ];

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 mx-auto rounded-full shadow-lg shadow-fuchsia-500/50" />
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.02, y: -8 }}
              className="bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/20 hover:border-fuchsia-400/50 transition-all duration-500 group relative overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-fuchsia-500/20"
            >
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-violet-500/15 to-fuchsia-500/15 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />

              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-gradient-to-br from-violet-500 to-fuchsia-500 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg shadow-violet-500/50">
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-2xl md:text-3xl font-bold text-white">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="px-4 py-1.5 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 rounded-full text-emerald-300 text-sm font-bold animate-pulse shadow-lg shadow-emerald-500/30">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-xl text-fuchsia-400 font-bold mb-2">{exp.company}</p>
                    <div className="flex flex-wrap gap-4 text-gray-400">
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                      <span>📍 {exp.location}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pl-0 md:pl-18">
                  {exp.highlights.map((highlight, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 + idx * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 mt-2 flex-shrink-0 shadow-lg shadow-violet-500/50" />
                      <p className="text-gray-200 leading-relaxed">{highlight}</p>
                    </motion.div>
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
