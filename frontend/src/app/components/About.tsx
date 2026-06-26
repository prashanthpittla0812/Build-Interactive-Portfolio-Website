import { motion } from "motion/react";
import { Code2, Sparkles, Database } from "lucide-react";

export function About() {
  const interests = [
    {
      icon: Code2,
      title: "Full Stack Development",
      description: "Building end-to-end web applications with modern technologies",
      gradient: "from-cyan-500 to-blue-500",
    },
    {
      icon: Sparkles,
      title: "AI & Machine Learning",
      description: "Creating intelligent solutions with cutting-edge AI technologies",
      gradient: "from-violet-500 to-purple-500",
    },
    {
      icon: Database,
      title: "Backend Engineering",
      description: "Designing scalable backend systems and RESTful APIs",
      gradient: "from-fuchsia-500 to-pink-500",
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 mx-auto rounded-full shadow-lg shadow-violet-500/50" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.01 }}
          className="relative bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/20 mb-12 shadow-2xl shadow-violet-500/10 hover:shadow-violet-500/20 hover:border-cyan-400/30 transition-all duration-500 overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-violet-500/5 to-fuchsia-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <p className="text-lg md:text-xl text-gray-200 leading-relaxed text-center max-w-4xl mx-auto relative z-10">
            I'm an undergraduate B.Tech CSE student at{" "}
            <span className="text-cyan-400 font-bold">ICFAI Hyderabad</span>, passionate about
            building impactful software products and scalable backend systems. I love contributing to{" "}
            <span className="text-fuchsia-400 font-bold">open source</span> and exploring the
            intersection of web development and artificial intelligence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {interests.map((interest, index) => (
            <motion.div
              key={interest.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="relative bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-cyan-400/50 transition-all duration-500 group overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${interest.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              <div className={`bg-gradient-to-br ${interest.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg relative z-10`}>
                <interest.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white relative z-10">{interest.title}</h3>
              <p className="text-gray-300 relative z-10">{interest.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
