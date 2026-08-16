"use client";

import { Link as HeroLink, buttonVariants } from "@heroui/react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { useLocale } from "@/lib/locale-context";
import { socials } from "@/lib/translations";

const iconGhost = buttonVariants({ variant: "ghost", size: "sm", isIconOnly: true });

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-foreground/6 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm font-semibold text-accent">{t.footer.rights}</p>
        <div className="flex items-center gap-2">
          <HeroLink
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.header.linkedinLabel}
            className={iconGhost}
          >
            <FaLinkedinIn aria-hidden className="size-4 text-accent" />
          </HeroLink>
          <HeroLink
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.header.githubLabel}
            className={iconGhost}
          >
            <SiGithub aria-hidden className="size-4 text-accent" />
          </HeroLink>
        </div>
      </div>
    </footer>
  );
}
