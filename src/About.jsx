import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";
import { about } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="section-shell">
      <SectionHeading
        eyebrow="$ cat about.md"
        title="About Me"
        description="A quick rundown of who I am and how I approach building things."
      />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              className="text-ink-300 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {p}
            </motion.p>
          ))}
        </div>

        <GlassCard className="h-fit">
          <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Quick Facts
          </h3>
          <dl className="mt-5 space-y-4">
            {about.highlights.map((h) => (
              <div key={h.label} className="flex items-start justify-between gap-4 border-b border-white/5 pb-3 last:border-none">
                <dt className="text-sm text-ink-500">{h.label}</dt>
                <dd className="text-right text-sm font-medium text-ink-100">{h.value}</dd>
              </div>
            ))}
          </dl>
        </GlassCard>
      </div>
    </section>
  );
}
