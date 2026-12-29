"use client";

import { useEffect, useRef, useState } from "react";
import Photo, { type Shot } from "@/components/ui/Photo";
import type { Pillar } from "@/types";

export type LeadershipCardItem = Pillar & { shot: Shot };

export default function LeadershipCards({
  items,
  galleryShots,
}: {
  items: LeadershipCardItem[];
  galleryShots: Shot[];
}) {
  const wrapperRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [entered, setEntered] = useState<boolean[]>(() => items.map(() => false));

  // Entrance observer for each card (directional fade/slide + image settle)
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setEntered(items.map(() => true));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idxAttr = (entry.target as HTMLElement).dataset.cardIndex;
          if (idxAttr === undefined) return;
          const idx = Number(idxAttr);
          setEntered((prev) => {
            if (prev[idx]) return prev;
            const next = [...prev];
            next[idx] = true;
            return next;
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    wrapperRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  // Smooth scroll-linked stacking depth effect on desktop (`lg+`)
  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId = 0;

    const resetStyles = () => {
      cardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.transform = "";
        card.style.opacity = "";
      });
    };

    const updateStack = () => {
      rafId = 0;
      if (!mqDesktop.matches || mqReduced.matches) {
        resetStyles();
        return;
      }

      const wrappers = wrapperRefs.current;
      const cards = cardRefs.current;
      const count = wrappers.length;

      for (let i = 0; i < count; i++) {
        const card = cards[i];
        const wrapper = wrappers[i];
        if (!card || !wrapper) continue;

        let depth = 0;
        // Measure how much subsequent cards have scrolled over this sticky card
        for (let j = i + 1; j < count; j++) {
          const nextWrapper = wrappers[j];
          if (!nextWrapper) continue;
          const nextRect = nextWrapper.getBoundingClientRect();
          const currentTop = 98 + i * 18;
          const distance = nextRect.top - currentTop;
          const range = 360;
          if (distance < range) {
            const p = Math.min(Math.max(1 - distance / range, 0), 1);
            depth += p;
          }
        }

        const scale = Math.max(0.88, 1 - depth * 0.032);
        const translateY = -Math.min(depth * 4, 16);
        const opacity = Math.max(0.76, 1 - depth * 0.055);

        card.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateStack);
      }
    };

    updateStack();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
      resetStyles();
    };
  }, [items.length]);

  return (
    <div>
      {/* Stacked horizontal leadership track cards */}
      <div className="space-y-6 lg:space-y-10">
        {items.map((item, index) => {
          const isEven = index % 2 === 0;
          const isVisible = entered[index];
          const progressPct = ((index + 1) / items.length) * 100;

          return (
            <div
              key={item.title}
              ref={(el) => {
                wrapperRefs.current[index] = el;
              }}
              data-card-index={index}
              className="lg:sticky"
              style={{
                top: `${98 + index * 18}px`,
                zIndex: index + 1,
              }}
            >
              <article
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`card-xl group relative overflow-hidden border border-teal-dark/8 shadow-[0_18px_50px_rgba(24,57,68,0.06)] transition-[box-shadow,border-color] duration-500 ease-out will-change-transform hover:border-cyan-bright/45 hover:shadow-[0_26px_64px_rgba(24,57,68,0.11)] ${
                  isEven ? "bg-white" : "bg-[#edf8f9]"
                }`}
                style={{ transformOrigin: "top center" }}
              >
                <div
                  className={`grid grid-cols-1 items-center gap-7 p-5 sm:p-7 lg:grid-cols-2 lg:gap-12 lg:p-8 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isVisible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
                  }`}
                >
                  {/* Image column */}
                  <div
                    className={`card relative overflow-hidden aspect-[16/11] bg-teal-dark/5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    } ${
                      isVisible
                        ? "translate-x-0"
                        : isEven
                          ? "lg:-translate-x-4"
                          : "lg:translate-x-4"
                    }`}
                  >
                    <div
                      className={`absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
                        isVisible ? "scale-100" : "scale-[1.07]"
                      }`}
                    >
                      <Photo
                        shot={item.shot}
                        sizes="(max-width: 1024px) 92vw, 40rem"
                        priority={index === 0}
                      />
                    </div>
                  </div>

                  {/* Content column */}
                  <div
                    className={`flex flex-col justify-center px-1 sm:px-3 lg:px-6 transition-all duration-700 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    } ${
                      isVisible
                        ? "translate-x-0 translate-y-0 opacity-100"
                        : isEven
                          ? "translate-y-4 lg:translate-y-0 lg:translate-x-4 opacity-0"
                          : "translate-y-4 lg:translate-y-0 lg:-translate-x-4 opacity-0"
                    }`}
                  >
                    <div className="mb-5 flex items-center gap-3">
                      <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-teal-dark/15 bg-panel-cyan/70 px-2.5 text-micro font-semibold tracking-normal text-teal-dark transition-colors duration-300 group-hover:border-teal-dark group-hover:bg-teal-dark group-hover:text-white">
                        {item.label}
                      </span>
                      <span className="text-micro font-medium uppercase tracking-[0.14em] text-muted/70">
                        Track {item.label} of 0{items.length}
                      </span>
                    </div>

                    <h3 className="font-display text-[clamp(1.25rem,1.9vw,1.6rem)] leading-[1.24] font-semibold tracking-[-0.015em] text-ink text-balance">
                      {item.title}
                    </h3>

                    <p className="mt-4 max-w-[44ch] text-[0.925rem] leading-[1.68] text-muted">
                      {item.body}
                    </p>
                  </div>
                </div>

                {/* Subtle track progression bar along bottom edge */}
                <div className="h-[3px] w-full bg-teal-dark/5">
                  <div
                    className="h-full bg-[linear-gradient(90deg,#42c3d6_0%,#183944_100%)] transition-all duration-1000 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ width: isVisible ? `${progressPct}%` : "0%" }}
                  />
                </div>
              </article>
            </div>
          );
        })}
      </div>

      {/* Four-photo gallery strip below the 5 leadership cards (matching Figma) */}
      {galleryShots.length > 0 && (
        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 lg:mt-20 lg:grid-cols-4">
          {galleryShots.map((shot, idx) => (
            <div
              key={shot.src ?? idx}
              className="card-xl card-lift row-in visible group relative aspect-[4/5] overflow-hidden border border-teal-dark/8 bg-white shadow-[0_14px_36px_rgba(24,57,68,0.06)]"
              style={{ "--i": idx } as React.CSSProperties}
            >
              <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
                <Photo
                  shot={shot}
                  sizes="(max-width: 1024px) 46vw, 20rem"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
