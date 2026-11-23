import Image from "next/image";
import { FaCode, FaMapPin } from "react-icons/fa6";

import Section from "./Section";
import Reveal from "./Reveal";
import AboutCards from "./AboutCards";
import { about, profile } from "@/lib/content";

const initials = profile.name.split(" ").map((word) => word[0]).join("");

export default function About() {
  return (
    <Section id="about" title="About me" sub="Introduction">
      <div className="grid min-w-0 items-start gap-12 lg:grid-cols-[minmax(220px,.7fr)_minmax(0,1.7fr)] lg:gap-14 xl:gap-20">
        <Reveal className="w-full">
          <div className="relative mx-auto w-fit pb-4 lg:mx-0">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-full bg-b" />
            <div className="relative grid size-40 place-items-center overflow-hidden rounded-full border-2 border-ink bg-a shadow-[0_0_0_6px_var(--surface)] sm:size-48 lg:size-56 xl:size-60">
              {profile.photo ? (
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  width={320}
                  height={320}
                  sizes="(min-width: 1280px) 240px, (min-width: 1024px) 224px, (min-width: 640px) 192px, 160px"
                  className="size-full object-cover"
                />
              ) : (
                <span aria-hidden className="font-head text-5xl font-extrabold text-on-a sm:text-6xl lg:text-7xl">
                  {initials}
                </span>
              )}
            </div>
            <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface px-3 py-2 shadow-lg sm:px-4">
              <span className="size-2 animate-pulse rounded-full bg-a" />
              <span className="text-[11px] font-semibold sm:text-xs">Frontend Developer</span>
            </div>
            <span aria-hidden className="absolute -right-3 top-3 text-2xl text-a sm:-right-4 sm:text-3xl">✦</span>
          </div>
        </Reveal>

        <div className="min-w-0">
          <Reveal delay={0.1}>
            <div className="mb-4 flex items-center gap-2">
              <span className="h-px w-8 shrink-0 bg-a" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-a sm:text-sm sm:tracking-[0.18em]">
                Get to know me
              </span>
            </div>
            <h3 className="mb-4 max-w-3xl font-head text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-[2rem]">
              Passionate about building
              <span className="text-a"> meaningful digital experiences.</span>
            </h3>
            <p className="max-w-[48rem] text-base leading-7 text-muted sm:leading-8 lg:text-lg">
              {about.bio}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 text-xs text-muted sm:px-4 sm:text-sm">
                <FaCode size={14} className="shrink-0 text-a" />
                React & Next.js
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 text-xs text-muted sm:px-4 sm:text-sm">
                <FaMapPin size={14} className="shrink-0 text-a" />
                Cambodia
              </div>
            </div>
          </Reveal>

          <div className="mt-6 sm:mt-8">
            <AboutCards />
          </div>
        </div>
      </div>
    </Section>
  );
}
