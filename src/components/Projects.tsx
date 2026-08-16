"use client";

import { useState } from "react";
import { Card, Link as HeroLink } from "@heroui/react";
import { IoArrowForward } from "react-icons/io5";
import { useLocale } from "@/lib/locale-context";
import type { ProjectMinor } from "@/lib/translations";
import { Reveal } from "./Reveal";
import { handleSpotlightMove, Spotlight } from "./Spotlight";

const PAGE_SIZE = 2;

const TINTS: Record<
  ProjectMinor["tint"],
  { card: string; shapeA: string; shapeB: string; shapeC: string }
> = {
  rose: {
    card: "bg-rose-50/70 border-rose-900/5 dark:bg-rose-500/[0.07] dark:border-rose-400/15",
    shapeA: "border-rose-400/25",
    shapeB: "bg-rose-400/15",
    shapeC: "bg-rose-500/10",
  },
  sky: {
    card: "bg-sky-50/70 border-sky-900/5 dark:bg-sky-500/[0.07] dark:border-sky-400/15",
    shapeA: "border-sky-400/25",
    shapeB: "bg-sky-400/15",
    shapeC: "bg-sky-500/10",
  },
  emerald: {
    card: "bg-emerald-50/70 border-emerald-900/5 dark:bg-emerald-500/[0.07] dark:border-emerald-400/15",
    shapeA: "border-emerald-400/25",
    shapeB: "bg-emerald-400/15",
    shapeC: "bg-emerald-500/10",
  },
  amber: {
    card: "bg-amber-50/70 border-amber-900/5 dark:bg-amber-500/[0.07] dark:border-amber-400/15",
    shapeA: "border-amber-400/25",
    shapeB: "bg-amber-400/15",
    shapeC: "bg-amber-500/10",
  },
  violet: {
    card: "bg-violet-50/70 border-violet-900/5 dark:bg-violet-500/[0.07] dark:border-violet-400/15",
    shapeA: "border-violet-400/25",
    shapeB: "bg-violet-400/15",
    shapeC: "bg-violet-500/10",
  },
};

function GeometricMark({ tint }: { tint: ProjectMinor["tint"] }) {
  const t = TINTS[tint];
  return (
    <div
      aria-hidden
      className="relative mb-5 h-24 w-full overflow-hidden rounded-2xl"
    >
      <span
        className={`absolute -left-6 -top-8 size-32 rounded-[36%] border-2 ${t.shapeA} rotate-12`}
      />
      <span
        className={`absolute right-2 top-2 size-16 rounded-full ${t.shapeB}`}
      />
      <span
        className={`absolute bottom-[-2.5rem] left-16 size-24 rounded-[30%] ${t.shapeC} rotate-45`}
      />
    </div>
  );
}

export function Projects() {
  const { locale, t } = useLocale();
  const f = t.projects.featured;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visibleMinor = t.projects.minor.slice(0, visibleCount);
  const hasMore = visibleCount < t.projects.minor.length;

  return (
    <section id="projects" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2
            key={locale}
            className="locale-fade text-center text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl"
          >
            {t.projects.heading}
          </h2>
        </Reveal>

        {/* Featured project */}
        <Reveal delay={80}>
          <div
            onMouseMove={handleSpotlightMove}
            className="group relative mt-14 grid overflow-hidden rounded-[28px] border border-foreground/6 bg-surface shadow-blue-sm transition-all duration-300 hover:shadow-blue-md md:grid-cols-2"
          >
            <Spotlight />
            <div className="relative flex min-h-[240px] flex-col items-start justify-end overflow-hidden bg-gradient-to-br from-accent to-accent-deep p-9 sm:p-10">
              <div
                aria-hidden
                className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_18%_20%,rgba(255,255,255,0.25),transparent_45%),radial-gradient(circle_at_85%_75%,rgba(255,255,255,0.18),transparent_40%)]"
              />
              <span
                aria-hidden
                className="absolute -right-10 -top-10 size-44 rounded-[38%] border-2 border-white/20 rotate-12"
              />
              <span
                aria-hidden
                className="absolute bottom-6 right-10 size-16 rounded-full bg-white/10"
              />
              <p
                aria-hidden
                className="relative text-4xl font-extrabold tracking-[-0.03em] text-white"
              >
                Dentoo
              </p>
              <p aria-hidden className="relative mt-1 text-sm font-medium text-white/70">
                dentoo.app
              </p>
            </div>

            <div className="flex flex-col justify-center gap-4 p-8 sm:p-10">
              <span
                key={locale}
                className="locale-fade w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-soft-foreground"
              >
                {f.kicker}
              </span>
              <h3
                key={`${locale}-title`}
                className="locale-fade text-2xl font-extrabold tracking-[-0.02em] text-foreground"
              >
                {f.title}
              </h3>
              <p
                key={`${locale}-desc`}
                className="locale-fade text-[15px] leading-[1.7] text-foreground/70"
              >
                {f.description}
              </p>
              <HeroLink
                href={f.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span key={`${locale}-link`} className="locale-fade">
                  {f.linkLabel}
                </span>
                <IoArrowForward
                  aria-hidden
                  className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </HeroLink>
            </div>
          </div>
        </Reveal>

        {/* Minor projects */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {visibleMinor.map((project, i) => (
            <Reveal key={`${locale}-${i}`} delay={(i % PAGE_SIZE) * 100}>
              <Card
                onMouseMove={handleSpotlightMove}
                className={`group h-full border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-blue-md ${TINTS[project.tint].card}`}
              >
                <Spotlight />
                <Card.Content>
                  <GeometricMark tint={project.tint} />
                  <h3 className="text-lg font-bold tracking-[-0.01em] text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-foreground/70">
                    {project.description}
                  </p>
                  {project.href && (
                    <HeroLink
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>{project.linkLabel}</span>
                      <IoArrowForward
                        aria-hidden
                        className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </HeroLink>
                  )}
                </Card.Content>
              </Card>
            </Reveal>
          ))}
        </div>

        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-6 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
            >
              {t.projects.loadMoreLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
