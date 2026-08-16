"use client";

import { Link as HeroLink } from "@heroui/react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { useLocale } from "@/lib/locale-context";
import { socials } from "@/lib/translations";
import { Reveal } from "./Reveal";

export function Contact() {
  const { locale, t } = useLocale();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-accent to-accent-deep px-6 py-28 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.18),transparent_45%),radial-gradient(circle_at_85%_85%,rgba(255,255,255,0.14),transparent_45%)]"
      />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-8 text-center">
        <Reveal>
          <h2
            key={locale}
            className="locale-fade text-[clamp(2.25rem,3.5vw+1.5rem,3.75rem)] font-extrabold tracking-[-0.03em] text-white"
          >
            {t.contact.heading}
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <p key={`${locale}-sub`} className="locale-fade text-lg text-white/75">
            {t.contact.subheading}
          </p>
        </Reveal>

        <Reveal delay={140}>
          <a
            href={`mailto:${socials.email}`}
            className="rounded-md text-2xl font-extrabold tracking-[-0.01em] text-white underline decoration-white/35 decoration-2 underline-offset-4 outline-none transition-colors hover:decoration-white focus-visible:ring-2 focus-visible:ring-white sm:text-3xl"
          >
            {socials.email}
          </a>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
            <HeroLink
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-13 items-center gap-2 rounded-full bg-white px-7 text-base font-semibold text-accent-deep shadow-blue-cta transition-all duration-300 hover:-translate-y-0.5 hover:shadow-blue-cta-hover active:translate-y-0 active:scale-[0.97]"
            >
              <FaLinkedinIn aria-hidden className="size-4" />
              {t.contact.linkedinLabel}
            </HeroLink>
            <HeroLink
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-13 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 active:translate-y-0 active:scale-[0.97]"
            >
              <SiGithub aria-hidden className="size-4" />
              {t.contact.githubLabel}
            </HeroLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
