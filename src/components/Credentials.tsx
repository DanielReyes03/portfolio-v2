"use client";

import { useLocale } from "@/lib/locale-context";
import { Reveal } from "./Reveal";

function List({ items }: { items: string[] }) {
  return (
    <ul className="divide-y divide-border">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 py-3.5 text-[15px] leading-relaxed text-foreground/75"
        >
          <span
            aria-hidden
            className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/60"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Credentials() {
  const { locale, t } = useLocale();

  return (
    <section id="credentials" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2
            key={locale}
            className="locale-fade text-center text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl"
          >
            {t.credentials.heading}
          </h2>
        </Reveal>

        <div key={locale} className="locale-fade mt-14 grid gap-12 md:grid-cols-2">
          <Reveal>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                {t.credentials.certsHeading}
              </h3>
              <div className="mt-4">
                <List items={t.credentials.certs} />
              </div>
            </div>
          </Reveal>

          <div className="space-y-12">
            <Reveal delay={80}>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                  {t.credentials.educationHeading}
                </h3>
                <div className="mt-4">
                  <List items={t.credentials.education} />
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                  {t.credentials.languagesHeading}
                </h3>
                <div className="mt-4">
                  <List items={t.credentials.languages} />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
