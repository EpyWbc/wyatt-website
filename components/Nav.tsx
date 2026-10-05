"use client";

import { useEffect, useState } from "react";

const items = [
  { id: "projects", label: "Projects" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export function Nav({ name }: { name: string }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="flex w-full max-w-3xl items-center justify-between gap-2 rounded-full border border-line bg-bg/60 px-3 py-2 backdrop-blur-xl"
      >
        <a href="#top" className="px-3 py-2 font-display text-sm font-semibold tracking-tight">
          {name.split(" ").map((w) => w[0]).join("")}
          <span className="text-cyan">.</span>
        </a>
        <ul className="flex min-w-0 items-center gap-1 overflow-x-auto text-sm [scrollbar-width:none]">
          {items.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`block rounded-full px-3 py-2 transition-colors duration-200 hover:text-fg ${
                  active === id ? "bg-white/10 text-fg" : "text-muted"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
