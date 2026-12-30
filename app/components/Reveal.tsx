"use client";

import { useEffect, useRef } from "react";

export default function Reveal({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;
    const sections = root.current.querySelectorAll("section");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.removeAttribute("data-wait");
          observer.unobserve(entry.target);
        }
      }
    });
    for (const section of sections) {
      if (section.getBoundingClientRect().top > innerHeight) section.setAttribute("data-wait", "");
      observer.observe(section);
    }
    // Kroki i wiadomości rozpoczynają się po wejściu listy na ekran.
    const sequences = root.current.querySelectorAll("[data-sequence]");
    const sequenceObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-playing", entry.isIntersecting);
      }
    });
    for (const list of sequences) sequenceObserver.observe(list);
    return () => {
      observer.disconnect();
      sequenceObserver.disconnect();
    };
  }, []);
  return <div ref={root}>{children}</div>;
}
