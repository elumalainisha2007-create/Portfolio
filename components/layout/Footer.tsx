"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { SOCIAL_LINKS, NAV_LINKS } from "@/lib/data";
import { Mail, ExternalLink, ArrowUp } from "lucide-react";
import { LinkedinLogo, GithubLogo } from "@phosphor-icons/react";

// Wrapper components to match lucide-react's signature
const Github = (props: any) => <GithubLogo {...props} weight="bold" />;
const Linkedin = (props: any) => <LinkedinLogo {...props} weight="bold" />;

function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vy: -(Math.random() * 0.5 + 0.2),
      vx: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.4 + 0.1,
    }));
    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) { p.y = canvas.height; p.x = Math.random() * canvas.width; }
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = "#A855F7";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-50" />;
}

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-950/10 via-transparent to-transparent" />
      <FloatingParticles />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          {/* Brand */}
          <div className="text-center md:text-left">
            <span className="font-satoshi font-black text-2xl gradient-text-purple-pink">Nisha</span>
            <p className="text-white/30 text-xs mt-1">UI/UX Designer · Data Analyst</p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/30 text-sm hover:text-white/70 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { href: SOCIAL_LINKS.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: SOCIAL_LINKS.github, icon: Github, label: "GitHub" },
              { href: SOCIAL_LINKS.leetcode, icon: ExternalLink, label: "LeetCode" },
              { href: SOCIAL_LINKS.email, icon: Mail, label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center text-white/30 hover:text-purple-400 hover:border-purple-500/40 transition-all duration-300 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]"
              >
                <s.icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Quote + copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-sm italic">
            &ldquo;Design with empathy. Build with purpose.&rdquo;
          </p>
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} Nisha Elumalaiyan. Crafted with 💜
          </p>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 w-11 h-11 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_50px_rgba(168,85,247,0.6)] transition-shadow z-50"
        aria-label="Back to top"
      >
        <ArrowUp size={16} />
      </motion.button>
    </footer>
  );
}
