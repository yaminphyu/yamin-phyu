
"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setVisible(window.scrollY > 400);
    };

    updateVisibility();

    window.addEventListener("scroll", updateVisibility, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-50 grid size-12 place-items-center rounded-full border border-white/20 bg-a text-on-a shadow-lg shadow-a/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-a/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-b sm:bottom-[calc(1.75rem+env(safe-area-inset-bottom))] sm:right-7 sm:size-13 ${
        visible
          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-3 scale-90 opacity-0"
      }`}
    >
      <FaArrowUp aria-hidden="true" size={18} />
    </button>
  );
}
