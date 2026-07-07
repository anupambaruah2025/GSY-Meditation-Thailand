import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Gift, HandHeart, Infinity as InfinityIcon, Check } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Online Initiation (Shaktipat Diksha) — Free Sanjeevani Mantra",
  description:
    "Receive Shaktipat Diksha and the life-giving Sanjeevani mantra online, from home, completely free of charge. Awaken the Kundalini through Guru Siyag Siddha Yoga.",
  alternates: { canonical: "/online-initiation" },
};

const benefits = [
  "Always free of charge — nothing to pay, nothing to leave, nowhere to go.",
  "Awakens the dormant Kundalini energy.",
  "Heals physical, mental and spiritual afflictions.",
  "Frees the seeker from every kind of addiction, without withdrawal.",
  "Improves focus and memory — a boon for students and children.",
  "Leads to spiritual evolution, self-realisation and, ultimately, salvation.",
];

const highlights = [
  { icon: Gift, label: "Completely free", desc: "No fees, no donations, ever." },
  { icon: HandHeart, label: "A descent of grace", desc: "Spiritual energy transmitted from Guru to seeker." },
  { icon: InfinityIcon, label: "For all humanity", desc: "Every nation, faith and background." },
];

export default function OnlineInitiationPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="border-b border-border bg-cream-100/40">
          <div className="mx-auto max-w-3xl px-5 pb-16 pt-32 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-secondary"
            >
              <ArrowLeft size={16} /> Back to home
            </Link>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Shaktipat Diksha
            </p>
            <h1 className="mt-3 text-4xl font-bold text-foreground sm:text-5xl">
              Online Initiation
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Completely free of charge — receive Shaktipat and the life-giving
              Sanjeevani mantra from the comfort of your home.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-16">
          <blockquote className="rounded-xl border border-border bg-cream-100 px-6 py-5 text-center font-serif text-lg italic text-secondary">
            Waves of the mind are knowledge. Peace of the mind is meditation.
            <br />
            Knowledge is a collection of outer experiences; meditation is a
            moment of self-realisation.
          </blockquote>

          <div className="mt-10 space-y-5 text-base leading-relaxed text-foreground/85">
            <p>
              <strong className="text-secondary">Shaktipat</strong> is the
              transmission of spiritual energy from Guru to disciple — often
              described as a <em>&ldquo;descent of grace&rdquo;</em>{" "}
              into the seeker&apos;s body and mind. It is the first step on the path, and
              through Guru Siyag Siddha Yoga it can now be received by anyone,
              anywhere, without travelling to meet the Guru in person.
            </p>
            <p>
              When the Kundalini awakens by this method it rises along the spinal
              column, clearing every blockage in its path — illness, addiction and
              unrest alike. Involuntary yogic movements (kriyas) may arise during
              meditation; they appear only in the part of the body that needs
              healing, and they cease once that area is well. It takes only 15–20
              minutes a day to begin.
            </p>
          </div>

          {/* Sanjeevani Mantra card */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-gold/50 bg-gradient-to-br from-cream-100 to-primary/10">
            <div className="px-6 py-8 text-center">
              <div className="mx-auto grid size-12 place-items-center rounded-full bg-primary text-2xl text-primary-foreground">
                {"ॐ"}
              </div>
              <h2 className="mt-4 text-2xl font-bold text-secondary">
                The Sanjeevani Mantra
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-foreground/85">
                The Sanjeevani mantra is the divine word through which Gurudev
                Siyag imparts Shaktipat. It is given at the moment of initiation
                and chanted silently — without moving the lips or tongue — during
                meditation and throughout the day.
              </p>

              {/* Mantra video — listen and chant along */}
              <div className="mx-auto mt-6 max-w-xl">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-foreground/5 shadow-md">
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src="https://www.youtube-nocookie.com/embed/UasCAjR5y3M?start=229&rel=0"
                    title="Guru Siyag Sanjeevani Mantra"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <p className="mt-3 text-sm text-muted">
                  Listen to the Sanjeevani mantra and chant along — silently,
                  without moving your lips or tongue — during meditation.{" "}
                  <a
                    href="https://www.youtube.com/watch?v=UasCAjR5y3M&t=229s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary hover:text-secondary"
                  >
                    Watch on YouTube →
                  </a>
                </p>
              </div>
            </div>
          </div>

          <h2 className="mt-14 text-2xl font-bold text-secondary">
            What the practice brings
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {benefits.map((b, i) => (
              <li
                key={i}
                className="flex gap-3 rounded-xl border border-border bg-card px-4 py-3"
              >
                <Check size={18} className="mt-0.5 shrink-0 text-primary" />
                <span className="text-sm leading-relaxed text-foreground/85">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.label}
                  className="rounded-xl border border-border bg-cream-100 p-5 text-center"
                >
                  <Icon className="mx-auto text-primary" size={24} />
                  <div className="mt-2 font-serif text-lg font-bold text-secondary">
                    {h.label}
                  </div>
                  <div className="mt-1 text-sm text-muted">{h.desc}</div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl bg-secondary px-6 py-10 text-center text-primary-foreground">
            <h3 className="text-2xl font-bold">Take initiation today</h3>
            <p className="mx-auto mt-3 max-w-lg text-primary-foreground/80">
              Register for your free online Shaktipat Diksha and begin the
              practice from home — no cost, no obligation.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <ButtonLink
                href="https://gurusiyag.org/online-initiationshaktipat-diksha/"
                className="bg-primary hover:bg-gold hover:text-foreground"
              >
                Register for Free Initiation
              </ButtonLink>
              <ButtonLink
                href="/method-of-meditation"
                variant="outline"
                className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
              >
                See the Method of Meditation
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
