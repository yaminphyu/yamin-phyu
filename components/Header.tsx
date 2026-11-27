
"use client";

import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { profile } from "@/lib/content";

const accents = [
  { id: "pink", color: "#d6247f", label: "Pink accent" },
  { id: "lavender", color: "#6d45e8", label: "Lavender accent" },
  { id: "mint", color: "#0b8f73", label: "Mint accent" },
];

const links = ["About", "Skills", "Experience", "Projects"];
// const links = ["About", "Skills", "Experience", "Projects", "Contact"];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const setAccent = (id: string) => {
    document.documentElement.dataset.accent = id;

    try {
      localStorage.setItem("accent", id);
    } catch {}
  };

  const toggleTheme = () => {
    const d = document.documentElement;
    const next = d.dataset.theme === "dark" ? "light" : "dark";

    d.dataset.theme = next;

    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 shadow-sm backdrop-blur-xl">
      {/* Header container */}
      <div className="mx-auto w-full max-w-360 px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        <div className="relative flex min-w-0 items-center justify-between gap-3 py-4 sm:py-5">

          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="shrink-0 font-head text-lg font-extrabold tracking-tight sm:text-xl"
          >
            {profile.logo}
            <b className="text-a">.</b>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-4 font-medium lg:flex xl:gap-5"
          >
            {links.map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="whitespace-nowrap text-muted transition-colors hover:text-a"
              >
                {label}
              </a>
            ))}

            <AccentControls setAccent={setAccent} />
            <ThemeButton onClick={toggleTheme} />
          </nav>

          {/* Mobile Controls */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <AccentControls setAccent={setAccent} compact />

            <ThemeButton onClick={toggleTheme} compact />

            <button
              type="button"
              aria-label={
                menuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-a hover:text-a"
            >
              {menuOpen ? (
                <FaXmark size={18} />
              ) : (
                <FaBars size={17} />
              )}
            </button>
          </div>

          {/* Mobile Navigation Dropdown */}
          {menuOpen && (
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="absolute inset-x-0 top-full mt-2 grid grid-cols-2 gap-2 rounded-2xl border border-line bg-surface p-3 shadow-xl lg:hidden"
            >
              {links.map((label) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  onClick={closeMenu}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-muted transition-colors hover:bg-tint hover:text-a"
                >
                  {label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

function AccentControls({
  setAccent,
  compact = false,
}: {
  setAccent: (id: string) => void;
  compact?: boolean;
}) {
  return (
    <span
      role="group"
      aria-label="Accent color"
      className={`flex items-center ${
        compact ? "gap-1.5" : "gap-2"
      }`}
    >
      {accents.map((accent) => (
        <button
          key={accent.id}
          type="button"
          aria-label={accent.label}
          onClick={() => setAccent(accent.id)}
          style={{ background: accent.color }}
          className={`${
            compact ? "size-[17px] sm:size-5" : "size-[22px]"
          } cursor-pointer rounded-full border-2 border-surface ring-[1.5px] ring-line transition-transform hover:scale-110`}
        />
      ))}
    </span>
  );
}

function ThemeButton({
  onClick,
  compact = false,
}: {
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Switch light or dark theme"
      className={`cursor-pointer whitespace-nowrap rounded-full border-[1.5px] border-line bg-surface font-medium transition-colors hover:border-a ${
        compact
          ? "px-2.5 py-1.5 text-xs sm:px-3 sm:text-sm"
          : "px-3.5 py-1 text-[.95rem]"
      }`}
    >
      Theme
    </button>
  );
}
