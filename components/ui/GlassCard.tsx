"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: "purple" | "pink" | "blue" | "none";
  hover?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className,
  glow = "none",
  hover = true,
  onClick,
}: GlassCardProps) {
  const glowColors = {
    purple: "hover:border-purple-500/40 hover:shadow-[0_0_40px_rgba(168,85,247,0.25)]",
    pink: "hover:border-pink-500/40 hover:shadow-[0_0_40px_rgba(236,72,153,0.25)]",
    blue: "hover:border-blue-500/40 hover:shadow-[0_0_40px_rgba(96,165,250,0.25)]",
    none: "",
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "glass rounded-2xl",
        hover && "card-hover cursor-default",
        glow !== "none" && glowColors[glow],
        className
      )}
    >
      {children}
    </div>
  );
}
