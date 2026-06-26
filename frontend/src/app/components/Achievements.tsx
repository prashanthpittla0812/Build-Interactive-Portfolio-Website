import { motion } from "motion/react";
import { Trophy, Star, Code, Zap } from "lucide-react";

export function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: "AWS Cloud Foundations Certified",
      description: "Perfect score of 900/900",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Code,
      title: "Open Source Contributor",
      description: "Active contributions to Swecha projects",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Zap,
      title: "Backend API Development",
      description: "Real-time ASR transcription systems",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Star,
      title: "Production DevOps Experience",
      description: "GitLab CI/CD & Docker containerization",
      color: "from-violet-500 to-fuchsia-500",
    },
  ];

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-950/10 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-400 via-rose-400 to-fuchsia-400 bg-clip-text text-transparent">
            Achievements & Highlights
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-amber-500 via-rose-500 to-fuchsia-500 mx-auto rounded-full shadow-lg shadow-rose-500/50" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-3xl p-6 border border-white/20 hover:border-rose-400/50 transition-all duration-500 group relative overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-rose-500/20"
            >
              {/* Decorative gradient */}
              <div className={`absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br ${achievement.color} opacity-20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700`} />

              <div className="relative z-10 flex items-start gap-4">
                <div className={`bg-gradient-to-br ${achievement.color} w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}>
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-amber-400 group-hover:via-rose-400 group-hover:to-fuchsia-400 group-hover:bg-clip-text transition-all duration-500">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-200">{achievement.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
