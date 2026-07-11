"use client";

import { motion } from "framer-motion";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { ACHIEVEMENTS } from "@/lib/data";

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-yellow-600/5 blur-3xl" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <SectionReveal className="text-center mb-4">
          <span className="section-tag">🏆 Achievements</span>
        </SectionReveal>
        <SectionReveal className="text-center mb-16" delay={0.1}>
          <h2 className="font-satoshi text-4xl md:text-5xl font-black">
            Milestones &amp; <span className="gradient-text">Wins</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm">
            Beyond academics — achievements that reflect dedication and versatility.
          </p>
        </SectionReveal>

        {/* Achievement cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACHIEVEMENTS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="group cursor-default"
            >
              <div className="relative glass-strong rounded-3xl p-6 border border-white/8 text-center overflow-hidden transition-all duration-300 group-hover:border-purple-500/40 group-hover:shadow-[0_20px_60px_rgba(168,85,247,0.2)]">
                {/* Glow background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-8 transition-opacity duration-500`}
                />

                {/* Icon */}
                <motion.div
                  animate={{ rotate: [0, -5, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  className="text-5xl mb-4"
                >
                  {item.icon}
                </motion.div>

                {/* Stat badge */}
                <div
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${item.color} text-white mb-3 shadow-lg`}
                >
                  {item.stat}
                </div>

                <h3 className="font-satoshi font-bold text-white mb-1">{item.title}</h3>
                <p className="text-white/40 text-xs mb-3">{item.subtitle}</p>
                <p className="text-white/30 text-xs leading-relaxed">{item.description}</p>

                {/* Shimmer bottom */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
