"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SparklesCore } from "@/components/ui/SparklesCore";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete,
        });
      },
    });

    // Initial state
    gsap.set([nameRef.current, subtitleRef.current, progressRef.current], {
      opacity: 0,
      y: 30,
    });

    // Animate name
    tl.to(nameRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    // Animate subtitle
    tl.to(
      subtitleRef.current,
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      "-=0.4"
    );

    // Animate progress container
    tl.to(
      progressRef.current,
      { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" },
      "-=0.2"
    );

    // Animate progress bar
    tl.to(
      progressBarRef.current,
      {
        width: "100%",
        duration: 2,
        ease: "power1.inOut",
      },
      "-=0.1"
    );

    // Scale up name
    tl.to(
      nameRef.current,
      { scale: 1.05, duration: 0.3, ease: "power2.out" },
      "-=0.3"
    );
    tl.to(
      nameRef.current,
      { scale: 1, duration: 0.2, ease: "power2.in" },
      "+=0.1"
    );
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      id="loading-screen"
      className="animated-mesh"
    >
      {/* Background sparkles */}
      <SparklesCore count={60} />

      {/* Animated blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-purple-600/10 animate-blob blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-pink-600/10 animate-blob blur-3xl" style={{ animationDelay: "3s" }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Decorative ring */}
        <div className="absolute w-64 h-64 rounded-full border border-purple-500/20 animate-spin-slow" />
        <div className="absolute w-80 h-80 rounded-full border border-pink-500/10 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "25s" }} />

        {/* Name */}
        <div ref={nameRef} className="relative">
          <h1 className="font-satoshi text-7xl md:text-8xl font-black gradient-text tracking-tight">
            Nisha
          </h1>
          <div className="absolute -inset-4 rounded-full bg-purple-500/5 blur-2xl" />
        </div>

        {/* Subtitle */}
        <div ref={subtitleRef}>
          <p className="text-white/50 text-sm tracking-[0.25em] uppercase font-medium">
            Designing Experiences...
          </p>
        </div>

        {/* Progress */}
        <div ref={progressRef} className="w-56 opacity-0">
          <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-0 rounded-full"
              style={{
                background: "linear-gradient(90deg, #A855F7, #EC4899, #60A5FA)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
