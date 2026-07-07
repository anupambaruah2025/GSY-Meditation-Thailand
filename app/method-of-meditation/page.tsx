import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Method of Meditation — How to Practise Guru Siyag Siddha Yoga",
  description:
    "The simple step-by-step method of Guru Siyag Siddha Yoga: how to sit, how to meditate, and how to chant the Sanjeevani mantra for 15 minutes, morning and evening.",
  alternates: { canonical: "/method-of-meditation" },
};

const steps = [
  "Sit comfortably, facing any direction — cross-legged on the floor, on a chair, or lying down if sitting is difficult.",
  "Gaze at Gurudev's image for about a minute.",
  "Close your eyes, picture Gurudev's image at the centre of your forehead, and silently ask Gurudev to help you meditate for the next 15 minutes.",
  "Mentally chant the Sanjeevani mantra given by Gurudev — without moving your lips or tongue — while you meditate.",
  "If yogic movements arise during this time, do not be alarmed. Let them happen and do not try to stop them; they are part of your inner cleansing and will settle once your chosen meditation time is over.",
  "Meditate this way for 15 minutes in the morning and 15 minutes in the evening, on an empty stomach.",
];

const remember = [
  "Keep the mantra flowing silently through the day, without tongue or lips, alongside your normal routine.",
  "You need not give up your religion — simply follow this practical method to awaken your inner energy and transform your life.",
  "Results rest entirely on your sincerity. The more devotedly you chant and meditate, the sooner healing comes.",
];

export default function MethodOfMeditationPage() {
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
              The Practice
            </p>
            <h1 className="mt-3 text-4xl font-bold text-foreground sm:text-5xl">
              Method of Meditation
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Guru Siyag Siddha Yoga rests on just two simple acts — chanting the
              mantra and meditating. Here is exactly how to do it.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-16">
          <p className="rounded-xl border-l-4 border-gold bg-cream-100 px-5 py-4 text-base leading-relaxed text-foreground/85">
            Gurudev Shri Ramlal Ji Siyag is blessed with the power of{" "}
            <strong className="text-secondary">Shaktipat</strong>, which awakens
            the Kundalini of the seeker. He bestows Shaktipat Diksha through a
            divine word — the <strong className="text-secondary">Sanjeevani
            mantra</strong>. The practice itself is effortless and can be done at
            home, even within a busy day.
          </p>

          <h2 className="mt-12 text-2xl font-bold text-secondary">
            Step by step
          </h2>
          <ol className="mt-6 space-y-5">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-serif text-sm font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <p className="pt-1 text-base leading-relaxed text-foreground/85">
                  {s}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-8 rounded-xl bg-secondary/5 px-5 py-4 text-base italic leading-relaxed text-secondary">
            For deeper meditation, keep chanting the mantra as much as you can
            even while going about your household tasks.
          </p>

          <h2 className="mt-12 text-2xl font-bold text-secondary">
            Points to remember
          </h2>
          <ul className="mt-6 space-y-4">
            {remember.map((r, i) => (
              <li key={i} className="flex gap-3">
                <Sparkles size={18} className="mt-1 shrink-0 text-gold" />
                <p className="text-base leading-relaxed text-foreground/85">{r}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-wrap gap-4 border-t border-border pt-10">
            <ButtonLink href="/online-initiation">
              Receive the Sanjeevani Mantra
            </ButtonLink>
            <ButtonLink href="/#faq" variant="outline">
              Read the FAQ
            </ButtonLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
