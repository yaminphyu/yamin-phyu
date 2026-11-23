"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Fades content up the first time it scrolls into view. Skipped for reduced motion.
export default function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ animationDelay: `${delay}s` }}
      className={`${className} ${shown ? "motion-safe:animate-rise" : "motion-safe:opacity-0"}`}>
      {children}
    </div>
  );
}
