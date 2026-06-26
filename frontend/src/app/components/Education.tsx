import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";

export function Education() {
  const education = [
    {
      degree: "B.Tech in Computer Science Engineering",
      institution: "ICFAI Hyderabad",
      period: "2022 – Present",
      cgpa: "8.33",
      color: "from-cyan-500 to-blue-500",
    },
    {
      degree: "Intermediate (PCM)",
      institution: "Narayana College",
      period: "2022",
      cgpa: "9.46",
      color: "from-violet-500 to-fuchsia-500",
    },
    {
      degree: "Secondary School Certificate",
      institution: "Sri SaiRam High School",
      period: "2020",
      cgpa: "9.80",
      color: "from-emerald-500 to-teal-500",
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Education
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 mx-auto rounded-full shadow-lg shadow-cyan-500/50" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500/50 via-violet-500/50 to-emerald-500/50 rounded-full shadow-lg shadow-violet-500/30" />

          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className={`hidden md:block absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-r ${edu.color} ring-4 ring-slate-900/50 shadow-lg shadow-${edu.color.split(' ')[1]}/50`} />

              <div className={`flex-1 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -8 }}
                  className="relative bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/20 hover:border-cyan-400/50 transition-all duration-500 group overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-cyan-500/20"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  <div className="flex items-start gap-4 relative z-10">
                    <div className={`bg-gradient-to-br ${edu.color} w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                      <GraduationCap className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                        {edu.degree}
                      </h3>
                      <p className="text-cyan-400 mb-2 font-medium">{edu.institution}</p>
                      <div className="flex flex-wrap gap-3 items-center">
                        <span className="text-gray-300">{edu.period}</span>
                        <span className="px-4 py-1.5 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 rounded-full text-emerald-300 text-sm font-bold shadow-lg shadow-emerald-500/20">
                          CGPA: {edu.cgpa}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
