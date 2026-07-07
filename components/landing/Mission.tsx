import Image from "next/image";

/** Gurudev's Mission — full-bleed cinematic statement band with parallax. */
export function Mission() {
  return (
    <section
      id="mission"
      data-section="Mission"
      className="relative flex min-h-[90svh] items-center overflow-hidden"
    >
      <div
        data-parallax="0.14"
        className="absolute inset-0 z-0"
        style={{ transform: "translateY(var(--py,0))" }}
      >
        <Image
          src="/images/events/bangkok/16.jpg"
          alt="Thousands gathered to meditate on World Meditation Day, Bangkok"
          fill
          sizes="100vw"
          className="scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5">
        <p className="eyebrow mb-6" data-reveal>
          03 — The Vision
        </p>
        <h2
          className="max-w-4xl text-4xl font-bold leading-[1.02] text-foreground sm:text-6xl lg:text-7xl"
          data-reveal
        >
          Some seek change.{" "}
          <span className="text-gold">Others awaken it.</span>
        </h2>
        <div
          className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-foreground/80"
          data-reveal
        >
          <p>
            Material progress alone has left an inner emptiness unfilled.
            Gurudev Siyag&apos;s mission answers it — awakening the divine
            potential dormant in every person and ushering humanity into its
            next, spiritual stage of evolution: the Divine Transformation of the
            Human Being.
          </p>
          <p className="border-l-2 border-gold pl-5 font-display text-lg italic text-foreground">
            &ldquo;I have set out alone to raise the Sattva Guna in mankind. No
            nation, religion, race or caste holds any claim over me.&rdquo;
            <span className="mt-1 block text-sm not-italic uppercase tracking-widest text-muted">
              Gurudev Siyag
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
