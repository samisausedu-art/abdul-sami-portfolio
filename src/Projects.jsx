import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";
import { projects } from "../data/portfolioData";

function ProjectCard({ project, index }) {
  return (
    <GlassCard
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="flex h-full flex-col"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="eyebrow !text-blue-400">{project.tag}</span>
        <div className="flex gap-2">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-ink-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-400"
            >
              <FiGithub size={15} />
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-ink-300 transition-colors hover:border-blue-400/50 hover:text-blue-400"
            >
              <FiExternalLink size={15} />
            </a>
          )}
        </div>
      </div>

      <h3 className="mt-4 font-display text-xl font-semibold text-ink-100">
        {project.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-300">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-ink-300"
          >
            {t}
          </span>
        ))}
      </div>
    </GlassCard>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-shell">
      <SectionHeading
        eyebrow="$ ls ./projects"
        title="Featured Projects"
        description="A selection of systems I've designed and built, spanning full-stack web apps to network infrastructure labs."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
