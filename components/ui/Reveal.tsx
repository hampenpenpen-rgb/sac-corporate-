"use client";
import { useInView } from "@/hooks/useInView";
import { CSSProperties, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
  threshold?: number;
}

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  threshold = 0.15,
}: RevealProps) {
  const { ref, inView } = useInView(threshold);

  const translate =
    direction === "up"
      ? "translateY(32px)"
      : direction === "left"
      ? "translateX(-32px)"
      : direction === "right"
      ? "translateX(32px)"
      : "none";

  const style: CSSProperties = {
    opacity: inView ? 1 : 0,
    transform: inView ? "translate(0)" : translate,
    transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`,
  };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}
