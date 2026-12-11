import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <SectionHeading
        eyebrow="$ history | grep work"
        title="Experience"
        description="Where I've applied what I've learned so far."
      />

      <div className="space-y-6">
        {experience.map((e, i) => (
          <motion.div
            key={e.role}
            className="glass-panel p-6 sm:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-ink-100">
                {e.role} <span className="text-ink-500">· {e.org}</span>
              </h3>
              <span className="font-mono text-xs text-emerald-400">{e.period}</span>
            </div>
            <ul className="mt-4 space-y-2">
              {e.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-sm text-ink-300 leading-relaxed">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                  {pt}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
