import Section from "./Section";
import Reveal from "./Reveal";
import { experience } from "@/lib/content";

function Check() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"
      className="mt-2 size-4 shrink-0 stroke-a">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="My work experiences" sub="Where I’ve been building.">
      <ol className="ml-1 border-l-2 border-dashed border-line pl-5 sm:ml-0 sm:pl-7">
        {experience.map((e) => (
          <li key={e.company} className="relative min-w-0 pb-10 last:pb-0">
            <span aria-hidden className={`absolute -left-[calc(1.25rem+7px)] top-3 size-3 rounded-full sm:-left-[calc(1.75rem+7px)] bg-a ring-4 ring-tint ${e.current ? "motion-safe:animate-ping-soft" : ""}`} />
            <Reveal className="grid min-w-0 gap-5 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-7 lg:gap-10">
              {/* Who, where, when */}
              <div className="min-w-0 md:sticky md:top-6 md:self-start">
                <div className="mb-3 flex items-center gap-3">
                  <span aria-hidden className="grid size-14 place-items-center rounded-xl border-2 border-ink bg-tint font-head text-lg font-extrabold text-a shadow-[3px_3px_0_var(--b)]">
                    {e.mark}
                  </span>
                  {e.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-surface px-3 py-0.5 text-[.85rem] font-medium">
                      <i className="size-2 rounded-full bg-[#2fd0a8]" />Current role
                    </span>
                  )}
                </div>
                <div className="font-mono text-[.85rem] font-medium text-muted">{e.period}</div>
                <h3 className="mt-1 font-head text-xl font-extrabold leading-tight">{e.company}</h3>
                <p className="mt-1 font-semibold text-a">{e.role}</p>
                <p className="text-muted">{e.location}</p>
              </div>

              {/* What I did */}
              <div className="min-w-0 rounded-2xl border-2 border-ink bg-surface p-4 shadow-[4px_4px_0_var(--b)] sm:p-6 sm:shadow-[6px_6px_0_var(--b)] lg:p-7">
                <ul className="grid gap-3">
                  {e.points.map((p) => (
                    <li key={p} className="flex min-w-0 gap-2.5 sm:gap-3"><Check /><span className="min-w-0 break-words">{p}</span></li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t-2 border-dashed border-line pt-4">
                  {e.stack.map((t) => (
                    <span key={t} className="rounded-full bg-tint px-2.5 py-0.5 font-mono text-[.8rem] font-medium text-a">{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}