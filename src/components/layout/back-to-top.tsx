"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Floating button that returns to the top of the page once the visitor has scrolled down. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 480);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function scrollToTop() {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      inert={!visible}
      className={cn(
        "group fixed right-5 bottom-5 z-40 grid size-11 place-items-center rounded-full border border-blue/15 bg-white/90 text-blue shadow-[0_10px_30px_-12px_rgb(46_63_109/0.45)] backdrop-blur-md transition-[opacity,translate,background-color,color] duration-300 ease-(--ease-soft) hover:bg-blue hover:text-white motion-reduce:transition-none sm:right-8 sm:bottom-8",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ArrowUp
        aria-hidden="true"
        className="size-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
        strokeWidth={2}
      />
    </button>
  );
}
