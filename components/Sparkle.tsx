export default function Sparkle({ className = "", size = 22, color = "var(--a)", delay = 0 }: { className?: string; size?: number; color?: string; delay?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} style={{ color, animationDelay: `${delay}s` }}
      className={`pointer-events-none absolute fill-current motion-safe:animate-twinkle ${className}`}>
      <path d="M12 0c.6 7 5 11.4 12 12-7 .6-11.4 5-12 12-.6-7-5-11.4-12-12 7-.6 11.4-5 12-12z" />
    </svg>
  );
}
