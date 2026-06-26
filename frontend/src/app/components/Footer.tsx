import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-white/20 relative overflow-hidden backdrop-blur-sm">
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/30 via-violet-950/10 to-transparent" />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-gray-300 flex items-center justify-center gap-2 flex-wrap font-medium mb-2">
            <span>© 2026 Prashanth Pittla. Built with</span>
            <Heart className="w-4 h-4 text-rose-500 inline-block animate-pulse" />
            <span>using React & Tailwind CSS</span>
          </p>
          <p className="text-gray-400 text-sm">
            Designed for recruiters and tech enthusiasts
          </p>
          <div className="mt-4 w-32 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent mx-auto rounded-full" />
        </motion.div>
      </div>
    </footer>
  );
}
