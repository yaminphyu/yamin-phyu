
import ScrollProgress from "@/components/ScrollProgress";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import { profile } from "@/lib/content";
import BackToTop from "@/components/BackToTop";

const link = "hover:text-a hover:underline";
const ext = (href: string) =>
  href === "#"
    ? {}
    : { target: "_blank", rel: "noreferrer" };

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <BackToTop />
      <Header />
      {/* Main Portfolio Content */}
      <div className="mx-auto w-full max-w-360 min-w-0 px-4 pt-24 sm:px-6 sm:pt-28 md:px-8 xl:px-12 2xl:px-16">
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Work />
          {/* <Contact /> */}
        </main>
        <footer className="flex min-w-0 flex-col items-start justify-between gap-4 border-t border-line pb-10 pt-6 text-sm text-muted sm:flex-row sm:flex-wrap sm:items-center sm:pb-12 sm:text-[.95rem]">
          <p>
            © 2026 {profile.name}. Made with Next.js and Tailwind CSS.
          </p>
          <nav className="flex max-w-full flex-wrap gap-x-4 gap-y-2 font-medium sm:gap-5">
            <a href={`mailto:${profile.email}`} className={`${link} break-all`}>{profile.email}</a>
            <a href={profile.github} {...ext(profile.github)} className={link}>GitHub</a>
            <a href={profile.linkedin} {...ext(profile.linkedin)} className={link}>LinkedIn</a>
          </nav>
        </footer>
      </div>
    </>
  );
}
