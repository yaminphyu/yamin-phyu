import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Section({ id, title, sub, children }: { id: string; title: string; sub: string; children: ReactNode }) {
  return (
    <section id={id} className="py-[clamp(2.5rem,6vw,4.5rem)]">
      <Reveal>
        <h2 className="font-head text-[clamp(1.8rem,4vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">{title}</h2>
      </Reveal>
      <Reveal delay={0.09}>
        <p className="mb-8 mt-2 max-w-[34rem] text-muted">{sub}</p>
      </Reveal>
      {children}
    </section>
  );
}
