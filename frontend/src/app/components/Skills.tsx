import { motion } from "motion/react";
import { useState } from "react";

export function Skills() {
  const skillCategories = [
    {
      category: "Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "SQL", level: 80 },
        { name: "C", level: 75 },
        { name: "HTML/CSS", level: 90 },
      ],
      color: "from-cyan-500 to-blue-500",
    },
    {
      category: "Frontend",
      skills: [
        { name: "React", level: 85 },
        { name: "Tailwind CSS", level: 80 },
        { name: "Responsive Design", level: 85 },
      ],
      color: "from-violet-500 to-fuchsia-500",
    },
    {
      category: "Backend",
      skills: [
        { name: "FastAPI", level: 85 },
        { name: "REST APIs", level: 85 },
        { name: "PostgreSQL", level: 80 },
        { name: "MongoDB", level: 75 },
      ],
      color: "from-emerald-500 to-teal-500",
    },
    {
      category: "AI / ML",
      skills: [
        { name: "Generative AI", level: 80 },
        { name: "RAG", level: 80 },
        { name: "OCR / ASR", level: 75 },
        { name: "OpenCV", level: 80 },
        { name: "NumPy", level: 85 },
      ],
      color: "from-rose-500 to-pink-500",
    },
    {
      category: "Tools & DevOps",
      skills: [
        { name: "GitHub / GitLab", level: 85 },
        { name: "Docker", level: 80 },
        { name: "CI/CD", level: 75 },
        { name: "Postman", level: 85 },
        { name: "Azure DevOps", level: 70 },
      ],
      color: "from-amber-500 to-orange-500",
    },
    {
      category: "Concepts",
      skills: [
        { name: "Full Stack Development", level: 85 },
        { name: "OOP", level: 85 },
        { name: "Computer Vision", level: 80 },
        { name: "Auth & Authorization", level: 80 },
      ],
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 mx-auto rounded-full shadow-lg shadow-indigo-500/50" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              whileHover={{ scale: 1.03, y: -8 }}
              className="relative bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-3xl p-6 border border-white/20 hover:border-indigo-400/50 transition-all duration-500 group overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-indigo-500/20"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              <h3 className={`text-xl font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent relative z-10`}>
                {category.category}
              </h3>

              <div className="space-y-4 relative z-10">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: catIndex * 0.1 + skillIndex * 0.05 }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-200 text-sm font-semibold">{skill.name}</span>
                      <span className="text-gray-300 text-xs font-medium">{skill.level}%</span>
                    </div>
                    <div className="h-2.5 bg-white/10 rounded-full overflow-hidden border border-white/10">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full shadow-lg`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: catIndex * 0.1 + skillIndex * 0.05, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
