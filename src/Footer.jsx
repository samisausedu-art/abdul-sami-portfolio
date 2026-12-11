import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { profile, nav } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="section-shell !py-14">
        <div className="flex flex-col items-center gap-8 text-center">
          <a href="#hero" className="font-display text-xl font-semibold text-ink-100">
            Abdul<span className="text-emerald-400">.</span>Sami
          </a>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="font-mono text-xs text-ink-500 hover:text-emerald-400">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {[
              { icon: FiGithub, href: profile.social.github },
              { icon: FiLinkedin, href: profile.social.linkedin },
              { icon: FiMail, href: profile.social.email },
              { icon: FaWhatsapp, href: profile.social.whatsapp },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-ink-500 transition-colors hover:border-emerald-400/40 hover:text-emerald-400"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          <p className="font-mono text-[11px] text-ink-700">
            © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
