"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "What is Guru Siyag Siddha Yoga (GSSY)?",
    a: "It is a meditation-and-mantra based yoga drawn from the Nath tradition. Through Shaktipat the dormant Kundalini is awakened, freeing the seeker from disease, addiction and stress while guiding them toward self-realisation.",
  },
  {
    q: "Is the practice really free?",
    a: "Yes. GSSY, including online initiation (Shaktipat Diksha), is always offered completely free of charge to everyone, everywhere.",
  },
  {
    q: "Do I need any special ability or belief?",
    a: "No. The practice is simple, natural and effortless. It asks only for sincerity — the chanting of the mantra and regular meditation. It is open to people of every nation, religion and background.",
  },
  {
    q: "How does GSSY heal diseases?",
    a: "When the Kundalini awakens it rises along the spine and clears the blockages in its path. Spontaneous yogic kriyas arise only in the affected part of the body and continue until that area is healed — gradually relieving even conditions considered incurable.",
  },
  {
    q: "How does it free a person from addiction?",
    a: 'Regular practice dissolves the very desire for the substance from within, so there is no struggle and no withdrawal. As Gurudev said, "You do not have to give up the things — the things will give you up."',
  },
  {
    q: "How do I begin?",
    a: "Start with the online initiation (Shaktipat Diksha), then chant the Sanjeevani mantra as often as you can while going about daily life, and sit for meditation regularly.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" data-section="FAQ" className="bg-cream-100/30">
      <div className="mx-auto max-w-3xl px-5 py-28">
        <SectionHeading
          index="10"
          eyebrow="Frequently Asked"
          title="Questions & answers."
          subtitle="Everything a new seeker usually asks about Guru Siyag Siddha Yoga."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 border-t border-border" data-reveal>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-border">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg font-medium text-foreground">
                    {f.q}
                  </span>
                  <Plus
                    size={20}
                    className={cn(
                      "shrink-0 text-gold transition-transform duration-300",
                      isOpen && "rotate-45"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-sm leading-relaxed text-muted">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
