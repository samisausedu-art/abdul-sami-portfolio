import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";
import { github, profile } from "../data/portfolioData";

export default function GithubStats() {
  const base = "https://github-readme-stats.vercel.app/api";
  const theme =
    "&hide_border=true&bg_color=00000000&title_color=5EA1FF&icon_color=34D8A3&text_color=B7C3D9";

  return (
    <section id="github" className="section-shell">
      <SectionHeading
        eyebrow="$ git log --stats"
        title="GitHub Activity"
        description="A live snapshot of my open-source contributions and coding activity."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard
          hover={false}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden"
        >
          <img
            src={`${base}?username=${github.username}&show_icons=true${theme}`}
            alt="Abdul Sami Mahar's GitHub statistics"
            loading="lazy"
            className="w-full"
          />
        </GlassCard>

        <GlassCard
          hover={false}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="overflow-hidden"
        >
          <img
            src={`${base}/top-langs/?username=${github.username}&layout=compact${theme}`}
            alt="Abdul Sami Mahar's most used languages"
            loading="lazy"
            className="w-full"
          />
        </GlassCard>
      </div>

      <motion.div
        className="mt-6 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <a
          href={profile.social.github}
          target="_blank"
          rel="noreferrer"
          className="btn-ghost inline-flex"
        >
          View Full GitHub Profile →
        </a>
      </motion.div>
    </section>
  );
}
