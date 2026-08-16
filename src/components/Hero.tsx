"use client";

import { useEffect, useRef } from "react";
import { IoArrowForward } from "react-icons/io5";
import { useLocale } from "@/lib/locale-context";
import { Reveal } from "./Reveal";

export function Hero() {
  const { locale, t } = useLocale();
  const meshRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = meshRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        node.style.transform = `translateY(${window.scrollY * 0.15}px)`;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 pt-20 text-center"
    >
      <div
        ref={meshRef}
        aria-hidden
        className="mesh-gradient pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <span
          className="mesh-blob left-[8%] top-[8%] size-[26rem] bg-accent/40"
          style={{ animationDuration: "8s" }}
        />
        <span
          className="mesh-blob right-[10%] top-[2%] size-[28rem] bg-accent-deep/35"
          style={{ animationDuration: "11s", animationDelay: "-4s" }}
        />
        <span
          className="mesh-blob left-[32%] top-[42%] size-[30rem] bg-accent/28"
          style={{ animationDuration: "9.5s", animationDelay: "-7s" }}
        />
        <span
          className="mesh-blob bottom-[2%] right-[16%] size-[24rem] bg-accent-deep/28"
          style={{ animationDuration: "12s", animationDelay: "-2s" }}
        />
      </div>

      <div className="flex flex-col items-center gap-7">
        <Reveal>
          <h1
            key={locale}
            className="locale-fade text-[clamp(2.75rem,4.5vw+1.75rem,5.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-foreground"
          >
            {t.hero.title}
          </h1>
        </Reveal>

        <Reveal delay={100}>
          <p
            key={locale}
            className="locale-fade max-w-[620px] text-lg leading-[1.65] text-foreground/70"
          >
            {t.hero.description}
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="#projects"
              className="cta-shimmer group inline-flex h-13 items-center gap-2 rounded-full bg-gradient-to-br from-accent to-accent-deep px-7 text-base font-semibold text-white shadow-blue-cta transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-blue-cta-hover active:translate-y-0 active:scale-[0.97] active:shadow-blue-cta"
            >
              <span key={locale} className="locale-fade">
                {t.hero.ctaPrimary}
              </span>
              <IoArrowForward
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal delay={300} className="absolute inset-x-0 bottom-6 sm:bottom-8">
        <a
          href="#about"
          aria-label={t.hero.scrollLabel}
          className="scroll-mouse-link mx-auto inline-flex w-fit rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <span className="scroll-mouse">
            <span className="scroll-mouse-wheel" />
          </span>
        </a>
      </Reveal>
    </section>
  );
}
