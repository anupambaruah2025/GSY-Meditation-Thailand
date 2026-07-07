"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { withBase } from "@/lib/base-path";

const links = [
  { label: "About", href: withBase("/#about") },
  { label: "Method", href: withBase("/method-of-meditation") },
  { label: "Benefits", href: withBase("/#benefits") },
  { label: "Dhams", href: withBase("/#dhams") },
  { label: "Events", href: withBase("/#events") },
  { label: "FAQ", href: withBase("/#faq") },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-background/70 to-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href={withBase("/")} className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-full border border-gold/50 text-lg text-gold">
            {"ॐ"}
          </span>
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-foreground">
            Guru Siyag Siddha Yoga
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-display text-xs font-medium uppercase tracking-widest text-foreground/70 transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <ButtonLink href="/online-initiation" variant="gold" className="px-5 py-2.5">
            Free Initiation
          </ButtonLink>
        </div>

        <button
          className="grid size-10 place-items-center rounded-md text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={cn(
          "overflow-hidden border-t border-border bg-background/95 backdrop-blur lg:hidden",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2.5 font-display text-sm uppercase tracking-widest text-foreground/80 hover:bg-card hover:text-gold"
            >
              {l.label}
            </a>
          ))}
          <ButtonLink href="/online-initiation" variant="gold" className="mt-3">
            Free Initiation
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
