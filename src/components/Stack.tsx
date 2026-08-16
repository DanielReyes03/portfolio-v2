"use client";

import { useState } from "react";
import { Card, Tabs } from "@heroui/react";
import { useLocale } from "@/lib/locale-context";
import { STACK_ENTRIES, STACK_FILTER_ORDER } from "@/lib/stack-data";
import type { StackFilterKey } from "@/lib/translations";
import { Reveal } from "./Reveal";
import { handleSpotlightMove, Spotlight } from "./Spotlight";

export function Stack() {
  const { locale, t } = useLocale();
  const [filter, setFilter] = useState<StackFilterKey>("all");

  const visible =
    filter === "all"
      ? STACK_ENTRIES
      : STACK_ENTRIES.filter((entry) => entry.categories.includes(filter));

  return (
    <section id="stack" className="bg-accent/[0.03] px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2
            key={locale}
            className="locale-fade text-center text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl"
          >
            {t.stack.heading}
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div key={locale} className="locale-fade mt-8">
            <Tabs.Root
              selectedKey={filter}
              onSelectionChange={(key) => setFilter(key as StackFilterKey)}
            >
              <Tabs.List
                aria-label={t.stack.heading}
                className="flex w-full flex-wrap justify-center gap-1"
              >
                {STACK_FILTER_ORDER.map((key) => (
                  <Tabs.Tab
                    key={key}
                    id={key}
                    className="h-auto w-auto shrink-0 rounded-full px-4 py-2 text-sm font-medium text-foreground/60 outline-none data-[selected]:bg-accent-soft data-[selected]:text-accent-soft-foreground focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {t.stack.filters[key]}
                  </Tabs.Tab>
                ))}
              </Tabs.List>
            </Tabs.Root>
          </div>
        </Reveal>

        <div
          key={`${locale}-${filter}`}
          className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 md:grid-cols-5"
        >
          {visible.map((entry, i) => {
            const Icon = entry.icon;
            return (
              <Card
                key={entry.id}
                onMouseMove={handleSpotlightMove}
                className="locale-fade group transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-md"
                style={{ animationDelay: `${Math.min(i, 14) * 25}ms` }}
              >
                <Spotlight />
                <Card.Content className="items-center gap-2.5 py-1 text-center">
                  <Icon aria-hidden style={{ color: entry.color }} className="size-7" />
                  <p className="text-xs font-semibold text-foreground sm:text-sm">
                    {t.stack.items[entry.id]}
                  </p>
                </Card.Content>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
