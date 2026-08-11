import { motion } from "framer-motion";

export default function StatsCard({
  number,
  label,
  className = "",
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -8, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        delay,
      }}
      className={`
        absolute
        ${className}
      `}
    >
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-6 py-5 shadow-2xl hover:scale-105 transition-all duration-300">

        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
          {number}
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          {label}
        </p>

      </div>
    </motion.div>
  );
}