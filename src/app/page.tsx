"use client";

import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Stack } from "@/components/Stack";
import { useLocale } from "@/lib/locale-context";

export default function Home() {
  const { t } = useLocale();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
      >
        {t.skipLink}
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Stack />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
