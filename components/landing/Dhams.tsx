import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";

const dhams = [
  {
    name: "Kajalvas Dham",
    img: "/images/dham-kajalvas.jpg",
    text: "A revered and long-established seat of the Nath tradition, at the foothills near Bikaner.",
  },
  {
    name: "Jamsar Dham",
    img: "/images/dham-jamsar.jpg",
    text: "Home of Baba Sri Gangainath Ji Yogi, an ascetic master of the Nath sect, born in the village of Sirma.",
  },
  {
    name: "Palana Dham",
    img: "/images/dham-palana.jpg",
    text: "Guided by the Vedic ideal of Vasudeva Kutumbakam. Site of Gurudev's Samadhi Sthal.",
  },
];

/** Sacred Dhams — dark cards with reveal + hover zoom. */
export function Dhams() {
  return (
    <section id="dhams" data-section="Sacred Dhams" className="mx-auto max-w-7xl px-5 py-28">
      <SectionHeading
        index="07"
        eyebrow="Sacred Places"
        title="The sacred Dhams."
        subtitle="Living seats of the Nath tradition, carrying forward the lineage of Guru Siyag Siddha Yoga."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {dhams.map((d, i) => (
          <article
            key={d.name}
            className="group overflow-hidden rounded-lg border border-border bg-card"
            data-reveal
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={d.img}
                alt={d.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
              <h3 className="absolute bottom-4 left-5 font-display text-xl font-semibold text-foreground">
                {d.name}
              </h3>
            </div>
            <p className="px-5 py-5 text-sm leading-relaxed text-muted">{d.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
