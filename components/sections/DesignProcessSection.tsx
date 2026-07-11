"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { DESIGN_PROCESS } from "@/lib/data";

export function DesignProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="process" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-950/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <SectionReveal className="text-center mb-4">
          <span className="section-tag">🔄 Process</span>
        </SectionReveal>
        <SectionReveal className="text-center mb-16" delay={0.1}>
          <h2 className="font-satoshi text-4xl md:text-5xl font-black">
            How I <span className="gradient-text">Design</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm leading-relaxed">
            A structured, human-centered approach that turns ambiguity into elegant solutions.
          </p>
        </SectionReveal>

        {/* Process steps - horizontal on desktop, vertical on mobile */}
        <div className="relative" ref={containerRef}>
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 opacity-20" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {DESIGN_PROCESS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative flex flex-col items-center text-center gap-4">
                  {/* Step circle */}
                  <div className="relative">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-2xl shadow-lg group-hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-300 group-hover:scale-110`}
                    >
                      {step.icon}
                    </div>
                    {/* Step number */}
                    <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#09090B] border border-white/20 flex items-center justify-center text-[10px] font-bold text-white/60">
                      {step.step}
                    </div>
                  </div>

                  {/* Text */}
                  <div className="glass rounded-2xl p-4 w-full border border-white/8 group-hover:border-purple-500/30 transition-all duration-300 group-hover:shadow-[0_8px_30px_rgba(168,85,247,0.15)]">
                    <h3 className="font-semibold text-white text-sm mb-2">{step.title}</h3>
                    <p className="text-white/40 text-xs leading-relaxed">{step.description}</p>
                  </div>

                  {/* Arrow (between steps, hidden on last) */}
                  {i < DESIGN_PROCESS.length - 1 && (
                    <div className="hidden lg:block absolute top-7 -right-3 text-white/20 text-lg z-10">→</div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <SectionReveal delay={0.4} className="text-center mt-16">
          <div className="glass rounded-3xl p-8 max-w-2xl mx-auto border border-purple-500/15">
            <p className="text-white/60 text-lg italic leading-relaxed">
              &ldquo;Good design is not just about how things look — it&apos;s about how they{" "}
              <span className="text-purple-300 not-italic font-semibold">work</span> and how they make
              people{" "}
              <span className="text-pink-300 not-italic font-semibold">feel</span>.&rdquo;
            </p>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
