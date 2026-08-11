import { motion } from "framer-motion";

export default function CodeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{
        opacity: 1,
        x: 0,
        y: [0, -10, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
      }}
      className="absolute -right-10 top-10 hidden lg:block"
    >
      <div className="w-80 rounded-3xl border border-white/10 bg-slate-900/80 backdrop-blur-2xl shadow-[0_10px_60px_rgba(0,0,0,.45)] overflow-hidden">

        {/* Header */}
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">

          <span className="h-3 w-3 rounded-full bg-red-500"></span>
          <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
          <span className="h-3 w-3 rounded-full bg-green-500"></span>

          <p className="ml-auto text-xs text-slate-400">
            developer.js
          </p>

        </div>

        {/* Code */}
        <div className="p-5 font-mono text-sm leading-7">

          <p>
            <span className="text-purple-400">const</span>{" "}
            <span className="text-cyan-400">developer</span>{" "}
            <span className="text-white">=</span>{" "}
            <span className="text-white">{"{"}</span>
          </p>

          <p className="ml-5">
            <span className="text-orange-400">name</span>
            <span className="text-white">:</span>{" "}
            <span className="text-green-400">
              "Prasad Naidu"
            </span>
            ,
          </p>

          <p className="ml-5">
            <span className="text-orange-400">role</span>
            <span className="text-white">:</span>{" "}
            <span className="text-green-400">
              "Associate Product Engineer"
            </span>
            ,
          </p>

          <p className="ml-5">
            <span className="text-orange-400">skills</span>
            <span className="text-white">:</span>{" "}
            <span className="text-white">[</span>
          </p>

          <p className="ml-10 text-green-400">
            "Python",
          </p>

          <p className="ml-10 text-green-400">
            "React",
          </p>

          <p className="ml-10 text-green-400">
            "Django",
          </p>

          <p className="ml-10 text-green-400">
            "MySQL"
          </p>

          <p className="ml-5 text-white">
            ]
          </p>

          <p className="text-white">
            {"}"};
          </p>

        </div>
      </div>
    </motion.div>
  );
}