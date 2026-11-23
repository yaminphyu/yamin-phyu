"use client";
import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  return (
    <div ref={ref} aria-hidden style={{ transform: "scaleX(0)" }}
      className="pointer-events-none fixed inset-x-0 top-[env(safe-area-inset-top,0px)] z-50 h-1 origin-left bg-a motion-reduce:hidden" />
  );
}
