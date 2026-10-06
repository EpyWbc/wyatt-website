"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";

export const ease = [0.32, 0.72, 0, 1] as const;

const LaptopScene = dynamic(() => import("./Laptop"), {
  ssr: false,
  loading: () => null,
});

export function HeroScene({ lines }: { lines: string[] }) {
  const still = !!useReducedMotion();
  return (
    <motion.div
      className="size-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.4, ease }}
      aria-hidden
    >
      <LaptopScene lines={lines} still={still} />
    </motion.div>
  );
}

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 64, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

// Pill with the trailing icon nested in its own circle.
export function PillLink({ href, children, dark, download, external }: {
  href: string; children: React.ReactNode; dark?: boolean; download?: boolean; external?: boolean;
}) {
  return (
    <a
      href={href}
      download={download}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      className={`group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 font-medium transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${
        dark ? "bg-ink text-white" : "bg-white text-ink shadow-[0_10px_40px_-12px_rgba(14,16,20,0.18)] ring-1 ring-ink/5"
      }`}
    >
      {children}
      <span className={`grid size-9 place-items-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-1 group-hover:scale-105 ${dark ? "bg-white/10" : "bg-ink/5"}`}>
        <ArrowUpRight size={16} weight="light" />
      </span>
    </a>
  );
}

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#work", label: "Clients" },
  { href: "#about", label: "About" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav aria-label="Primary" className="fixed inset-x-0 top-6 z-40 flex justify-center px-4">
        <div className="flex w-max items-center gap-1 rounded-full bg-white/70 p-1.5 shadow-[0_10px_40px_-12px_rgba(14,16,20,0.2)] ring-1 ring-ink/5 backdrop-blur-xl">
          <ul className="hidden items-center sm:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block rounded-full px-4 py-2 text-sm text-ink/70 transition-colors duration-300 hover:bg-ink/5 hover:text-ink">{l.label}</a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative grid size-11 place-items-center rounded-full sm:hidden"
          >
            <span className={`absolute h-px w-5 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-px w-5 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </nav>
      {open && <div
        id="menu"
        className="fixed inset-0 z-30 bg-white/80 backdrop-blur-3xl sm:hidden"
        onClick={() => setOpen(false)}
      >
        <ul className="flex h-full flex-col justify-center gap-2 px-8">
          {links.map((l, i) => (
            <motion.li key={l.href} initial={{ opacity: 0, y: 48 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.08 + i * 0.05 }}>
              <a href={l.href} className="wide block py-2 text-5xl">{l.label}</a>
            </motion.li>
          ))}
        </ul>
      </div>}
    </>
  );
}
