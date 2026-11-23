import Image from "next/image";
import Section from "./Section";
import Reveal from "./Reveal";
import { projects } from "@/lib/content";

const linkClass = "rounded-full border-[1.5px] border-line px-3.5 py-1 text-[.95rem] font-semibold transition hover:border-a hover:text-a";
const ext = (href: string) => (href === "#" ? {} : { target: "_blank", rel: "noreferrer" });

export default function Work() {
  return (
    <Section id="projects" title="Featured projects" sub="A selection of products and platforms I recently worked on.">
      <ul className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.title} className="min-w-0">
            <Reveal delay={(i % 3) * 0.09} className="h-full">
              <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border-2 border-ink bg-surface transition-transform duration-300 sm:hover:-translate-x-[3px] sm:hover:-translate-y-[3px] sm:hover:shadow-[6px_6px_0_var(--a)]">
                <div className="flex gap-1.5 border-b-2 border-ink bg-tint px-3 py-2.5">
                  {[0, 1, 2].map((d) => <i key={d} className="size-[9px] rounded-full border-[1.5px] border-ink bg-line" />)}
                </div>
                {p.image && (
                  <Image src={p.image} alt={`${p.title} preview`} width={800} height={500}
                    className="aspect-[16/10] w-full border-b-2 border-ink object-cover" />
                )}
                <div className="flex min-w-0 flex-1 flex-col gap-2 p-4 sm:p-5">
                  <h3 className="break-words font-head text-lg font-extrabold leading-tight sm:text-xl">
                    {p.title}
                    {p.status && <span className="ml-2 rounded-full bg-tint px-2 py-0.5 align-middle font-mono text-[.75rem] font-medium text-a">{p.status}</span>}
                  </h3>
                  <p className="break-words text-sm leading-7 text-muted sm:text-base">{p.description}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                    {p.stack.map((t) => (
                      <span key={t} className="max-w-full break-words rounded-full bg-tint px-2.5 py-0.5 font-mono text-xs font-medium text-a">{t}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <a href={p.live} {...ext(p.live)} className={linkClass}>Live demo</a>
                    <a href={p.github} {...ext(p.github)} className={linkClass}>GitHub</a>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
