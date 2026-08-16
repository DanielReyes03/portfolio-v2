"use client";

import Image from "next/image";
import { useLocale } from "@/lib/locale-context";
import { Reveal } from "./Reveal";

export function About() {
  const { locale, t } = useLocale();

  return (
    <section id="about" className="px-6 py-24 sm:py-28">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[340px_1fr] md:gap-16">
        <Reveal className="mx-auto md:mx-0">
          <div className="relative mx-auto w-64 sm:w-72 md:w-full">
            <div
              aria-hidden
              className="halo-breathe absolute -inset-6 -z-10 rounded-[40px] bg-accent/25 blur-3xl"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] border border-foreground/6 shadow-blue-lg">
              <Image
                src="/static/me.jpeg"
                alt={t.about.photoAlt}
                fill
                sizes="(min-width: 768px) 340px, 288px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div className="text-center md:text-left">
          <Reveal>
            <h2
              key={locale}
              className="locale-fade text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl"
            >
              {t.about.heading}
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p
              key={locale}
              className="locale-fade mx-auto mt-5 max-w-xl text-lg leading-[1.65] text-foreground/70 md:mx-0"
            >
              {t.about.paragraph}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
