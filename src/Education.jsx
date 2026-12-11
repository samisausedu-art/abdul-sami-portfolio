import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="section-shell">
      <SectionHeading
        eyebrow="$ cat education.log"
        title="Education"
        description="Academic path that laid the groundwork for my technical direction."
      />

      <div className="relative border-l border-white/10 pl-8 sm:pl-10">
        {education.map((e, i) => (
          <motion.div
            key={e.degree}
            className="relative mb-12 last:mb-0"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <span className="absolute -left-[41px] sm:-left-[49px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-emerald-400/40 bg-base-900">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-glow-emerald" />
            </span>

            <div className="glass-panel p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-ink-100">
                  {e.degree}
                </h3>
                <span className="font-mono text-xs text-emerald-400">{e.period}</span>
              </div>
              <p className="mt-1 text-sm text-blue-400">{e.institute}</p>
              <p className="mt-3 text-sm text-ink-300 leading-relaxed">{e.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
