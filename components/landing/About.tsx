import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";

/** About GSSY — dark editorial layout. */
export function About() {
  return (
    <section
      id="about"
      data-section="About"
      className="mx-auto max-w-7xl px-5 py-28"
    >
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            index="02"
            eyebrow="Introduction"
            title="An easy path, open to all."
            subtitle="Guru Siyag Siddha Yoga is a meditation-and-mantra practice — completely free of cost, for every human being."
          />

          <div
            className="mt-8 space-y-5 text-base leading-relaxed text-foreground/75"
            data-reveal
          >
            <p className="dropcap">
              Siddha Yoga aims to carry every practitioner to the summit of human
              evolution and, in time, to bring about the divine transformation of
              all mankind. Along the way the seeker is gradually released from
              physical illness, mental unrest, stress and every kind of addiction.
            </p>
            <p>
              Handed down from the ancestral masters of the{" "}
              <span className="text-gold">Nath tradition</span>, it quietly
              gathers within it the essence of many yogas — Bhakti, Karma, Raja,
              Kriya, Gyan, Laya and Bhava — into a single, natural discipline.
            </p>
          </div>

          <blockquote
            className="mt-8 border-l-2 border-gold pl-5 font-display text-xl italic text-foreground"
            data-reveal
          >
            &ldquo;I will introduce you to the One who already dwells inside
            you.&rdquo;
            <span className="mt-1 block text-sm not-italic uppercase tracking-widest text-muted">
              Gurudev Siyag
            </span>
          </blockquote>
        </div>

        <div className="relative" data-reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/about.jpg"
              alt="Welcome to Guru Siyag Siddha Yoga"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>
          <span className="absolute -bottom-4 -left-4 hidden font-display text-7xl font-bold text-gold/15 lg:block">
            ॐ
          </span>
        </div>
      </div>
    </section>
  );
}
