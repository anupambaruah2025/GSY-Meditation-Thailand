"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { withBase } from "@/lib/base-path";

const quotes = [
  "I will introduce you to the One who is already inside you.",
  "In our spiritual science every disease is curable — even those medical science has declared incurable.",
  "Youth is the time to acquire spiritual knowledge.",
  "Yoga cannot be accomplished without the Name of God.",
];

/**
 * Gurudev quote carousel — set against a soft peacock-feather backdrop.
 * The peacock feather is a traditional emblem of divine beauty and grace
 * in Indian spirituality (associated with Krishna), echoing the site's
 * devotional register.
 */
export function Quotes() {
  const [i, setI] = useState(0);
  const move = (d: number) => setI((v) => (v + d + quotes.length) % quotes.length);

  return (
    <section className="relative overflow-hidden border-y border-border">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={withBase("/images/peacock-gold.jpg")}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_75%_at_50%_50%,var(--color-background)_35%,transparent_80%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/50" />

      <div className="relative mx-auto max-w-5xl px-5 py-28 text-center">
        <span className="font-display text-6xl leading-none text-gold/40">&ldquo;</span>
        <blockquote className="mx-auto mt-4 min-h-40 max-w-4xl font-display text-3xl font-medium leading-tight text-foreground transition-opacity duration-300 sm:text-5xl">
          {quotes[i]}
        </blockquote>
        <p className="mt-6 font-display text-xs uppercase tracking-[0.3em] text-gold">
          Gurudev Siyag
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => move(-1)}
            aria-label="Previous quote"
            className="grid size-11 place-items-center rounded-full border border-border bg-background/70 text-foreground/70 backdrop-blur transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {quotes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Quote ${idx + 1}`}
                className={
                  "h-1.5 rounded-full transition-all " +
                  (idx === i ? "w-8 bg-gold" : "w-1.5 bg-border")
                }
              />
            ))}
          </div>
          <button
            onClick={() => move(1)}
            aria-label="Next quote"
            className="grid size-11 place-items-center rounded-full border border-border bg-background/70 text-foreground/70 backdrop-blur transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
