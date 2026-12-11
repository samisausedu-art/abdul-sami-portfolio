import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import ParticleNetwork from "./ui/ParticleNetwork";
import AnimatedCounter from "./ui/AnimatedCounter";
import useTypingEffect from "../hooks/useTypingEffect";
import { profile, stats } from "../data/portfolioData";
import profileImg from "../assets/profile.webp";

export default function Hero() {
  const typed = useTypingEffect(profile.roles, {
    typeSpeed: 55,
    deleteSpeed: 28,
    pause: 1500,
  });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
    >
      <ParticleNetwork className="opacity-70" />
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-500/20 blur-[120px] animate-float" />
      <div
        className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-emerald-500/20 blur-[120px] animate-float"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="section-shell relative z-10 !py-0">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.span
              className="eyebrow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-glow" />
              root@portfolio ~ % available for opportunities
            </motion.span>

            <motion.h1
              className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-ink-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </motion.h1>

            <motion.div
              className="mt-4 h-9 font-mono text-lg sm:text-xl text-ink-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="text-emerald-400">$</span> {typed}
              <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 bg-emerald-400 animate-blink" />
            </motion.div>

            <motion.p
              className="mt-6 max-w-xl text-ink-300 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              {profile.intro}
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <a href="#projects" className="btn-primary">
                View Projects
              </a>
              <a href={profile.resumeUrl} download className="btn-ghost">
                Download Resume
              </a>
            </motion.div>

            <motion.div
              className="mt-8 flex items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              {[
                { icon: FiGithub, href: profile.social.github, label: "GitHub" },
                { icon: FiLinkedin, href: profile.social.linkedin, label: "LinkedIn" },
                { icon: FiMail, href: profile.social.email, label: "Email" },
                { icon: FaWhatsapp, href: profile.social.whatsapp, label: "WhatsApp" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-ink-300 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:text-emerald-400"
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="relative mx-auto w-full max-w-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            <div className="relative">
              <div className="absolute -inset-1 rounded-[1.6rem] bg-gradient-to-br from-blue-500/50 via-transparent to-emerald-400/50 blur-md" />
              <div className="glass-panel relative overflow-hidden p-2 shadow-glow-blue">
                <img
                  src={profileImg}
                  alt="Portrait of Abdul Sami Mahar"
                  width="800"
                  height="1000"
                  fetchpriority="high"
                  className="aspect-[4/5] w-full rounded-xl object-cover object-top"
                />
                <div className="absolute inset-x-5 bottom-5 rounded-xl border border-white/10 bg-base-950/70 px-4 py-3 font-mono text-xs backdrop-blur-xl">
                  <p>
                    <span className="text-emerald-400">$</span> whoami
                  </p>
                  <p className="mt-0.5 text-ink-100">abdul_sami_mahar</p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="glass-panel p-4 text-center">
                  <div className="font-display text-2xl font-semibold text-ink-100">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-500">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-500 hover:text-emerald-400"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <FiArrowDown size={22} />
      </motion.a>
    </section>
  );
}
