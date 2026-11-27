import { FaArrowUpRightDots, FaGithub, FaLinkedin, FaDownload } from "react-icons/fa6";

import Sparkle from "./Sparkle";
import CodeWindow from "./CodeWindow";
import { profile } from "@/lib/content";

const socials = [
  { name: "GitHub", href: "https://github.com/yaminphyu", icon: FaGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/yamin-phyu-982192197/", icon: FaLinkedin },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate grid min-w-0 grid-cols-1 items-center gap-12 overflow-x-clip py-14 sm:gap-14 sm:py-20 lg:min-h-162.5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-10 lg:py-24 xl:gap-16 xl:py-28"
    >
      <Sparkle className="left-[46%] top-5" size={26} />
      <Sparkle className="bottom-3 left-[38%]" size={16} color="var(--b)" delay={1.1} />
      <Sparkle className="right-[3%] top-1.5" size={20} color="#ffc84a" delay={2.2} />

      <div className="relative z-10 min-w-0">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-muted motion-safe:animate-rise sm:mb-6">
          <span className="animate-wave">👋</span>
          Hello, I&apos;m
        </div>

        <h1 className="mb-2 wrap-break-word font-head text-[clamp(2.7rem,8vw,5.5rem)] font-extrabold leading-[1.04] tracking-tighter motion-safe:animate-rise">
          Yamin Phyu<span className="text-a">.</span>
        </h1>

        <h2 className="mb-5 font-head text-[clamp(1.35rem,4vw,2.2rem)] font-bold leading-tight text-a motion-safe:animate-rise [animation-delay:.08s] sm:mb-6">
          Frontend Developer
        </h2>

        <p className="mb-7 max-w-140 text-base leading-7 text-muted motion-safe:animate-rise [animation-delay:.16s] sm:mb-8 sm:text-lg sm:leading-8">
          {profile.intro}
        </p>

        <div className="mb-7 flex flex-wrap items-center gap-3 motion-safe:animate-rise [animation-delay:.24s] sm:mb-8 sm:gap-4">
          <a
            href="#projects"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-a bg-a px-5 py-3 text-sm font-semibold text-on-a shadow-[4px_4px_0_var(--b)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[5px_5px_0_var(--b)] sm:px-6 sm:text-base"
          >
            View My Work
            <FaArrowUpRightDots size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
          <a
            href="/YaminPhyu-Resume.pdf"
            download="Yamin-Phyu-Resume.pdf"
            className="
              inline-flex items-center justify-center gap-2
              rounded-full border border-line
              px-6 py-3
              font-semibold
              text-ink
              transition-all duration-300
              hover:-translate-y-1
              hover:border-a
              hover:bg-a
              hover:text-white
            "
          >
            <FaDownload size={15} />
            Download Resume
          </a>
          {/* <a
            href="#contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-line bg-surface px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-a sm:px-6 sm:text-base"
          >
            Contact Me
          </a> */}
        </div>

        <div className="flex flex-wrap items-center gap-3 motion-safe:animate-rise [animation-delay:.32s]">
          {socials.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-a hover:bg-a hover:text-on-a sm:size-11"
            >
              <Icon size={18} />
            </a>
          ))}
          <span className="ml-1 text-xs text-muted sm:ml-2 sm:text-sm">Find me online</span>
        </div>
      </div>

      <div className="relative mx-auto w-full min-w-0 max-w-155 motion-safe:animate-rise [animation-delay:.2s]">
        <div className="pointer-events-none absolute inset-8 rounded-full bg-a/10 blur-[70px] sm:inset-10 sm:blur-[90px]" />
        <div className="relative z-10 min-w-0">
          <CodeWindow />
        </div>
      </div>
    </section>
  );
}
