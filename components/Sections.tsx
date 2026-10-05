import Image from "next/image";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { site, projects, work, experience, education, skills, type Entry } from "@/content/site";
import { Reveal, RoleCycler } from "./Living";

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <Reveal className="mb-10 flex items-baseline gap-4">
      <span className="font-mono text-sm text-cyan">{index}</span>
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <span className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
    </Reveal>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return <li className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted">{children}</li>;
}

export function Hero() {
  return (
    <section id="top" className="flex min-h-dvh flex-col justify-center pt-24">
      <Reveal>
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted">
          <span className="pulse size-2 rounded-full bg-cyan" />
          Open to opportunities
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
          <span className="text-gradient">{site.name}</span>
        </h1>
      </Reveal>
      <Reveal delay={0.16}>
        <p className="mt-6 font-display text-2xl text-muted sm:text-3xl">
          <RoleCycler roles={site.roles} />
        </p>
      </Reveal>
      <Reveal delay={0.24}>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{site.tagline}</p>
      </Reveal>
      <Reveal delay={0.32} className="mt-10 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="rounded-full bg-fg px-6 py-3 font-medium text-bg transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          View my work
        </a>
        <a
          href={site.resumePdf}
          download
          className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium transition-colors duration-200 hover:border-cyan hover:text-cyan"
        >
          <Download className="size-4" aria-hidden /> Resume
        </a>
      </Reveal>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-28">
      <SectionHeading index="01" title="Class Projects" />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.repo}>
            <Reveal delay={i * 0.05} className="h-full">
              <a href={p.repo} target="_blank" rel="noreferrer" className="glow-card group flex h-full flex-col p-6">
                {p.image && (
                  <Image src={p.image} alt="" width={640} height={360} className="mb-5 aspect-video rounded-lg object-cover" />
                )}
                <p className="font-mono text-xs text-cyan">{p.course}</p>
                <h3 className="mt-2 flex items-start justify-between gap-2 font-display text-xl font-semibold">
                  {p.title}
                  <ArrowUpRight className="size-5 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
                  {p.stack.map((s) => <Tag key={s}>{s}</Tag>)}
                </ul>
                <span className="sr-only">(opens Bitbucket repository in new tab)</span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="py-28">
      <SectionHeading index="02" title="Client Work" />
      <ul className="grid gap-5 md:grid-cols-2">
        {work.map((w, i) => (
          <li key={w.name}>
            <Reveal delay={i * 0.05}>
              <a href={w.url} target="_blank" rel="noreferrer" className="glow-card group block overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-gradient-to-br from-cyan/10 to-violet/10">
                  {w.image ? (
                    <Image src={w.image} alt={`${w.name} homepage`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center font-mono text-sm text-muted">screenshot coming soon</span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold">{w.name}</h3>
                    <p className="mt-1 text-sm text-muted">{w.client} · {w.role}</p>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
                </div>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="py-28">
      <SectionHeading index="03" title="About" />
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {site.about.map((p) => <p key={p}>{p}</p>)}
          <p className="flex items-center gap-2 font-mono text-sm"><MapPin className="size-4 text-cyan" aria-hidden />{site.location}</p>
        </Reveal>
        <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
          {site.photos.length ? (
            site.photos.map((ph, i) => (
              <Image key={ph.src} src={ph.src} alt={ph.alt} width={400} height={500} className={`glow-card aspect-[4/5] w-full object-cover ${i % 2 ? "mt-10" : ""}`} />
            ))
          ) : (
            [0, 1].map((i) => (
              <div key={i} className={`glow-card grid aspect-[4/5] place-items-center font-mono text-xs text-muted ${i ? "mt-10" : ""}`}>photo</div>
            ))
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Timeline({ label, entries }: { label: string; entries: Entry[] }) {
  return (
    <div>
      <h3 className="mb-6 font-mono text-sm uppercase tracking-widest text-muted">{label}</h3>
      <ol className="relative space-y-8 border-l border-line pl-6">
        {entries.map((e, i) => (
          <li key={e.title + e.org} className="relative">
            <Reveal delay={i * 0.05}>
              <span className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-cyan shadow-[0_0_12px_var(--cyan)]" />
              <p className="font-mono text-xs text-cyan">{e.period}</p>
              <p className="mt-1 font-display text-lg font-semibold">{e.title}</p>
              <p className="text-muted">{e.org}</p>
              {e.points.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-muted marker:text-violet">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Resume() {
  return (
    <section id="resume" className="py-28">
      <SectionHeading index="04" title="Resume" />
      <div className="grid gap-12 lg:grid-cols-2">
        <Timeline label="Experience" entries={experience} />
        <div className="space-y-12">
          <Timeline label="Education" entries={education} />
          <div>
            <h3 className="mb-6 font-mono text-sm uppercase tracking-widest text-muted">Skills</h3>
            <Reveal>
              <ul className="flex flex-wrap gap-2">{skills.map((s) => <Tag key={s}>{s}</Tag>)}</ul>
            </Reveal>
          </div>
        </div>
      </div>
      <Reveal className="mt-14">
        <a
          href={site.resumePdf}
          download
          className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 font-medium text-bg transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          <Download className="size-4" aria-hidden /> Download PDF
        </a>
      </Reveal>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-28 text-center">
      <Reveal>
        <p className="font-mono text-sm text-cyan">05 — Contact</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          Let&apos;s build something <span className="text-gradient">together</span>.
        </h2>
        <a
          href={`mailto:${site.email}`}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-fg px-7 py-3.5 font-medium text-bg transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          <Mail className="size-4" aria-hidden /> {site.email}
        </a>
        <ul className="mt-8 flex justify-center gap-6">
          {site.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 py-2 text-muted transition-colors duration-200 hover:text-fg">
                {l.label} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
      <p className="mt-28 font-mono text-xs text-muted">© {new Date().getFullYear()} {site.name}</p>
    </section>
  );
}
