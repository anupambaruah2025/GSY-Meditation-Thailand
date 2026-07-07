"use client";

import { useEffect } from "react";

/**
 * Global scroll effects (Rideradian-style):
 *  - reveals any [data-reveal] / [data-reveal-x] element once it enters view
 *  - drives parallax on [data-parallax] via a --py CSS variable
 *  - updates the fixed section counter (#fx-index / #fx-label) from [data-section]
 * Mounted once, near the root. No dependencies.
 */
export function ScrollFX() {
  useEffect(() => {
    // 1) Reveal on scroll
    const revealEls = document.querySelectorAll("[data-reveal], [data-reveal-x]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));

    // 2) Section counter
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section]")
    );
    const idxEl = document.getElementById("fx-index");
    const labelEl = document.getElementById("fx-label");
    const totalEl = document.getElementById("fx-total");
    if (totalEl) totalEl.textContent = String(sections.length).padStart(2, "0");

    const sIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            const i = sections.indexOf(el) + 1;
            if (idxEl) idxEl.textContent = String(i).padStart(2, "0");
            if (labelEl) labelEl.textContent = el.dataset.section || "";
          }
        }
      },
      { threshold: 0.55 }
    );
    sections.forEach((el) => sIo.observe(el));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 3) Parallax
    const parallax = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );

    // 4) Horizontal scroll reels — the strip slides sideways as its tall
    //    section scrolls past (a pinned, scroll-linked photo reel).
    const reels = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reel]")
    );
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

    if (reduced) {
      // No motion: let the reel be manually scrollable instead.
      reels.forEach((r) => r.parentElement?.classList.add("reel-scroll"));
    }

    const progressEl = document.getElementById("fx-progress");

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        // Reading progress bar
        if (progressEl) {
          const max =
            document.documentElement.scrollHeight - window.innerHeight;
          const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
          progressEl.style.width = `${pct.toFixed(2)}%`;
        }

        for (const el of parallax) {
          const speed = parseFloat(el.dataset.parallax || "0.15");
          const rect = el.getBoundingClientRect();
          const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -speed;
          el.style.setProperty("--py", `${offset.toFixed(1)}px`);
        }

        if (!reduced) {
          for (const track of reels) {
            const section = track.closest<HTMLElement>("[data-reel-section]");
            const viewport = track.parentElement;
            if (!section || !viewport) continue;
            const rect = section.getBoundingClientRect();
            const range = rect.height - window.innerHeight;
            const progress =
              range > 0 ? clamp(-rect.top / range, 0, 1) : 0;
            const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
            // start a touch to the right, glide to fully left
            const x = 40 - progress * (overflow + 80);
            track.style.setProperty("--rx", `${x.toFixed(1)}px`);
          }
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      sIo.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
