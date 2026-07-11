"use client";

import { motion } from "framer-motion";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { EXPERIENCE } from "@/lib/data";
import { Briefcase, Calendar } from "lucide-react";

const colorMap: Record<string, string> = {
  purple: "from-purple-500 to-purple-700",
  blue: "from-blue-500 to-blue-700",
  pink: "from-pink-500 to-pink-700",
};

const borderColorMap: Record<string, string> = {
  purple: "border-purple-500/30 hover:border-purple-500/60 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)]",
  blue: "border-blue-500/30 hover:border-blue-500/60 hover:shadow-[0_0_40px_rgba(96,165,250,0.2)]",
  pink: "border-pink-500/30 hover:border-pink-500/60 hover:shadow-[0_0_40px_rgba(236,72,153,0.2)]",
};

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-pink-600/5 blur-3xl" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <SectionReveal className="text-center mb-4">
          <span className="section-tag">💼 Experience</span>
        </SectionReveal>
        <SectionReveal className="text-center mb-16" delay={0.1}>
          <h2 className="font-satoshi text-4xl md:text-5xl font-black">
            Where I&apos;ve <span className="gradient-text">Worked</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm">
            Hands-on internship experience across design, analytics, and visual communication.
          </p>
        </SectionReveal>

        {/* Vertical timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] hidden md:block">
            <div className="h-full w-full timeline-line rounded-full animate-pulse-glow" />
          </div>

          <div className="flex flex-col gap-12">
            {EXPERIENCE.map((exp, i) => (
              <SectionReveal key={exp.id} direction={i % 2 === 0 ? "right" : "left"} delay={i * 0.15}>
                <div
                  className={`relative md:w-[calc(50%-3rem)] ${
                    i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute hidden md:flex top-8 w-10 h-10 rounded-full items-center justify-center bg-gradient-to-br ${colorMap[exp.color]} shadow-[0_0_20px_rgba(168,85,247,0.4)] ${
                      i % 2 === 0 ? "-right-[calc(3rem+20px)]" : "-left-[calc(3rem+20px)]"
                    }`}
                  >
                    <Briefcase size={16} className="text-white" />
                  </div>

                  {/* Card */}
                  <div
                    className={`glass-strong rounded-3xl p-6 border transition-all duration-500 cursor-default ${borderColorMap[exp.color]}`}
                  >
                    {/* Header */}
                    <div className="flex items-start gap-3 mb-4">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[exp.color]} flex items-center justify-center flex-shrink-0 mt-1`}
                      >
                        <span className="text-white text-lg">💼</span>
                      </div>
                      <div>
                        <h3 className="font-satoshi font-bold text-lg text-white">{exp.role}</h3>
                        <p className="text-white/50 text-sm">{exp.company}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Calendar size={11} className="text-white/30" />
                          <span className="text-white/30 text-xs">
                            {exp.period} · {exp.duration}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-white/50 text-sm leading-relaxed mb-4">{exp.description}</p>

                    {/* Highlights */}
                    <div className="flex flex-col gap-2 mb-4">
                      {exp.highlights.map((h, hi) => (
                        <div key={hi} className="flex items-start gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${colorMap[exp.color]} mt-1.5 flex-shrink-0`} />
                          <p className="text-white/55 text-xs leading-relaxed">{h}</p>
                        </div>
                      ))}
                    </div>

                    {/* Tools */}
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 rounded-full text-[10px] font-medium glass border border-white/10 text-white/50"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
