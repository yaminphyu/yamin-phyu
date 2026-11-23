import type { ReactNode } from "react";
import { profile } from "@/lib/content";

const q = (s: string) => `"${s}"`;
const K = ({ children }: { children: ReactNode }) => <span className="text-[#ff86c4]">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="text-[#7ff0d3]">{children}</span>;

const lines: ReactNode[] = [
  <><K>const</K> me = {"{"}</>,
  <> name: <S>{q(profile.name)}</S>,</>,
  <> role: <S>{q("Frontend Developer")}</S>,</>,
  <> based: <S>{q("Cambodia")}</S>,</>,
  <> stack: [<S>{q("React")}</S>, <S>{q("Next.js")}</S>, <S>{q("TypeScript")}</S>],</>,
  <> cares: [<S>{q("performance")}</S>, <S>{q("UI/UX")}</S>, <S>{q("scale")}</S>],</>,
  <> shipping: <S>{q("production-ready UIs")}</S>,</>,
  <>{"};"}</>,
  <>
    <span className="text-code-dim">{"// let’s build something lovely"}</span>
    <span className="ml-0.5 inline-block h-[1.05em] w-[.55em] bg-[#ff86c4] align-[-.2em] motion-safe:animate-blink" />
  </>,
];

export default function CodeWindow() {
  return (
    <div
      role="img"
      aria-label="Code snippet describing Yamin as a frontend developer based in Cambodia, working with React, Next.js and TypeScript"
      className="w-full min-w-0 overflow-hidden rounded-2xl border-2 border-ink bg-code text-code-ink shadow-[5px_5px_0_var(--b)] motion-safe:animate-enter-float sm:rounded-[18px] sm:shadow-[8px_8px_0_var(--b)]"
    >
      <div className="flex items-center gap-1.5 border-b-2 border-ink bg-tint px-3 py-3 sm:px-4">
        <span className="size-2.5 shrink-0 rounded-full bg-[#ff86c4] sm:size-3" />
        <span className="size-2.5 shrink-0 rounded-full bg-[#ffd479] sm:size-3" />
        <span className="size-2.5 shrink-0 rounded-full bg-[#7ff0d3] sm:size-3" />
        <span className="ml-1.5 truncate font-mono text-xs font-medium text-muted sm:ml-2 sm:text-[.8rem]">about.ts</span>
      </div>
      <pre className="max-w-full overflow-x-auto px-3 pb-4 pt-4 font-mono text-[clamp(.68rem,2.5vw,.9rem)] leading-[1.85] sm:px-5 sm:pb-5 sm:pt-5 sm:text-sm lg:text-[.9rem]">
        {lines.map((line, index) => (
          <span
            key={index}
            style={{ animationDelay: `${0.3 + index * 0.28}s` }}
            className="block whitespace-pre motion-safe:animate-show motion-safe:opacity-0"
          >
            {line}
          </span>
        ))}
      </pre>
    </div>
  );
}
