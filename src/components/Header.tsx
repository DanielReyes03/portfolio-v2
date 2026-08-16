"use client";

import { useEffect, useRef, useState } from "react";
import { Button, Link as HeroLink, Tabs, buttonVariants } from "@heroui/react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { IoCloseOutline, IoMenuOutline, IoMoonOutline, IoSunnyOutline } from "react-icons/io5";
import { useLocale } from "@/lib/locale-context";
import { useTheme } from "@/lib/theme-context";
import { socials } from "@/lib/translations";

const NAV_ITEMS = [
  { id: "about", key: "about" as const },
  { id: "experience", key: "experience" as const },
  { id: "projects", key: "projects" as const },
  { id: "stack", key: "stack" as const },
  { id: "contact", key: "contact" as const },
];

const iconGhost = buttonVariants({ variant: "ghost", size: "sm", isIconOnly: true });

export function Header() {
  const { locale, t, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const listRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(
    null,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const tab = tabRefs.current[activeSection];
    const list = listRef.current;
    if (!tab || !list) return;

    const update = () => {
      const listRect = list.getBoundingClientRect();
      const tabRect = tab.getBoundingClientRect();
      setIndicator({ left: tabRect.left - listRect.left, width: tabRect.width });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [activeSection]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[height,background-color,backdrop-filter,box-shadow] duration-300 ${
        scrolled
          ? "h-16 border-b border-foreground/6 bg-background/75 shadow-[0_1px_0_0_rgba(0,0,0,0.02)] backdrop-blur-lg"
          : "h-20 border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="rounded-md text-lg font-extrabold tracking-[-0.02em] outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          {t.header.name}
        </a>

        <Tabs.Root
          selectedKey={activeSection}
          onSelectionChange={(key) => setActiveSection(String(key))}
          className="hidden md:block"
        >
          <div className="relative">
            {indicator && (
              <span
                aria-hidden
                className="shadow-blue-sm pointer-events-none absolute inset-y-1.5 z-0 rounded-full bg-surface transition-[left,width] duration-300 ease-out"
                style={{ left: indicator.left, width: indicator.width }}
              />
            )}
            <Tabs.List
              ref={listRef}
              aria-label={t.nav.menuLabel}
              className="flex items-center gap-1 rounded-full border border-foreground/6 bg-surface-secondary/80 px-2 py-1.5"
            >
              {NAV_ITEMS.map((item) => (
                <Tabs.Tab
                  key={item.id}
                  id={item.id}
                  href={`#${item.id}`}
                  ref={(el) => {
                    tabRefs.current[item.id] = el;
                  }}
                  className="h-auto w-auto shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium text-foreground/70 outline-none data-[selected]:font-semibold data-[selected]:text-accent focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {t.nav[item.key]}
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </div>
        </Tabs.Root>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button
            variant="ghost"
            size="sm"
            onPress={toggleLocale}
            aria-label={t.header.langToggleLabel}
            className="min-w-14 font-semibold tracking-wide"
          >
            <span
              key={locale}
              className="locale-fade inline-flex items-center gap-1"
            >
              <span className={locale === "es" ? "text-accent" : "text-muted"}>
                ES
              </span>
              <span className="text-foreground/25">/</span>
              <span className={locale === "en" ? "text-accent" : "text-muted"}>
                EN
              </span>
            </span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            isIconOnly
            onPress={toggleTheme}
            aria-label={
              theme === "dark"
                ? t.header.themeToggleToLight
                : t.header.themeToggleToDark
            }
          >
            {theme === "dark" ? (
              <IoSunnyOutline aria-hidden className="size-4" />
            ) : (
              <IoMoonOutline aria-hidden className="size-4" />
            )}
          </Button>

          <HeroLink
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.header.linkedinLabel}
            className={`${iconGhost} hidden sm:inline-flex`}
          >
            <FaLinkedinIn aria-hidden className="size-4" />
          </HeroLink>
          <HeroLink
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.header.githubLabel}
            className={`${iconGhost} hidden sm:inline-flex`}
          >
            <SiGithub aria-hidden className="size-4" />
          </HeroLink>

          <Button
            variant="ghost"
            size="sm"
            isIconOnly
            className="md:hidden"
            aria-label={t.nav.menuLabel}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onPress={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? (
              <IoCloseOutline aria-hidden className="size-5" />
            ) : (
              <IoMenuOutline aria-hidden className="size-5" />
            )}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-foreground/6 bg-background/95 px-5 pb-6 pt-2 shadow-blue-md backdrop-blur-lg md:hidden"
        >
          <nav
            aria-label={t.nav.menuLabel}
            className="flex flex-col divide-y divide-foreground/6"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center gap-3">
            <HeroLink
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.header.linkedinLabel}
              className={iconGhost}
            >
              <FaLinkedinIn aria-hidden className="size-4" />
            </HeroLink>
            <HeroLink
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.header.githubLabel}
              className={iconGhost}
            >
              <SiGithub aria-hidden className="size-4" />
            </HeroLink>
          </div>
        </div>
      )}
    </header>
  );
}
