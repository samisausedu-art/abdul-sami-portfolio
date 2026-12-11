import { FiAward } from "react-icons/fi";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";
import { certifications } from "../data/portfolioData";

export default function Certifications() {
  return (
    <section id="certifications" className="section-shell">
      <SectionHeading
        eyebrow="$ ls ./certifications"
        title="Certifications"
        description="Formal credentials backing up the hands-on work."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {certifications.map((c, i) => (
          <GlassCard
            key={c.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="flex items-start gap-4"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 text-emerald-400">
              <FiAward size={20} />
            </span>
            <div>
              <h3 className="font-display text-base font-semibold text-ink-100">
                {c.title}
              </h3>
              <p className="mt-1 text-sm text-ink-300">{c.issuer}</p>
              <p className="mt-1 font-mono text-xs text-blue-400">{c.year}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
