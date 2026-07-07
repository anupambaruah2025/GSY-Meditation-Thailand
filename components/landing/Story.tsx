"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { withBase } from "@/lib/base-path";

/**
 * Chapter 01 — The Life of Gurudev.
 * Pinned scrollytelling: as the reader scrolls through this tall section,
 * seven acts of Gurudev Siyag's life crossfade — image, year and prose —
 * while a vertical timeline fills. Self-contained scroll logic (rAF-throttled).
 */
type Act = {
  year: string;
  title: string;
  text: string;
  img: string;
  alt: string;
};

const acts: Act[] = [
  {
    year: "1926",
    title: "A village called Palana",
    text: "On 24 November 1926, in a poor farming family of Palana — a small desert village near Bikaner, Rajasthan — a boy named Ramlal was born. His father died when he was barely three; childhood was a quiet struggle for survival.",
    img: withBase("/images/dham-palana.jpg"),
    alt: "Palana Dham, the village of Gurudev's birth",
  },
  {
    year: "1944",
    title: "Duty before dreams",
    text: "At eighteen, with his mother to care for, he set aside any hope of college and joined the Indian Railways as a clerk. He married, raised five children, and lived an ordinary working life — faithfully, and without complaint.",
    img: withBase("/images/statement.jpg"),
    alt: "Gurudev Shri Ramlal Ji Siyag",
  },
  {
    year: "1968",
    title: "The fear that opened a door",
    text: "In the winter of 1968 an inexplicable dread of death seized him, though no illness could be found. An astrologer friend prescribed an ancient remedy: invoke Goddess Gayatri — one hundred and twenty-five thousand chants over sacred fire. From Navratri onward he rose before dawn, morning and evening, for three unbroken months.",
    img: withBase("/images/faq.jpg"),
    alt: "Gurudev in contemplation",
  },
  {
    year: "1969",
    title: "The light within",
    text: "On the morning of 1 January 1969, lying with closed eyes, he found his body filled with a white light brighter than any he knew — and from his navel rose a humming, like bees over a honeycomb: the Gayatri mantra, now chanting itself. What had been willed practice had become ceaseless grace.",
    img: withBase("/images/kundalini.jpg"),
    alt: "The awakened Kundalini — the light within",
  },
  {
    year: "1984",
    title: "The Master's grace",
    text: "Reading Swami Vivekananda, he understood that no seeker walks far without a Guru. He surrendered to Baba Shri Gangainath Ji Yogi of the Nath lineage, and by his Master's grace attained Krishna Siddhi in 1984 — coming to know the Divine both formless and with form.",
    img: withBase("/images/dham-jamsar.jpg"),
    alt: "Jamsar Dham — seat of Baba Shri Gangainath Ji Yogi",
  },
  {
    year: "1990",
    title: "The mission begins",
    text: "At his Guru's command he left the Railways early, in 1986, and from 1990 began giving Shaktipat initiation publicly — founding Adhyatma Vigyan Satsang Kendra at Jodhpur on 10 May 1993, so that awakening could reach every home, always free of charge.",
    img: withBase("/images/mission.jpg"),
    alt: "The Divine Transformation of the Human Being — Gurudev's mission",
  },
  {
    year: "2017",
    title: "The Guru beyond the body",
    text: "On 5 June 2017 Gurudev left his mortal frame. He had always said the body is not the Guru — a Siddha Guru is beyond it, present in all places and times. Seekers across the world still receive initiation through his voice and image, and the awakening continues.",
    img: withBase("/images/kundalini-landscape.jpg"),
    alt: "Kundalini Landscape — Gurudev Shri Ramlal Ji Siyag, the Divine Initiator",
  },
];

export function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const range = rect.height - window.innerHeight;
        const p = range > 0 ? Math.max(0, Math.min(1, -rect.top / range)) : 0;
        const idx = Math.min(acts.length - 1, Math.floor(p * acts.length));
        setActive(idx);
        if (lineRef.current) {
          lineRef.current.style.height = `${(p * 100).toFixed(1)}%`;
        }
        ticking = false;
      });
    };

    if (reduced) {
      setActive(0);
      return;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      data-section="The Life"
      className="relative h-[700vh]"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-end overflow-hidden">
        {/* Image layers — crossfade + slow zoom on the active plate */}
        {acts.map((a, i) => (
          <div
            key={a.year}
            aria-hidden={i !== active}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1200ms] ease-out",
              i === active ? "opacity-100" : "opacity-0"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={a.img}
              alt={a.alt}
              className={cn(
                "h-full w-full object-cover transition-transform duration-[6000ms] ease-out",
                i === active ? "scale-110" : "scale-100"
              )}
            />
          </div>
        ))}
        {/* Readability scrim — cream, directional */}
        <div className="absolute inset-0 scrim" />

        {/* Chapter label */}
        <div className="absolute left-5 top-24 sm:left-10">
          <p className="eyebrow">Chapter 01 · The Life of Gurudev</p>
        </div>

        {/* Vertical timeline (right edge) */}
        <div className="absolute bottom-16 right-6 top-28 hidden w-px bg-border sm:right-12 sm:block">
          <div
            ref={lineRef}
            className="w-px bg-gradient-to-b from-gold to-primary"
            style={{ height: "0%" }}
          />
          {acts.map((a, i) => (
            <span
              key={a.year}
              className={cn(
                "absolute -left-[5px] flex items-center gap-2 transition-colors duration-500",
                i <= active ? "text-gold" : "text-muted/50"
              )}
              style={{ top: `${(i / (acts.length - 1)) * 100}%` }}
            >
              <span
                className={cn(
                  "block size-[11px] rounded-full border-2 transition-all duration-500",
                  i <= active
                    ? "border-gold bg-gold"
                    : "border-border bg-background"
                )}
              />
              <span
                className="absolute right-4 whitespace-nowrap text-[10px] tracking-[0.2em]"
                style={{ fontFamily: "var(--font-label)" }}
              >
                {a.year}
              </span>
            </span>
          ))}
        </div>

        {/* Act text — crossfades with the plate */}
        <div className="relative mx-auto mb-16 w-full max-w-6xl px-5 sm:mb-24 sm:px-10">
          <div className="relative min-h-64 max-w-xl">
            {acts.map((a, i) => (
              <div
                key={a.year}
                aria-hidden={i !== active}
                className={cn(
                  "absolute inset-x-0 bottom-0 transition-all duration-700 ease-out",
                  i === active
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-6 opacity-0"
                )}
              >
                <div
                  className="text-7xl text-transparent sm:text-8xl"
                  style={{
                    fontFamily: "var(--font-display)",
                    WebkitTextStroke:
                      "1.5px color-mix(in srgb, var(--color-gold) 75%, transparent)",
                  }}
                >
                  {a.year}
                </div>
                <h3 className="mt-3 text-3xl text-foreground sm:text-4xl">
                  {a.title}
                </h3>
                <p className="mt-4 rounded-xl bg-background/70 p-4 text-base leading-relaxed text-foreground/85 backdrop-blur-sm sm:text-lg">
                  {a.text}
                </p>
              </div>
            ))}
          </div>

          {/* Progress hint */}
          <div
            className="mt-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-muted"
            style={{ fontFamily: "var(--font-label)" }}
          >
            <span className="text-gold">
              {String(active + 1).padStart(2, "0")}
            </span>
            / {String(acts.length).padStart(2, "0")} — keep scrolling
          </div>
        </div>
      </div>
    </section>
  );
}
