"use client";

import { motion } from "framer-motion";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ANALYTICS_STATS } from "@/lib/data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";

const skillProficiency = [
  { skill: "Figma", level: 90 },
  { skill: "Power BI", level: 85 },
  { skill: "User Research", level: 88 },
  { skill: "Data Viz", level: 82 },
  { skill: "Python", level: 70 },
  { skill: "SQL", level: 75 },
];

const projectTimeline = [
  { month: "Jan", projects: 1, users: 5 },
  { month: "Feb", projects: 2, users: 12 },
  { month: "Mar", projects: 3, users: 18 },
  { month: "Apr", projects: 5, users: 25 },
  { month: "May", projects: 7, users: 38 },
  { month: "Jun", projects: 9, users: 50 },
  { month: "Jul", projects: 10, users: 58 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-xl px-3 py-2 border border-purple-500/30 text-xs">
        <p className="text-white/60 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="font-semibold">
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function AnalyticsSection() {
  return (
    <section id="analytics" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-blue-600/5 blur-3xl" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <SectionReveal className="text-center mb-4">
          <span className="section-tag">📊 Analytics</span>
        </SectionReveal>
        <SectionReveal className="text-center mb-16" delay={0.1}>
          <h2 className="font-satoshi text-4xl md:text-5xl font-black">
            By the <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm leading-relaxed">
            A data-driven look at my skills, projects, and impact.
          </p>
        </SectionReveal>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {ANALYTICS_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <GlassCard glow="purple" className="p-5 text-center group">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  className={`text-3xl font-bold block mb-1 ${stat.color}`}
                  duration={2000}
                />
                <p className="text-white/40 text-xs uppercase tracking-wider">{stat.label}</p>
                <div className="mt-2 h-[2px] w-0 group-hover:w-full mx-auto rounded-full transition-all duration-500"
                  style={{ background: "linear-gradient(90deg, #A855F7, #EC4899)" }} />
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Charts grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Skill proficiency bar chart */}
          <SectionReveal direction="right">
            <GlassCard glow="purple" className="p-6">
              <h3 className="font-semibold text-white text-sm mb-1">Skill Proficiency</h3>
              <p className="text-white/40 text-xs mb-6">Self-assessed proficiency across core skills</p>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={skillProficiency} layout="vertical" barSize={8}>
                  <CartesianGrid horizontal={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} tickLine={false} axisLine={false} />
                  <YAxis type="category" dataKey="skill" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} tickLine={false} axisLine={false} width={80} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(168,85,247,0.05)" }} />
                  <Bar dataKey="level" radius={[0, 4, 4, 0]}
                    fill="url(#barGradient)"
                  />
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#A855F7" />
                      <stop offset="100%" stopColor="#EC4899" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          </SectionReveal>

          {/* Growth area chart */}
          <SectionReveal direction="left">
            <GlassCard glow="blue" className="p-6">
              <h3 className="font-semibold text-white text-sm mb-1">Project Growth</h3>
              <p className="text-white/40 text-xs mb-6">Cumulative projects & users over time</p>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={projectTimeline}>
                  <defs>
                    <linearGradient id="projectGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#60A5FA" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#60A5FA" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="projects" stroke="#A855F7" strokeWidth={2} fill="url(#projectGrad)" name="Projects" />
                  <Area type="monotone" dataKey="users" stroke="#60A5FA" strokeWidth={2} fill="url(#userGrad)" name="Users Reached" />
                </AreaChart>
              </ResponsiveContainer>
            </GlassCard>
          </SectionReveal>
        </div>

        {/* Dashboard preview widget */}
        <SectionReveal delay={0.2} className="mt-6">
          <GlassCard glow="blue" className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-white">Dashboard Expertise</h3>
                <p className="text-white/40 text-xs mt-0.5">Power BI · Data storytelling · Business intelligence</p>
              </div>
              <span className="section-tag text-xs">Power BI</span>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {[
                { label: "Dashboards Built", value: "8", icon: "📊", color: "text-purple-400" },
                { label: "Reports Automated", value: "12", icon: "⚡", color: "text-yellow-400" },
                { label: "Data Sources", value: "6+", icon: "🗄️", color: "text-blue-400" },
                { label: "Stakeholders Served", value: "15+", icon: "👥", color: "text-pink-400" },
                { label: "Hours Saved Weekly", value: "10+", icon: "⏱️", color: "text-emerald-400" },
                { label: "KPIs Tracked", value: "30+", icon: "🎯", color: "text-cyan-400" },
              ].map((item) => (
                <div key={item.label} className="glass rounded-2xl p-3 text-center">
                  <span className="text-2xl">{item.icon}</span>
                  <p className={`text-xl font-bold mt-1 ${item.color}`}>{item.value}</p>
                  <p className="text-white/30 text-[10px] mt-0.5 leading-tight">{item.label}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </SectionReveal>
      </div>
    </section>
  );
}
