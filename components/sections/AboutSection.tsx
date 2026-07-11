"use client";

import { motion } from "framer-motion";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { TiltCard } from "@/components/ui/TiltCard";
import { EDUCATION, EXPERIENCE } from "@/lib/data";
import Image from "next/image";
import { Heart, Lightbulb, BarChart2, Palette } from "lucide-react";

const traits = [
  { icon: Heart, label: "Empathy-First", color: "text-pink-400" },
  { icon: Lightbulb, label: "Research-Driven", color: "text-yellow-400" },
  { icon: BarChart2, label: "Data-Informed", color: "text-blue-400" },
  { icon: Palette, label: "Creative Vision", color: "text-purple-400" },
];

const timelineItems = [
  ...EDUCATION.map((e) => ({ ...e, type: "education" as const })),
  ...EXPERIENCE.map((e) => ({ ...e, type: "work" as const })),
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-purple-600/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-pink-600/5 blur-3xl" />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <SectionReveal className="flex justify-center mb-16">
          <span className="section-tag">✨ About Me</span>
        </SectionReveal>

        {/* Top split layout */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          {/* Profile image */}
          <SectionReveal direction="right" delay={0.1}>
            <TiltCard className="max-w-sm mx-auto">
              <div className="relative">
                {/* Decorative elements */}
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-xl" />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 opacity-80 animate-pulse" />
                <div className="absolute -bottom-3 -left-3 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 opacity-60 animate-pulse" style={{ animationDelay: "1s" }} />

                {/* Glass frame */}
                <div className="relative glass-strong rounded-3xl overflow-hidden border-2 border-purple-500/25 shadow-[0_0_60px_rgba(168,85,247,0.2)]">
                  <div className="aspect-[3/4] relative">
                    <Image
                      src="/images/nisha-avatar.png"
                      alt="Nisha Elumalaiyan"
                      fill
                      className="object-cover object-top"
                    />
                    {/* Bottom gradient overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09090B] to-transparent" />
                  </div>

                  {/* Name badge at bottom */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="glass rounded-xl px-3 py-2 border border-white/15">
                      <p className="font-semibold text-white text-sm">Nisha Elumalaiyan</p>
                      <p className="text-white/50 text-xs">UI/UX Designer · Data Analyst</p>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </SectionReveal>

          {/* Story */}
          <SectionReveal direction="left" delay={0.2}>
            <div className="flex flex-col gap-6">
              <h2 className="font-satoshi text-4xl md:text-5xl font-black leading-tight">
                Crafting experiences that{" "}
                <span className="gradient-text">matter</span>
              </h2>

              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>
                  I&apos;m Nisha — a Computer Science student at Anna University with a deep passion
                  for the intersection of{" "}
                  <span className="text-purple-300 font-medium">human-centered design</span> and{" "}
                  <span className="text-pink-300 font-medium">data analytics</span>.
                </p>
                <p>
                  My journey started with a curiosity about why some products feel intuitive while
                  others frustrate — and that question drove me to learn UX research, prototyping,
                  and design systems. Along the way, I discovered the power of data to validate
                  design decisions and uncover hidden user needs.
                </p>
                <p>
                  Today, I bring both disciplines together — designing beautiful interfaces backed
                  by research and analytics that go beyond aesthetics to{" "}
                  <span className="text-blue-300 font-medium">solve real problems</span>.
                </p>
              </div>

              {/* Trait pills */}
              <div className="flex flex-wrap gap-2 mt-2">
                {traits.map((t) => (
                  <div
                    key={t.label}
                    className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full border border-white/10 text-sm"
                  >
                    <t.icon size={13} className={t.color} />
                    <span className="text-white/70">{t.label}</span>
                  </div>
                ))}
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mt-4">
                {[
                  { value: 3, suffix: "+", label: "Internships" },
                  { value: 10, suffix: "+", label: "Projects" },
                  { value: 4, suffix: "+", label: "Certifications" },
                ].map((s) => (
                  <GlassCard key={s.label} glow="purple" className="p-4 text-center">
                    <AnimatedCounter
                      target={s.value}
                      suffix={s.suffix}
                      className="text-2xl font-bold gradient-text-purple-pink block"
                    />
                    <span className="text-xs text-white/40 uppercase tracking-wider">{s.label}</span>
                  </GlassCard>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Timeline */}
        <SectionReveal>
          <h3 className="text-center font-satoshi text-2xl font-bold text-white mb-12">
            My <span className="gradient-text">Journey</span>
          </h3>
        </SectionReveal>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] timeline-line rounded-full hidden md:block" />

          <div className="flex flex-col gap-8">
            {[
              ...EDUCATION.map((e) => ({
                title: e.degree,
                org: e.institution,
                period: e.period,
                desc: e.description,
                color: e.color,
                icon: "🎓",
              })),
              ...EXPERIENCE.map((e) => ({
                title: e.role,
                org: e.company,
                period: `${e.period} · ${e.duration}`,
                desc: e.description,
                color: e.color,
                icon: "💼",
              })),
            ].map((item, i) => (
              <SectionReveal key={i} direction={i % 2 === 0 ? "right" : "left"} delay={i * 0.1}>
                <div className={`md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
                  <GlassCard
                    glow={item.color as "purple" | "pink" | "blue"}
                    className="p-5 relative"
                  >
                    {/* Dot */}
                    <div
                      className={`absolute hidden md:block top-6 w-3 h-3 rounded-full ${
                        i % 2 === 0 ? "-right-[calc(2rem+5px)]" : "-left-[calc(2rem+5px)]"
                      } bg-gradient-to-br from-purple-500 to-pink-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]`}
                    />

                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <p className="font-semibold text-white text-sm">{item.title}</p>
                        <p className="text-white/50 text-xs mt-0.5">{item.org}</p>
                        <p className="text-purple-400 text-xs mt-1 font-medium">{item.period}</p>
                        <p className="text-white/40 text-xs mt-2 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
