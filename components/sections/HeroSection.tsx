"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, ArrowRight, Sparkles } from "lucide-react";
import { SparklesCore } from "@/components/ui/SparklesCore";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/data";
import Image from "next/image";

const words = ["UI/UX Designer", "Data Analyst", "Problem Solver", "Creative Thinker"];

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayWord, setDisplayWord] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  // Typewriter effect
  useEffect(() => {
    const current = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting) {
      if (displayWord.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayWord(current.slice(0, displayWord.length + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2200);
      }
    } else {
      if (displayWord.length > 0) {
        timeout = setTimeout(() => {
          setDisplayWord(current.slice(0, displayWord.length - 1));
        }, 40);
      } else {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayWord, isDeleting, wordIndex]);

  // Mouse glow
  useEffect(() => {
    const handle = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      const el = document.getElementById("cursor-glow");
      if (el) {
        el.style.left = e.clientX + "px";
        el.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", handle, { passive: true });
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-mesh pt-24"
    >
      {/* Cursor glow */}
      <div id="cursor-glow" />

      {/* Sparkles */}
      <SparklesCore count={70} />

      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/6 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl animate-blob" />
      <div className="absolute bottom-1/4 right-1/6 w-80 h-80 rounded-full bg-pink-600/8 blur-3xl animate-blob" style={{ animationDelay: "4s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-blue-600/5 blur-3xl animate-blob" style={{ animationDelay: "8s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left – Text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="section-tag">
              <Sparkles size={12} />
              Open to opportunities
            </span>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants}>
            <h1 className="font-satoshi text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">
              <span className="text-white">Hi, I&apos;m </span>
              <span className="gradient-text">Nisha</span>
              <span className="ml-2">👋</span>
            </h1>
          </motion.div>

          {/* Typewriter */}
          <motion.div variants={itemVariants} className="h-10 flex items-center">
            <span className="text-xl md:text-2xl font-semibold text-white/80">
              {displayWord}
              <span className="animate-pulse text-purple-400">|</span>
            </span>
          </motion.div>

          {/* Intro */}
          <motion.p
            variants={itemVariants}
            className="text-white/55 text-base md:text-lg leading-relaxed max-w-md"
          >
            {PERSONAL_INFO.intro}
          </motion.p>

          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mt-2">
            <MagneticButton variant="primary" size="lg" onClick={scrollToProjects}>
              <ArrowRight size={16} />
              View My Work
            </MagneticButton>
            <a href={PERSONAL_INFO.resumePath} download="Nisha_Resume.pdf">
              <MagneticButton variant="secondary" size="lg">
                <Download size={16} />
                Download Resume
              </MagneticButton>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div variants={itemVariants} className="flex gap-8 mt-4">
            {[
              { value: "3+", label: "Internships" },
              { value: "4+", label: "Certifications" },
              { value: "10+", label: "Projects" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-2xl font-bold gradient-text-purple-pink">{stat.value}</span>
                <span className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right – Avatar + Orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex items-center justify-center relative"
        >
          {/* Outer decorative ring */}
          <div className="absolute w-80 h-80 md:w-[420px] md:h-[420px] rounded-full border border-purple-500/20 animate-spin-slow" />
          <div
            className="absolute w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full border border-pink-500/10 animate-spin-slow"
            style={{ animationDirection: "reverse", animationDuration: "25s" }}
          />

          {/* Glow sphere behind image */}
          <div className="absolute w-72 h-72 rounded-full bg-gradient-to-br from-purple-600/30 to-pink-600/20 blur-3xl animate-pulse-glow" />

          {/* Profile image */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 animate-float-slow">
            {/* Glass frame */}
            <div className="absolute inset-0 rounded-full glass-strong border-2 border-purple-500/30 overflow-hidden shadow-[0_0_60px_rgba(168,85,247,0.3)]">
              <Image
                src="/images/nisha-avatar.png"
                alt="Nisha Elumalaiyan — UI/UX Designer & Data Analyst"
                fill
                className="object-cover object-top scale-105"
                priority
              />
            </div>

            {/* Shimmer overlay */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 40%, rgba(168,85,247,0.05) 100%)",
              }}
            />
          </div>

          {/* Floating badges */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-4 right-0 md:right-4 glass-strong rounded-2xl px-3 py-2 border border-purple-500/30"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">🎨</span>
              <div>
                <p className="text-xs font-semibold text-white">UI/UX Design</p>
                <p className="text-[10px] text-white/50">Figma Expert</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-8 left-0 md:-left-4 glass-strong rounded-2xl px-3 py-2 border border-pink-500/30"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">📊</span>
              <div>
                <p className="text-xs font-semibold text-white">Data Analysis</p>
                <p className="text-[10px] text-white/50">Power BI</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-purple-400/50 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
