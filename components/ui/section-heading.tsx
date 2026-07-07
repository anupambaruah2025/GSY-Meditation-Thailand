import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string; // chapter number, e.g. "02"
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Editorial chapter heading: ghosted oversized numeral, small-caps chapter
 * label with rule, large serif title, measured subtitle.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "relative max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
      data-reveal
    >
      {index && (
        <span
          aria-hidden="true"
          className={cn(
            "chapter-num pointer-events-none absolute -top-10 select-none text-[7rem] sm:-top-14 sm:text-[9rem]",
            align === "center" ? "left-1/2 -translate-x-1/2" : "-left-2"
          )}
        >
          {index}
        </span>
      )}

      <div
        className={cn(
          "relative mb-6 flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        {index && (
          <span className="eyebrow">Chapter {index}</span>
        )}
        <span className="h-px w-10 bg-gold/60" />
        {eyebrow && <span className="eyebrow text-muted">{eyebrow}</span>}
      </div>

      <h2 className="relative text-4xl text-foreground sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="relative mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
