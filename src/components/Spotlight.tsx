"use client";

import type { MouseEvent } from "react";

export function handleSpotlightMove(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--spot-x",
    `${event.clientX - rect.left}px`,
  );
  event.currentTarget.style.setProperty(
    "--spot-y",
    `${event.clientY - rect.top}px`,
  );
}

export function Spotlight() {
  return (
    <div
      aria-hidden
      className="spotlight-bg pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />
  );
}
