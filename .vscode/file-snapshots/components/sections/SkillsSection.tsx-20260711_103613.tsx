"use client";

import { motion } from "framer-motion";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SKILL_GROUPS } from "@/lib/data";
import {
  Users,
  Layout,
  Zap,
  Grid,
  CheckCircle,
  BarChart2,
  PieChart,
  Monitor,
  TrendingUp,
  Filter,
  Table,
  Smartphone,
  Code,
  Terminal,
  Database,
  PenTool,
} from "lucide-react";
import { Figma } from "@phosphor-icons/react";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  figma: Figma,
  users: Users,
  layout: Layout,
  zap: Zap,
  grid: Grid,
  "check-circle": CheckCircle,
  "bar-chart": BarChart2,
  "pie-chart": PieChart,
  monitor: Monitor,
  "trending-up": TrendingUp,
  filter: Filter,
  table: Table,
  smartphone: Smartphone,
  code: Code,
  terminal: Terminal,
  database: Database,
  "pen-tool": PenTool,
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <SectionReveal className="text-center mb-4">
          <span className="section-tag">⚡ Skills</span>
        </SectionReveal>
        <SectionReveal className="text-center mb-16" delay={0.1}>
          <h2 className="font-satoshi text-4xl md:text-5xl font-black">
            My <span className="gradient-text">Toolbox</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm leading-relaxed">
            A curated set of skills I&apos;ve honed through internships, projects, and continuous learning.
          </p>
        </SectionReveal>

        {/* Skill groups */}
        <div className="flex flex-col gap-16">
          {SKILL_GROUPS.map((group, gi) => (
            <div key={group.category}>
              <SectionReveal delay={gi * 0.1}>
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-2xl">{group.emoji}</span>
                  <h3 className="font-semibold text-lg text-white">{group.category}</h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
                </div>
              </SectionReveal>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {group.skills.map((skill, si) => {
                  const Icon = iconMap[skill.icon] || Code;
                  return (
                    <motion.div
                      key={skill.name}
                      custom={gi * 6 + si}
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-50px" }}
                      whileHover={{ y: -8, scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <div
                        className={`relative glass rounded-2xl p-4 flex flex-col items-center gap-2.5 cursor-default text-center border group transition-all duration-300 ${group.border} hover:shadow-[0_8px_30px_rgba(168,85,247,0.2)]`}
                      >
                        {/* Background gradient on hover */}
                        <div
                          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${group.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                        />

                        <div className="relative z-10 p-2 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors">
                          <Icon size={20} className="text-purple-300 group-hover:text-white transition-colors" />
                        </div>
                        <span className="relative z-10 text-xs font-medium text-white/70 group-hover:text-white transition-colors leading-tight">
                          {skill.name}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Floating tech logos strip */}
        <SectionReveal delay={0.3} className="mt-20">
          <div className="text-center">
            <p className="text-white/25 text-xs uppercase tracking-widest mb-6">Also familiar with</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Adobe XD", "Hotjar", "Maze", "FigJam", "Notion", "Jira", "Confluence", "Miro"].map(
                (tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-full text-xs text-white/40 border border-white/8 glass"
                  >
                    {tool}
                  </span>
                )
              )}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
