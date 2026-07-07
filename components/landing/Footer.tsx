import { Youtube, Facebook, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { withBase } from "@/lib/base-path";

const explore = [
  ["About Siddha Yoga", withBase("/#about")],
  ["Method of Meditation", withBase("/method-of-meditation")],
  ["Online Initiation", withBase("/online-initiation")],
  ["Benefits", withBase("/#benefits")],
  ["World Meditation Day · Bangkok", withBase("/#events")],
  ["FAQ", withBase("/#faq")],
];

const socials = [
  { icon: Youtube, href: "https://www.youtube.com/@GuruSiyagVideos", label: "YouTube" },
  { icon: Facebook, href: "https://www.facebook.com/gurusiyag.org/", label: "Facebook" },
  { icon: Mail, href: "mailto:info@the-comforter.org", label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      {/* Big wordmark band */}
      <div className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="font-display text-[13vw] font-bold leading-[0.85] tracking-tight text-foreground/90 sm:text-[9vw]">
          Awaken<span className="text-gold">.</span>
        </h2>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full border border-gold/50 text-lg text-gold">
              {"ॐ"}
            </span>
            <span className="font-display text-sm font-semibold uppercase tracking-widest text-foreground">
              Guru Siyag Siddha Yoga
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            A simple, natural path of meditation and mantra — awakening the
            Kundalini and offering healing, freedom and spiritual evolution to
            all humanity, always free of charge.
          </p>
        </div>

        <div>
          <h4 className="eyebrow">Explore</h4>
          <ul className="mt-5 space-y-3">
            {explore.map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  className="group inline-flex items-center gap-1 text-sm text-foreground/70 transition-colors hover:text-gold"
                >
                  {label}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow">Connect</h4>
          <div className="mt-5 flex gap-3">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full border border-border text-foreground/70 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="eyebrow">Visit</h4>
          <p className="mt-5 flex items-start gap-2 text-sm text-muted">
            <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
            Gurudev Siyag Samadhi Sthal, Palana Dham, Bikaner (Rajasthan), India
          </p>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-5 py-6 text-center font-display text-xs uppercase tracking-widest text-muted">
          Jai Gurudev · {new Date().getFullYear()} Guru Siyag Siddha Yoga ·
          Adapted from gurusiyag.org & the-comforter.org for devotional use
        </p>
      </div>
    </footer>
  );
}
