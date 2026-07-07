"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Right-side chapter timeline (editorial scrollytelling rail).
 * Tracks the same [data-section] chapters ScrollFX counts, and lets the
 * reader jump between them. Hidden on small screens.
 */
const chapters = [
  { id: "top", label: "Prologue" },
  { id: "story", label: "The Life" },
  { id: "about", label: "The Path" },
  { id: "mission", label: "The Vision" },
  { id: "kundalini", label: "The Energy" },
  { id: "benefits", label: "The Gifts" },
  { id: "dhams", label: "The Dhams" },
  { id: "events", label: "The Gathering" },
  { id: "initiation", label: "Begin" },
  { id: "faq", label: "Questions" },
];

export function ChapterNav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const els = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { threshold: 0.2, rootMargin: "-30% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Chapters"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {chapters.map((c, i) => {
        const isActive = active === c.id;
        return (
          <a
            key={c.id}
            href={`#${c.id}`}
            className="group flex items-center gap-2.5"
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className={cn(
                "text-[10px] uppercase tracking-[0.2em] transition-all duration-300",
                isActive
                  ? "text-gold opacity-100"
                  : "translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              )}
              style={{ fontFamily: "var(--font-label)" }}
            >
              {String(i + 1).padStart(2, "0")} · {c.label}
            </span>
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                isActive
                  ? "h-6 w-[3px] bg-gold"
                  : "h-2 w-[3px] bg-border group-hover:bg-gold/60"
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}
