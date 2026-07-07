import { ButtonLink } from "@/components/ui/button";

/**
 * Prologue — clean editorial opener. Serif headline and invitation into the
 * story; the imagery begins with Chapter 01 (The Life of Gurudev) below.
 */
export function Hero() {
  return (
    <section
      id="top"
      data-section="Prologue"
      className="relative flex min-h-[92svh] flex-col justify-center px-5 pb-16 pt-28"
    >
      {/* Soft radial warmth behind the headline */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(183,121,26,0.08),transparent_60%)]" />

      <div className="relative mx-auto w-full max-w-5xl text-center">
        <p className="eyebrow mb-6" data-reveal>
          Prologue · A Living Tradition of the Nath Lineage
        </p>

        <h1
          className="mx-auto max-w-4xl text-5xl text-foreground sm:text-7xl lg:text-8xl"
          data-reveal
        >
          The awakening of a{" "}
          <em className="italic text-secondary">divine energy</em> within.
        </h1>

        <p
          className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          data-reveal
        >
          This is the story of Guru Siyag Siddha Yoga — a simple, effortless
          practice of meditation and mantra through which the dormant Kundalini
          rises, healing body, mind and spirit. Always free, for all humanity.
        </p>

        <div
          className="mt-11 flex flex-wrap items-center justify-center gap-4"
          data-reveal
        >
          <ButtonLink href="/online-initiation" variant="gold">
            Begin Initiation
          </ButtonLink>
          <ButtonLink href="#story" variant="outline">
            Read the Story
          </ButtonLink>
        </div>

        <div
          className="mt-16 flex items-center justify-center gap-3 text-xs uppercase tracking-widest text-muted"
          style={{ fontFamily: "var(--font-label)" }}
        >
          <span className="scroll-cue inline-block">↓</span> Scroll to begin —
          1926, a village called Palana
        </div>
      </div>
    </section>
  );
}
