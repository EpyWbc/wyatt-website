import Image from "next/image";
import { ArrowUpRight, DownloadSimple } from "@phosphor-icons/react/ssr";
import { site, projects, work, experience, education, skills, type Entry } from "@/content/site";
import { HeroScene, PillLink, Reveal } from "./ui";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-white px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ink/60 ring-1 ring-ink/5">
      {children}
    </span>
  );
}

// Double-bezel: a tinted tray holding a white plate with concentric radii.
function Bezel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[2rem] bg-ink/[0.035] p-1.5 ring-1 ring-ink/5 ${className}`}>
      <div className="h-full overflow-hidden rounded-[calc(2rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_24px_60px_-28px_rgba(14,16,20,0.16)]">
        {children}
      </div>
    </div>
  );
}

function Heading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="wide mt-5 text-4xl sm:text-6xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-ink/60">{intro}</p>}
    </Reveal>
  );
}

export function Hero() {
  // The laptop screen types these out; they come straight from content/site.ts.
  const terminal = [
    "$ whoami",
    `${site.name}, ${site.role.toLowerCase()}`,
    "",
    "$ ls projects/",
    ...projects.map((p) => `  ${p.title}`),
    "",
    "$ ls clients/",
    ...work.map((w) => `  ${w.name}`),
    "",
    "$ cat contact.txt",
    `  ${site.email}`,
    "$ ",
  ];
  return (
    <header className="relative grid min-h-[100dvh] items-center overflow-hidden pt-24 md:grid-cols-[1fr_1.3fr] md:pt-0">
      <div className="order-2 px-4 pb-16 sm:px-10 md:order-1 md:pb-0 md:pl-14">
        <Eyebrow>{site.role}</Eyebrow>
        <h1 className="wide mt-6 text-[clamp(3rem,7vw,7rem)]">
          {site.name.split(" ").map((w) => <span key={w} className="block">{w}</span>)}
        </h1>
        <p className="mt-6 max-w-sm text-lg leading-snug text-ink/70">{site.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PillLink href="#projects" dark>See projects</PillLink>
          <PillLink href={site.resumePdf} download>Resume</PillLink>
        </div>
      </div>
      <div className="order-1 h-[50dvh] md:order-2 md:h-[100dvh]" aria-hidden>
        <HeroScene lines={terminal} />
      </div>
    </header>
  );
}

const bento = ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5"];

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-40">
      <Heading eyebrow="Coursework" title="Projects" intro="Class projects I built and still stand behind. Each opens its Bitbucket repository." />
      <ul className="grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-12">
        {projects.map((p, i) => (
          <li key={p.repo} className={`col-span-1 ${bento[i % 3]}`}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <a href={p.repo} target="_blank" rel="noreferrer" className="group block h-full">
                <Bezel className="h-full transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1">
                  <div className="flex h-full flex-col p-8">
                    {p.image && (
                      <Image src={p.image} alt="" width={800} height={450} className="mb-6 aspect-video w-full rounded-2xl object-cover" />
                    )}
                    <p className="text-sm text-ink/50">{p.course}</p>
                    <h3 className={`wide mt-3 ${i % 3 === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{p.title}</h3>
                    <p className="mt-4 max-w-md flex-1 leading-relaxed text-ink/60">{p.description}</p>
                    <div className="mt-8 flex items-end justify-between gap-4">
                      <ul className="flex flex-wrap gap-2">
                        {p.stack.map((s) => <li key={s} className="rounded-full bg-ink/[0.04] px-3 py-1 text-sm text-ink/70">{s}</li>)}
                      </ul>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink/5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-1">
                        <ArrowUpRight size={18} weight="light" />
                      </span>
                    </div>
                    <span className="sr-only">Open repository in a new tab</span>
                  </div>
                </Bezel>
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
    <section id="work" className="grid gap-14 py-24 md:grid-cols-2 md:py-40">
      <div className="md:sticky md:top-32 md:self-start">
        <Heading eyebrow="Client work" title="Websites for real businesses" intro="Sites I designed and built for clients, live in production." />
      </div>
      <ul className="space-y-10">
        {work.map((w, i) => (
          <li key={w.name} className={i % 2 ? "md:ml-16" : "md:mr-16"}>
            <Reveal>
              <a href={w.url} target="_blank" rel="noreferrer" className="group block">
                <Bezel>
                  <div className="relative aspect-[16/10] bg-ink/[0.04]">
                    {w.image ? (
                      <Image src={w.image} alt={`${w.name} homepage`} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03]" />
                    ) : (
                      <span className="absolute inset-0 grid place-items-center text-sm text-ink/40">Screenshot to come</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-4 p-6">
                    <div>
                      <h3 className="text-xl font-semibold">{w.name}</h3>
                      <p className="mt-1 text-ink/55">{w.role} for {w.client}</p>
                    </div>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink/5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-1">
                      <ArrowUpRight size={18} weight="light" />
                    </span>
                  </div>
                </Bezel>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function About() {
  const tilt = ["md:-rotate-2", "md:rotate-3 md:-ml-10 md:mt-16"];
  return (
    <section id="about" className="grid items-center gap-14 py-24 md:grid-cols-[1.1fr_1fr] md:py-40">
      <div>
        <Heading eyebrow="About" title="Hi, I'm Wyatt" />
        <Reveal className="max-w-xl space-y-5 text-lg leading-relaxed text-ink/70">
          {site.about.map((p) => <p key={p}>{p}</p>)}
          <p className="text-ink/50">Based in {site.location}.</p>
        </Reveal>
      </div>
      <Reveal delay={0.1} className="flex flex-col gap-6 md:flex-row">
        {(site.photos.length ? site.photos : [null, null]).slice(0, 2).map((ph, i) => (
          <Bezel key={ph?.src ?? i} className={`w-full md:w-1/2 ${tilt[i]}`}>
            {ph ? (
              <Image src={ph.src} alt={ph.alt} width={500} height={625} className="aspect-[4/5] w-full object-cover" />
            ) : (
              <div className="grid aspect-[4/5] place-items-center text-sm text-ink/40">Photo</div>
            )}
          </Bezel>
        ))}
      </Reveal>
    </section>
  );
}

function Timeline({ label, entries }: { label: string; entries: Entry[] }) {
  return (
    <Bezel>
      <div className="p-8">
        <h3 className="text-sm text-ink/50">{label}</h3>
        <ol className="mt-4 divide-y divide-ink/5">
          {entries.map((e) => (
            <li key={e.title + e.org} className="grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[9rem_1fr]">
              <p className="text-sm tabular-nums text-ink/50 sm:pt-1">{e.period}</p>
              <div>
                <h4 className="text-xl font-semibold">{e.title}</h4>
                <p className="text-ink/55">{e.org}</p>
                {e.points.length > 0 && (
                  <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 text-ink/70 marker:text-ink/30">
                    {e.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Bezel>
  );
}

export function Resume() {
  return (
    <section id="resume" className="py-24 md:py-40">
      <Heading eyebrow="Resume" title="Experience and education" />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal><Timeline label="Experience" entries={experience} /></Reveal>
        <div className="space-y-6">
          <Reveal delay={0.08}><Timeline label="Education" entries={education} /></Reveal>
          <Reveal delay={0.16}>
            <Bezel>
              <div className="p-8">
                <h3 className="text-sm text-ink/50">Tools I work with</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {skills.map((s) => <li key={s} className="rounded-full bg-ink/[0.04] px-3 py-1.5 text-sm">{s}</li>)}
                </ul>
              </div>
            </Bezel>
          </Reveal>
        </div>
      </div>
      <Reveal className="mt-10">
        <a href={site.resumePdf} download className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 font-medium text-white transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]">
          Download resume (PDF)
          <span className="grid size-9 place-items-center rounded-full bg-white/10 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-y-0.5">
            <DownloadSimple size={16} weight="light" />
          </span>
        </a>
      </Reveal>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-40">
      <Reveal>
        <Bezel>
          <div className="px-8 py-16 sm:px-14 sm:py-24">
            <Eyebrow>Contact</Eyebrow>
            <h2 className="wide mt-6 max-w-3xl text-4xl sm:text-6xl">Hiring, or need a website built?</h2>
            <p className="mt-5 max-w-lg text-lg text-ink/60">Email is the fastest way to reach me.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <PillLink href={`mailto:${site.email}`} dark>{site.email}</PillLink>
              {site.links.map((l) => <PillLink key={l.href} href={l.href} external>{l.label}</PillLink>)}
            </div>
          </div>
        </Bezel>
      </Reveal>
    </section>
  );
}
