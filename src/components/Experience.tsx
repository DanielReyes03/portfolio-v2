"use client";

import { Card } from "@heroui/react";
import { useLocale } from "@/lib/locale-context";
import { Reveal } from "./Reveal";

export function Experience() {
  const { locale, t } = useLocale();

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-accent/[0.03] px-6 py-24 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <span
          className="mesh-blob -left-24 -top-16 size-[22rem] bg-accent/[0.07]"
          style={{ animationDuration: "26s" }}
        />
        <span
          className="mesh-blob -bottom-32 -right-16 size-[26rem] bg-accent-deep/[0.06]"
          style={{ animationDuration: "32s", animationDelay: "-10s" }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <h2
            key={locale}
            className="locale-fade text-center text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl"
          >
            {t.experience.heading}
          </h2>
        </Reveal>

        <div className="relative mt-14">
          <div
            aria-hidden
            className="absolute left-[7px] top-2 bottom-2 w-px bg-border sm:left-[9px]"
          />
          <div className="space-y-8" role="list">
            {t.experience.items.map((item, i) => (
              <Reveal key={`${locale}-${i}`} delay={i * 90}>
                <div role="listitem" className="relative pl-8 sm:pl-11">
                  <span
                    aria-hidden
                    className="absolute left-0 top-6 size-3.5 -translate-y-1/2 rounded-full bg-accent ring-4 ring-background shadow-blue-sm sm:size-4"
                  />
                  <Card className="transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-md">
                    <Card.Content>
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <p className="text-lg font-bold tracking-[-0.01em] text-foreground">
                          {item.role}
                          {item.company && (
                            <span className="font-medium text-foreground/55">
                              {" "}
                              — {item.company}
                            </span>
                          )}
                        </p>
                        <p className="shrink-0 text-sm font-medium text-muted sm:text-right">
                          {item.period}
                        </p>
                      </div>
                      <ul className="mt-4 space-y-2.5">
                        {item.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex gap-3 text-[15px] leading-relaxed text-foreground/70"
                          >
                            <span
                              aria-hidden
                              className="mt-2.5 size-1 shrink-0 rounded-full bg-accent/50"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </Card.Content>
                  </Card>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
