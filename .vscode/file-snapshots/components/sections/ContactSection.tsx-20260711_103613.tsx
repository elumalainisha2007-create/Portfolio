"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SOCIAL_LINKS, PERSONAL_INFO } from "@/lib/data";
import { Send, Download, Mail, ExternalLink } from "lucide-react";
import { LinkedinLogo, GithubLogo } from "@phosphor-icons/react";

// Wrapper components to match lucide-react's signature
const Github = (props: any) => <GithubLogo {...props} weight="bold" />;
const Linkedin = (props: any) => <LinkedinLogo {...props} weight="bold" />;

const socialLinks = [
  {
    label: "LinkedIn",
    href: SOCIAL_LINKS.linkedin,
    icon: Linkedin,
    color: "hover:text-blue-400 hover:border-blue-400/40",
  },
  {
    label: "GitHub",
    href: SOCIAL_LINKS.github,
    icon: Github,
    color: "hover:text-white hover:border-white/40",
  },
  {
    label: "LeetCode",
    href: SOCIAL_LINKS.leetcode,
    icon: ExternalLink,
    color: "hover:text-orange-400 hover:border-orange-400/40",
  },
  {
    label: "Email",
    href: SOCIAL_LINKS.email,
    icon: Mail,
    color: "hover:text-purple-400 hover:border-purple-400/40",
  },
];

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Mailto fallback
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Nisha,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n${formData.email}`
    );
    window.location.href = `${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setStatus("sent"), 1000);
  };

  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-purple-600/8 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-pink-600/5 blur-3xl" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <SectionReveal className="text-center mb-4">
          <span className="section-tag">📬 Contact</span>
        </SectionReveal>
        <SectionReveal className="text-center mb-16" delay={0.1}>
          <h2 className="font-satoshi text-4xl md:text-5xl font-black">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Have a project in mind or just want to say hello? I&apos;d love to hear from you. I typically respond within 24 hours.
          </p>
        </SectionReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact info */}
          <SectionReveal direction="right">
            <div className="flex flex-col gap-6">
              <div className="glass-strong rounded-3xl p-8 border border-white/8">
                <h3 className="font-satoshi font-bold text-xl text-white mb-2">Let&apos;s work together</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">
                  I&apos;m currently open to UI/UX internship and full-time opportunities, as well as freelance
                  design and data analytics projects.
                </p>

                {/* Info rows */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-purple-500/15 flex items-center justify-center">
                      <Mail size={14} className="text-purple-400" />
                    </div>
                    <span className="text-white/50 text-sm">
                      {/* 🔗 REPLACE: Your actual email address */}
                      your.email@gmail.com
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-pink-500/15 flex items-center justify-center">
                      <span className="text-sm">📍</span>
                    </div>
                    <span className="text-white/50 text-sm">Tamil Nadu, India · Open to Remote</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/15 flex items-center justify-center">
                      <span className="text-sm">🕐</span>
                    </div>
                    <span className="text-white/50 text-sm">Responds within 24 hours</span>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="glass-strong rounded-3xl p-6 border border-white/8">
                <h4 className="text-white/50 text-xs uppercase tracking-wider mb-4">Find me on</h4>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 px-4 py-3 glass rounded-2xl border border-white/10 text-white/40 text-sm transition-all duration-300 ${link.color}`}
                    >
                      <link.icon size={15} />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Closing text */}
              <div className="text-center">
                <p className="text-white/30 text-sm italic">
                  &ldquo;Let&apos;s create thoughtful digital experiences together.&rdquo;
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Contact form */}
          <SectionReveal direction="left">
            <form
              onSubmit={handleSubmit}
              className="glass-strong rounded-3xl p-8 border border-white/8 flex flex-col gap-5"
            >
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-name" className="text-white/50 text-xs uppercase tracking-wider">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 border border-white/10 focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition-all bg-transparent"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className="text-white/50 text-xs uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 border border-white/10 focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition-all bg-transparent"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-white/50 text-xs uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project or just say hi..."
                  className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 border border-white/10 focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition-all bg-transparent resize-none"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-1">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500 transition-all shadow-[0_0_30px_rgba(168,85,247,0.3)] disabled:opacity-50"
                >
                  {status === "sending" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : status === "sent" ? (
                    <>✓ Message Sent!</>
                  ) : (
                    <>
                      <Send size={14} />
                      Send Message
                    </>
                  )}
                </button>
                <a href={PERSONAL_INFO.resumePath} download="Nisha_Resume.pdf">
                  <button
                    type="button"
                    className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium glass border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition-all"
                  >
                    <Download size={14} />
                    Resume
                  </button>
                </a>
              </div>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
