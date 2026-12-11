import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function ProgressBar({ name, level }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="w-full">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-body text-sm text-ink-100">{name}</span>
        <span className="font-mono text-xs text-emerald-400">
          {inView ? level : 0}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400 shadow-glow-blue"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
