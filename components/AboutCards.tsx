import { FaBriefcase, FaCode, FaGraduationCap, FaRocket } from "react-icons/fa6";
import Reveal from "./Reveal";

const aboutCards = [
  { title: "Experience", value: "4+ Years", description: "Frontend development", icon: FaBriefcase, highlight: true },
  { title: "Specialization", value: "Frontend", description: "React & Next.js", icon: FaCode },
  { title: "Education", value: "BE-IT", description: "Technological University (HmawBi)", icon: FaGraduationCap },
  { title: "Focus", value: "Scalable UI", description: "Performance & UX", icon: FaRocket },
];

export default function AboutCards() {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
      {aboutCards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Reveal key={card.title} delay={0.28 + index * 0.1} className="h-full min-w-0">
            <article className="group h-full min-w-0 rounded-xl border border-line bg-surface p-4 transition-all duration-300 hover:-translate-y-1 hover:border-a/50 hover:shadow-[4px_4px_0_var(--b)] sm:p-4">
              <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-a/10 text-a transition-transform duration-300 group-hover:scale-110">
                <Icon size={19} />
              </div>
              <h3 className="mb-1 text-sm font-semibold">{card.title}</h3>
              <p className={`mb-1 break-words text-lg font-bold sm:text-xl ${card.highlight ? "text-a" : "text-ink"}`}>
                {card.value}
              </p>
              <p className="text-xs leading-relaxed text-muted">{card.description}</p>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
