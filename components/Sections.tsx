import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@phosphor-icons/react/ssr";
import { site, projects, work, experience, education, skills, type Entry } from "@/content/site";
import { HeroFrame, Reveal } from "./ui";

const resume = site.links.concat({ label: "Resume", href: site.resumePdf });

function Dots() {
  return (
    <span className="flex gap-1.5" aria-hidden>
      <i className="size-2.5 rounded-full bg-[#ff5f57]" />
      <i className="size-2.5 rounded-full bg-[#febc2e]" />
      <i className="size-2.5 rounded-full bg-[#28c840]" />
    </span>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-ink/40">{children}</h2>;
}

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 grid grid-cols-[1fr_auto_1fr] items-center bg-gradient-to-b from-bg via-bg/80 to-transparent px-5 py-4 sm:px-12 sm:py-6">
      <a href="#top" className="leading-tight">
        <span className="block font-medium">{site.name}</span>
        <span className="block text-xs text-ink/50">{site.role}</span>
      </a>
      <nav aria-label="Primary" className="flex rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10 backdrop-blur-xl">
        <a href="#work" className="rounded-full px-4 py-2 text-sm transition-colors hover:bg-white/10">Work</a>
        <a href="#info" className="rounded-full px-4 py-2 text-sm transition-colors hover:bg-white/10">Info</a>
      </nav>
      <ul className="hidden justify-end gap-8 text-sm sm:flex">
        {resume.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition-opacity hover:opacity-60">
              {l.label} <ArrowUpRight size={14} />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="px-4 pt-24 sm:px-10 sm:pt-28">
      <HeroFrame>
        <div className="frame mx-auto max-w-5xl">
          <div className="frame-inner">
            <div className="flex items-center justify-between bg-gradient-to-b from-white/25 to-white/10 px-4 py-3">
              <Dots />
              <span className="text-lg leading-none text-white/40" aria-hidden>+</span>
            </div>
            <div className="flex min-h-[75dvh] flex-col justify-center px-6 py-20 sm:px-16">
              <h1 className="glow text-[clamp(2.75rem,7.5vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.04em]">
                {site.headline.map((l, i) => (
                  <span key={l} className="block">
                    {l}
                    {i === site.headline.length - 1 && <> <span className="accent">{site.headlineAccent}</span></>}
                  </span>
                ))}
              </h1>
              <p className="mt-14 self-end text-lg leading-snug sm:max-w-xl sm:text-xl">
                {site.intro[0]}
                {site.intro.slice(1).map((l) => <span key={l} className="mt-1 block text-ink/50">{l}</span>)}
              </p>
              <a href="#work" aria-label="Scroll to work" className="mx-auto mt-16 text-ink/60 transition-colors hover:text-ink">
                <ArrowDown size={40} weight="thin" />
              </a>
            </div>
          </div>
        </div>
      </HeroFrame>
    </section>
  );
}

// One wide card per piece of work, same shape for class repos and client sites.
function Card({ href, title, meta, text, tags, image }: {
  href: string; title: string; meta: string; text: string; tags?: string[]; image?: string;
}) {
  return (
    <Reveal>
      <a href={href} target="_blank" rel="noreferrer" className="group frame block">
        <div className="frame-inner p-6 sm:p-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h3 className="text-2xl font-medium tracking-tight">{title}</h3>
              <p className="mt-2 text-ink/50"><span className="text-ink">{meta}</span> — {text}</p>
            </div>
            <ArrowRight size={26} className="mt-1 shrink-0 transition-transform duration-500 group-hover:translate-x-1.5" />
          </div>
          {tags && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {tags.map((t) => <li key={t} className="rounded-full bg-white/[0.06] px-3 py-1 text-sm text-ink/70">{t}</li>)}
            </ul>
          )}
          {image && (
            <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-t-xl ring-1 ring-white/10">
              <div className="bg-white/10 px-3 py-2"><Dots /></div>
              <Image src={image} alt="" width={1200} height={700} className="w-full transition-transform duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.02]" />
            </div>
          )}
          <span className="sr-only">(opens in a new tab)</span>
        </div>
      </a>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-5xl scroll-mt-28 space-y-24 px-4 py-24 sm:px-10">
      {projects.length > 0 && (
        <div>
          <Label>Coursework</Label>
          <div className="space-y-6">
            {projects.map((p) => (
              <Card key={p.repo} href={p.repo} title={p.title} meta={p.course} text={p.description} tags={p.stack} image={p.image} />
            ))}
          </div>
        </div>
      )}
      {work.length > 0 && (
        <div>
          <Label>Client sites</Label>
          <div className="space-y-6">
            {work.map((w) => (
              <Card key={w.url + w.name} href={w.url} title={w.name} meta={w.client} text={w.role} tags={w.tags} image={w.image} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="divide-y divide-white/10 border-y border-white/10">
      {entries.map((e) => (
        <li key={e.title + e.org} className="grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[10rem_1fr]">
          <p className="text-sm tabular-nums text-ink/40 sm:pt-1">{e.period}</p>
          <div>
            <h3 className="text-lg font-medium">{e.title}</h3>
            <p className="text-ink/50">{e.org}</p>
            {e.points.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-ink/70 marker:text-ink/30">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Info() {
  return (
    <section id="info" className="mx-auto max-w-5xl scroll-mt-28 space-y-20 px-4 py-24 sm:px-10">
      <Reveal className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <Label>About</Label>
          <Image src={site.portrait.src} alt={site.portrait.alt} width={800} height={1000} className="aspect-[4/5] w-full max-w-72 rounded-2xl object-cover ring-1 ring-white/10" />
        </div>
        <div className="space-y-5 text-xl leading-relaxed text-ink/80">
          {site.about.map((p) => <p key={p}>{p}</p>)}
        </div>
      </Reveal>
      {site.photos.length > 0 && (
        <Reveal className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {site.photos.map((ph) => (
            <Image key={ph.src} src={ph.src} alt={ph.alt} width={600} height={750} className="aspect-[4/5] w-full rounded-2xl object-cover" />
          ))}
        </Reveal>
      )}
      <Reveal><Label>Experience</Label><Timeline entries={experience} /></Reveal>
      <Reveal><Label>Education</Label><Timeline entries={education} /></Reveal>
      <Reveal>
        <Label>Tools</Label>
        <ul className="flex flex-wrap gap-2">
          {skills.map((s) => <li key={s} className="rounded-full bg-white/[0.06] px-3 py-1.5 text-sm ring-1 ring-white/10">{s}</li>)}
        </ul>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const cols = [
    { label: "Main", links: [{ label: "Work", href: "#work" }, { label: "Info", href: "#info" }] },
    { label: "Contact", links: [{ label: site.email, href: `mailto:${site.email}` }, ...resume] },
  ];
  return (
    <footer className="mx-auto mt-16 max-w-5xl border-t border-white/10 px-4 pb-12 pt-14 sm:px-10">
      <div className="flex flex-wrap gap-16">
        {cols.map((c) => (
          <div key={c.label}>
            <Label>{c.label}</Label>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.label}><a href={l.href} className="transition-opacity hover:opacity-60">{l.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-16 text-sm text-ink/40">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
