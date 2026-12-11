import { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";
import { profile } from "../data/portfolioData";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10)
      next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    try {
      // Replace this endpoint with your form backend of choice
      // (Formspree, EmailJS, Getform, or a custom API route).
      // Example with Formspree:
      // await fetch("https://formspree.io/f/your-id", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(form),
      // });
      await new Promise((res) => setTimeout(res, 900));
      setStatus("sent");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section-shell">
      <SectionHeading
        eyebrow="$ ./contact --reach-out"
        title="Let's Build Something"
        description="Have a project, internship opportunity, or just want to talk networks and code? Send a message."
      />

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          {[
            {
              icon: FiMail,
              label: "Email",
              value: profile.email,
              href: profile.social.email,
            },
            {
              icon: FiLinkedin,
              label: "LinkedIn",
              value: "/in/abdulsamimahar",
              href: profile.social.linkedin,
            },
            {
              icon: FiGithub,
              label: "GitHub",
              value: "@abdulsamimahar",
              href: profile.social.github,
            },
            {
              icon: FaWhatsapp,
              label: "WhatsApp",
              value: "Message directly",
              href: profile.social.whatsapp,
            },
          ].map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="glass-panel flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 text-emerald-400">
                <Icon size={18} />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
                  {label}
                </p>
                <p className="text-sm font-medium text-ink-100">{value}</p>
              </div>
            </a>
          ))}
        </div>

        <GlassCard hover={false} as="form" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <label htmlFor="name" className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-500">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-100 outline-none transition-colors focus:border-blue-400/60"
                placeholder="Your name"
              />
              {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
            </div>

            <div className="sm:col-span-1">
              <label htmlFor="email" className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-500">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-100 outline-none transition-colors focus:border-blue-400/60"
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-500">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-100 outline-none transition-colors focus:border-blue-400/60"
                placeholder="Tell me about your project or opportunity..."
              />
              {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={status === "sending"}
            whileTap={{ scale: 0.97 }}
            className="btn-primary mt-6 w-full disabled:opacity-60 sm:w-auto"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
            <FiSend size={15} />
          </motion.button>

          {status === "sent" && (
            <p className="mt-4 font-mono text-xs text-emerald-400">
              ✓ Message sent successfully. I'll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 font-mono text-xs text-red-400">
              ✗ Something went wrong. Please try again or email me directly.
            </p>
          )}
        </GlassCard>
      </div>
    </section>
  );
}
