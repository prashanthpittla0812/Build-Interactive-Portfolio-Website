import { motion } from "motion/react";
import { Award, CheckCircle2 } from "lucide-react";

export function Certifications() {
  const certifications = [
    {
      title: "AWS Academy Graduate",
      subtitle: "Cloud Foundations",
      issuer: "Amazon Web Services",
      score: "900/900",
      skills: [
        "IAM (Identity & Access Management)",
        "EC2 (Elastic Compute Cloud)",
        "S3 (Simple Storage Service)",
        "VPC (Virtual Private Cloud)",
        "Load Balancing",
        "Auto Scaling",
        "AWS Lambda",
      ],
    },
  ];

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/10 via-transparent to-blue-950/10" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
            Certifications
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 mx-auto rounded-full shadow-lg shadow-teal-500/50" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.02, y: -8 }}
              className="bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/20 hover:border-teal-400/50 transition-all duration-500 group relative overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-teal-500/20"
            >
              {/* Decorative gradient */}
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />

              <div className="relative z-10">
                <div className="flex items-start gap-6 mb-8">
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-500 w-18 h-18 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg shadow-emerald-500/50">
                    <Award className="w-9 h-9 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-xl text-teal-400 font-semibold mb-2">{cert.subtitle}</p>
                    <p className="text-gray-300 mb-3 font-medium">{cert.issuer}</p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 rounded-full shadow-lg shadow-emerald-500/20">
                      <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                      <span className="text-emerald-300 font-bold">Perfect Score: {cert.score}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h4 className="text-lg font-semibold text-white mb-4">Skills Acquired:</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {cert.skills.map((skill, idx) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-white/10 to-white/5 border border-white/20 rounded-xl hover:bg-gradient-to-r hover:from-emerald-500/20 hover:to-teal-500/20 hover:border-emerald-400/40 transition-all duration-300 shadow-sm hover:shadow-md"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 shadow-sm" />
                        <span className="text-gray-200 text-sm font-medium">{skill}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
