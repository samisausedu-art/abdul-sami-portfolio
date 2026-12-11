import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";
import ProgressBar from "./ui/ProgressBar";
import { skills } from "../data/portfolioData";

const categories = ["Web", "Network", "Data", "Systems", "Tools"];

export default function Skills() {
  return (
    <section id="skills" className="section-shell">
      <SectionHeading
        eyebrow="$ ./run skills.sh"
        title="Skills & Technologies"
        description="A blend of software development and infrastructure expertise."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {categories.map((cat, ci) => {
          const items = skills.filter((s) => s.category === cat);
          if (!items.length) return null;
          return (
            <GlassCard
              key={cat}
              hover={false}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: ci * 0.08 }}
            >
              <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-blue-400">
                {cat}
              </h3>
              <div className="space-y-5">
                {items.map((s) => (
                  <ProgressBar key={s.name} name={s.name} level={s.level} />
                ))}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
