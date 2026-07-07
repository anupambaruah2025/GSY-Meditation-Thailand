"use client";

import { useState } from "react";
import { HeartPulse, Ban, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

type Tab = { id: string; label: string; icon: LucideIcon; points: string[] };

const tabs: Tab[] = [
  {
    id: "physical",
    label: "Body & Mind",
    icon: HeartPulse,
    points: [
      "Once awakened by Shaktipat, the Kundalini produces spontaneous yogic kriyas — postures, locks, gestures, breath regulation, and movements such as swaying, clapping or vocal sounds.",
      "Only the ailing part of the body experiences these kriyas; they draw to that region until it is strengthened, then naturally stop.",
      "They continue to tone the affected organs until healing is complete — gradually relieving even conditions medicine calls incurable, such as cancer, diabetes, arthritis, asthma, hepatitis and migraine.",
      "Mental afflictions — stress, depression, phobia, sleeplessness and anger — ease in the same way.",
      "Regular practice strengthens immunity, and students especially gain sharper concentration, grasp and memory.",
    ],
  },
  {
    id: "addiction",
    label: "Freedom from Addiction",
    icon: Ban,
    points: [
      "Steady practice frees the seeker from every addiction — drugs, alcohol, smoking, tobacco — with no withdrawal suffering.",
      "There is no struggle to quit; the very desire for the substance is dissolved from within.",
      "Because nothing was given up by force, there is no relapse.",
      'As Gurudev put it: "You do not have to give up the things — the things will give you up."',
      "The same holds for harmful foods: the craving itself quietly disappears.",
    ],
  },
  {
    id: "spiritual",
    label: "Spiritual Ascent",
    icon: Sparkles,
    points: [
      "Practice shifts one's inner tendencies upward — from Tamasic to Rajasic, and from Rajasic to Sattvic.",
      "As the spirit evolves, glimpses of the boundless past and future may appear during deep meditation.",
      "Worldly wellbeing and spiritual awakening advance together, even while living an ordinary family life.",
      "Ultimately the seeker attains salvation and is freed from the cycle of birth and death.",
    ],
  },
];

export function Benefits() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;

  return (
    <section id="benefits" data-section="Benefits" className="bg-cream-100/40">
      <div className="mx-auto max-w-5xl px-5 py-28">
        <SectionHeading
          index="05"
          eyebrow="What the practice brings"
          title="Benefits of the practice."
          subtitle="GSSY releases the practitioner from physical disease, mental disorder, spiritual affliction and every addiction — and finally from the cycle of birth and death."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 flex flex-wrap justify-center gap-3" data-reveal>
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = t.id === active;
            return (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-widest transition-colors",
                  isActive
                    ? "bg-gold text-[#0e1110]"
                    : "border border-border text-foreground/70 hover:border-gold hover:text-gold"
                )}
              >
                <Icon size={15} />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 rounded-lg border border-border bg-card p-6 sm:p-10">

          <ul className="space-y-5">
            {current.points.map((p, i) => (
              <li key={i} className="flex gap-4">
                <span className="mt-1 font-display text-xs text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-base leading-relaxed text-foreground/80">{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
