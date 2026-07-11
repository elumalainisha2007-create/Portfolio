"use client";

import { motion } from "framer-motion";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { CERTIFICATIONS } from "@/lib/data";
import { Award } from "lucide-react";

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <SectionReveal className="text-center mb-4">
          <span className="section-tag">📜 Certifications</span>
        </SectionReveal>
        <SectionReveal className="text-center mb-16" delay={0.1}>
          <h2 className="font-satoshi text-4xl md:text-5xl font-black">
            Industry <span className="gradient-text">Recognition</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm">
            Certified across cloud, design thinking, and AI — constantly upskilling.
          </p>
        </SectionReveal>

        {/* Cert grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group cursor-default"
            >
              <div className="glass-strong rounded-3xl p-6 border border-white/8 h-full flex flex-col gap-4 relative overflow-hidden transition-all duration-300 group-hover:border-purple-500/40 group-hover:shadow-[0_20px_60px_rgba(168,85,247,0.2)]">
                {/* Background gradient on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Decorative circle */}
                <div
                  className={`absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br ${cert.color} opacity-10 group-hover:opacity-20 blur-xl transition-opacity duration-300`}
                />

                {/* Icon */}
                <div
                  className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  {cert.icon}
                </div>

                {/* Content */}
                <div className="relative flex-1">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-satoshi font-bold text-white text-sm leading-tight">
                      {cert.title}
                    </h3>
                    <Award size={14} className="text-white/20 flex-shrink-0 mt-0.5" />
                  </div>
                  <p className="text-white/40 text-xs mb-1">{cert.subtitle}</p>
                </div>

                {/* Footer */}
                <div className="relative flex items-center justify-between">
                  <span className="text-white/30 text-xs font-medium">{cert.issuer}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium glass border border-white/10 text-white/40">
                    {cert.year}
                  </span>
                </div>

                {/* Bottom shimmer line */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${cert.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Continuing learning */}
        <SectionReveal delay={0.3} className="mt-12 text-center">
          <div className="glass rounded-2xl px-6 py-4 inline-flex items-center gap-3 border border-purple-500/15">
            <span className="text-purple-400 text-lg">📚</span>
            <p className="text-white/50 text-sm">
              Currently learning:{" "}
              <span className="text-purple-300 font-medium">Advanced Power BI DAX</span> &amp;{" "}
              <span className="text-pink-300 font-medium">Design Systems</span>
            </p>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
