import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes } from "react";

type Variant = "primary" | "outline" | "ghost" | "gold";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
}

const styles: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-gold hover:text-[#0e1110]",
  gold: "bg-gold text-[#0e1110] hover:bg-primary hover:text-primary-foreground",
  outline:
    "border border-foreground/25 text-foreground hover:border-gold hover:text-gold",
  ghost: "text-foreground/80 hover:text-gold",
};

/** Anchor styled as a button. Squared corners + uppercase for the cinematic look. */
export function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-xs font-semibold uppercase tracking-widest transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}
