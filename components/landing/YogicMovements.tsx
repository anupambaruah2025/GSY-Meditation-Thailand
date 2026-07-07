import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";

/** Involuntary Yogic Movements — dark editorial. */
export function YogicMovements() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="relative" data-reveal>
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
            <Image
              src="/images/statement.jpg"
              alt="Spontaneous yogic movements during meditation"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        </div>

        <div>
          <SectionHeading
            index="06"
            eyebrow="During Meditation"
            title="Spontaneous yogic kriyas."
          />
          <div
            className="mt-8 space-y-5 text-base leading-relaxed text-foreground/75"
            data-reveal
          >
            <p>
              Many practitioners find their bodies moving into yogic postures
              entirely on their own during meditation. These kriyas cannot be
              begun, halted or controlled by the seeker — they unfold under the
              guidance of the awakened Kundalini.
            </p>
            <p>
              Each person&apos;s movements are unique, shaped by exactly what
              their body and mind need in that moment. They are never willed;
              they are the divine energy at work, quietly setting right whatever
              needs healing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
