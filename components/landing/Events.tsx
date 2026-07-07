"use client";

import { useState, useCallback, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, MapPin, CalendarDays } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { withBase } from "@/lib/base-path";

const PHOTO_COUNT = 43;
const photos = Array.from(
  { length: PHOTO_COUNT },
  (_, i) => withBase(`/images/events/bangkok/${String(i + 1).padStart(2, "0")}.jpg`)
);

/**
 * World Meditation Day — Bangkok, as a scroll-driven horizontal reel.
 * The tall [data-reel-section] pins its viewport; ScrollFX slides the tilted
 * [data-reel] strip sideways as you scroll. Click any frame for the lightbox.
 */
export function Events() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) =>
      setOpen((v) => (v === null ? v : (v + d + photos.length) % photos.length)),
    []
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, step]);

  return (
    <section
      id="events"
      data-section="Events"
      data-reel-section
      className="relative h-[480vh]"
    >
      {/* Pinned viewport */}
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-5">
          <SectionHeading
            index="08"
            eyebrow="From our gatherings"
            title="World Meditation Day · Bangkok."
          />
          <div
            className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-xs uppercase tracking-widest text-gold"
            data-reveal
          >
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={15} /> 21 June · World Meditation Day
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} /> Bangkok, Thailand
            </span>
            <span className="text-muted normal-case tracking-normal">
              Scroll to move through the reel →
            </span>
          </div>
        </div>

        {/* Tilted, scroll-driven strip */}
        <div className="reel-tilt mt-10">
          <div className="reel-track px-[8vw]" data-reel>
            {photos.map((src, i) => (
              <button
                key={src}
                onClick={() => setOpen(i)}
                className="reel-card group h-[56vh] w-[calc(56vh*0.72)] overflow-hidden rounded-lg border border-border bg-card shadow-sm"
                style={{ transform: `translateY(${i % 2 ? "3vh" : "-3vh"})` }}
                aria-label={`Open photo ${i + 1}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`World Meditation Day Bangkok — photo ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.opacity = "0.15";
                  }}
                />
                <span className="pointer-events-none absolute bottom-3 left-3 font-serif text-sm italic text-white/90 drop-shadow">
                  Bangkok · {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {open !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-white/30 text-white"
            onClick={close}
            aria-label="Close"
          >
            <X size={20} />
          </button>
          <button
            className="absolute left-3 grid size-12 place-items-center rounded-full border border-white/30 text-white sm:left-8"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label="Previous"
          >
            <ChevronLeft size={22} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photos[open]}
            alt={`World Meditation Day Bangkok — photo ${open + 1}`}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-3 grid size-12 place-items-center rounded-full border border-white/30 text-white sm:right-8"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label="Next"
          >
            <ChevronRight size={22} />
          </button>
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/30 bg-black/40 px-4 py-1.5 font-display text-xs tracking-widest text-white">
            {String(open + 1).padStart(2, "0")} / {photos.length}
          </span>
        </div>
      )}
    </section>
  );
}
