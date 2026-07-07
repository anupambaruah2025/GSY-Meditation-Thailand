import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";

const points = [
  {
    n: "01",
    t: "The dormant force",
    d: "A feminine divine energy rests, coiled and asleep, at the base of the spine in every human body.",
  },
  {
    n: "02",
    t: "Awakened by Shaktipat",
    d: "Through Gurudev's transmission of grace, this energy stirs and begins to rise along the spinal column.",
  },
  {
    n: "03",
    t: "Clearing every blockage",
    d: "As it ascends it dissolves the obstructions in its path — healing the body, calming the mind, lifting the spirit.",
  },
];

/** Kundalini — dark editorial with numbered reveal list. */
export function Kundalini() {
  return (
    <section
      id="kundalini"
      data-section="Kundalini"
      className="mx-auto max-w-7xl px-5 py-28"
    >
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1" data-reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/kundalini.jpg"
              alt="Awakening of the Kundalini"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            index="04"
            eyebrow="The Inner Energy"
            title="Awakening of the Kundalini."
            subtitle="Worshipped across the ages as Radha, Sita, Parvati, Amba, Bhavani and Saraswati — this same feminine power sleeps within us all."
          />

          <div className="mt-10 divide-y divide-border border-y border-border">
            {points.map((p) => (
              <div key={p.n} className="flex gap-6 py-5" data-reveal>
                <span className="font-display text-sm text-gold">{p.n}</span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {p.t}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {p.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
