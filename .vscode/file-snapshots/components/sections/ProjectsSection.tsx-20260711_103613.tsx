"use client";

import { motion } from "framer-motion";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PROJECTS } from "@/lib/data";
import { ExternalLink, BookOpen, Wrench } from "lucide-react";
import { GithubLogo } from "@phosphor-icons/react";

// Wrapper component to match lucide-react's signature
const Github = (props: any) => <GithubLogo {...props} weight="bold" />;
import Image from "next/image";

const sizeClasses: Record<string, string> = {
  large: "md:col-span-7",
  medium: "md:col-span-5",
  small: "md:col-span-12 lg:col-span-6",
};

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-purple-600/5 blur-3xl" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <SectionReveal className="text-center mb-4">
          <span className="section-tag">💼 Projects</span>
        </SectionReveal>
        <SectionReveal className="text-center mb-16" delay={0.1}>
          <h2 className="font-satoshi text-4xl md:text-5xl font-black">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm leading-relaxed">
            A selection of projects that showcase my design thinking and analytical skills.
          </p>
        </SectionReveal>

        {/* Bento grid */}
        <div className="grid md:grid-cols-12 gap-5">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className={`${sizeClasses[project.size]} col-span-12`}
            >
              <TiltCard className="h-full" intensity={8}>
                <div className="glass-strong rounded-3xl overflow-hidden h-full border border-white/8 group hover:border-purple-500/30 transition-all duration-500 hover:shadow-[0_20px_80px_rgba(168,85,247,0.15)]">
                  {/* Image preview */}
                  <div className="relative overflow-hidden" style={{ height: project.size === "large" ? "260px" : "200px" }}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Gradient overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-30 group-hover:opacity-20 transition-opacity duration-500`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />

                    {/* Tools pills */}
                    <div className="absolute bottom-3 left-4 flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-black/60 text-white/80 backdrop-blur-sm border border-white/10"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="font-satoshi font-bold text-lg text-white">{project.title}</h3>
                        <p className="text-white/40 text-xs mt-0.5">{project.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-white/55 text-sm leading-relaxed mb-4">{project.description}</p>

                    {/* Problem / Solution */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="glass rounded-xl p-3">
                        <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-1">Problem</p>
                        <p className="text-xs text-white/60 leading-relaxed">{project.problem}</p>
                      </div>
                      <div className="glass rounded-xl p-3">
                        <p className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-1">Solution</p>
                        <p className="text-xs text-white/60 leading-relaxed">{project.solution}</p>
                      </div>
                    </div>

                    {/* Results */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.results.map((r) => (
                        <span
                          key={r}
                          className="px-2.5 py-1 rounded-full text-[10px] font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/20"
                        >
                          ✓ {r}
                        </span>
                      ))}
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-2">
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500 transition-all">
                          <ExternalLink size={11} />
                          Live Demo
                        </button>
                      </a>
                      <a href={project.caseStudyUrl} target="_blank" rel="noopener noreferrer">
                        <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium glass border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition-all">
                          <BookOpen size={11} />
                          Case Study
                        </button>
                      </a>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium glass border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition-all">
                          <Github size={11} />
                          GitHub
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <SectionReveal className="text-center mt-14" delay={0.2}>
          <p className="text-white/30 text-sm mb-6">More projects available on GitHub</p>
          <MagneticButton
            variant="secondary"
            size="md"
            href="https://github.com/YOUR_GITHUB_USERNAME" // 🔗 REPLACE: Your GitHub profile URL
          >
            <Github size={16} />
            View All on GitHub
          </MagneticButton>
        </SectionReveal>
      </div>
    </section>
  );
}
