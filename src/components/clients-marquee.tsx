"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { clientCount, clientLogos, type ClientLogo } from "@/data/site";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const half = Math.ceil(clientLogos.length / 2);
const rows = [clientLogos.slice(0, half), clientLogos.slice(half)];

/**
 * Logos come in every shape, from a round badge to a long wordmark. Sizing
 * them by equal area rather than equal height keeps a wordmark from shouting
 * over a badge; the clamp stops either end going too small or too big.
 */
function logoScale(logo: ClientLogo): number {
  const aspect = logo.width / logo.height;
  return Math.min(1.45, Math.max(0.62, Math.sqrt(3 / aspect)));
}

export function ClientsMarquee() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      const tweens = gsap.utils.toArray<HTMLElement>("[data-marquee]").map((track, index) => {
        const reverse = index % 2 === 1;
        return gsap.fromTo(
          track,
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration: 42, ease: "none", repeat: -1, force3D: true },
        );
      });

      // One slow-down for the whole band, not one per row: sweeping the mouse
      // across used to cross row edges and flip each row's speed back and forth.
      const ease = (timeScale: number) =>
        gsap.to(tweens, { timeScale, duration: 0.8, ease: "power2.out", overwrite: true });
      const slow = () => ease(0.25);
      const resume = () => ease(1);
      root.addEventListener("pointerenter", slow);
      root.addEventListener("pointerleave", resume);
      return () => {
        root.removeEventListener("pointerenter", slow);
        root.removeEventListener("pointerleave", resume);
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Selected clients"
      className="overflow-hidden border-y border-ink/10 py-10 [--logo-unit:2.5rem] md:py-14 md:[--logo-unit:3.5rem]"
    >
      <div className="mb-10 flex items-baseline justify-between px-5 md:px-8">
        <p className="text-[11px] tracking-[0.28em] text-mute uppercase">
          Selected clients
        </p>
        <p className="text-[11px] tracking-[0.28em] text-mute uppercase">
          {clientCount} brands and artists
        </p>
      </div>
      <div className="flex flex-col gap-8 md:gap-10">
        {rows.map((row, rowIndex) => (
          // Its own compositor layer: the band slides without repainting logos.
          <div key={rowIndex} data-marquee className="flex w-max will-change-transform">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 || undefined}
                className="flex shrink-0 items-center gap-12 pr-12 md:gap-20 md:pr-20"
              >
                {row.map((logo) => (
                  <li key={logo.src} className="flex items-center gap-12 md:gap-20">
                    <Image
                      src={logo.src}
                      alt={copy === 1 ? "" : logo.name}
                      width={logo.width}
                      height={logo.height}
                      unoptimized
                      // Tiny files, and lazy ones popped in as they slid on screen.
                      loading="eager"
                      draggable={false}
                      style={{ height: `calc(var(--logo-unit) * ${logoScale(logo).toFixed(3)})` }}
                      className={cn(
                        "w-auto max-w-none shrink-0 select-none transition-opacity duration-300 hover:opacity-100",
                        rowIndex === 0 ? "opacity-85" : "opacity-45",
                      )}
                    />
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-signal" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
