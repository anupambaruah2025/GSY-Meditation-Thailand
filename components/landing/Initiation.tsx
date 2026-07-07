import { ButtonLink } from "@/components/ui/button";
import { Gift, Infinity as InfinityIcon, HandHeart } from "lucide-react";
import { withBase } from "@/lib/base-path";

const highlights = [
  { icon: Gift, label: "Completely free", desc: "No charge, ever." },
  { icon: HandHeart, label: "Shaktipat Diksha", desc: "A descent of grace from Guru to seeker." },
  { icon: InfinityIcon, label: "For all humanity", desc: "Every nation, faith and background." },
];

/**
 * Online Initiation CTA — the peacock feather & embroidered fabric photo
 * as a full immersive background (a traditional emblem of divine grace),
 * with a scrim so the invitation to begin stays perfectly legible.
 */
export function Initiation() {
  return (
    <section id="initiation" data-section="Initiation" className="mx-auto max-w-7xl px-5 py-16">
      <div className="relative overflow-hidden rounded-2xl border border-gold/40 px-6 py-16 text-center sm:px-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBase("/images/peacock-fabric.jpg")}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Scrim: strong behind the copy, easing off toward the edges so the
            photo's jewel tones still glow through at the corners. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_85%_at_50%_45%,var(--color-background)_45%,color-mix(in_srgb,var(--color-background)_55%,transparent)_75%,transparent_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(240,194,74,0.15),transparent_60%)]" />
        <div className="relative">
          <p className="eyebrow" data-reveal>
            09 — Online Initiation · Shaktipat Diksha
          </p>
          <h2
            className="mt-5 text-4xl font-bold text-foreground sm:text-6xl"
            data-reveal
          >
            Begin your practice today.
          </h2>
          <p
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-foreground/75"
            data-reveal
          >
            Shaktipat is a descent of grace — the transmission of spiritual energy
            from Guru to disciple that awakens the Kundalini. Receive it online,
            from anywhere in the world, entirely free of charge.
          </p>

          <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
            {highlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.label}
                  className="rounded-lg border border-border bg-background/80 p-6 backdrop-blur-sm"
                  data-reveal
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <Icon className="mx-auto text-gold" size={24} />
                  <div className="mt-3 font-display text-lg font-semibold text-foreground">
                    {h.label}
                  </div>
                  <div className="mt-1 text-sm text-muted">{h.desc}</div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4" data-reveal>
            <ButtonLink href="/online-initiation" variant="gold">
              Receive Free Initiation
            </ButtonLink>
            <ButtonLink href="/method-of-meditation" variant="outline">
              How to Meditate
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
