import Section from "./Section";
import Reveal from "./Reveal";
import { skills } from "@/lib/content";

const border = ["border-a", "border-b", "border-line"];

export default function Skills() {
  return (
    <Section id="skills" title="What I work with" sub="The tools I reach for every day.">
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-4 xl:gap-8">
        {skills.map((group, index) => (
          <Reveal key={group.title} delay={(index % 4) * 0.09} className="min-w-0">
            <h3 className="mb-3 font-head text-lg font-extrabold">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item, itemIndex) => (
                <span
                  key={item}
                  className={`max-w-full break-words rounded-full border-[1.5px] bg-surface px-3 py-1 text-sm font-medium transition hover:-translate-y-0.5 sm:text-[.95rem] ${border[itemIndex % 3]}`}
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
