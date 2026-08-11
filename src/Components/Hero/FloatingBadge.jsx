import { motion } from "framer-motion";

export default function FloatingBadge({
  icon,
  text,
  className = "",
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{
        opacity: 1,
        y: [0, -10, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        repeatType: "mirror",
        delay,
      }}
      className={`absolute flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 backdrop-blur-xl shadow-xl ${className}`}
    >
      <span className="text-lg">{icon}</span>

      <span className="text-sm font-medium text-white">
        {text}
      </span>
    </motion.div>
  );
}