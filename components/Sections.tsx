import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site, projects, work, experience, education, skills, type Entry } from "@/content/site";
import { Terrain } from "./Terrain";

const nav = [
  { id: "projects", label: "Projects" },
  { id: "work", label: "Client work" },
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="grid scroll-mt-8 gap-8 border-t border-hair py-20 md:grid-cols-[13rem_1fr] md:gap-12 md:py-28">
      <h2 className="text-lg font-semibold md:sticky md:top-8 md:self-start">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function Hero() {
  return (
    <header className="relative h-dvh min-h-[560px] overflow-hidden">
      <Terrain className="absolute inset-0 size-full" />
      <nav aria-label="Primary" className="relative flex justify-end px-5 pt-5 sm:px-10 sm:pt-8">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="underline-offset-4 hover:underline">{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="absolute inset-x-0 bottom-0 px-5 pb-10 sm:px-10 sm:pb-14">
        <h1 id="top" className="wide text-[clamp(3.25rem,12vw,11rem)]">
          {site.name.split(" ").map((w) => <span key={w} className="block">{w}</span>)}
        </h1>
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-lg text-lg leading-snug text-balance">{site.tagline}</p>
          <div className="flex gap-3">
            <a href="#projects" className="rounded-[3px] bg-ink px-5 py-3 font-medium text-paper hover:bg-survey">See projects</a>
            <a href={site.resumePdf} download className="rounded-[3px] border border-ink px-5 py-3 font-medium hover:border-survey hover:text-survey">Download resume</a>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <p className="mb-10 max-w-prose text-graphite">Coursework I built and still stand behind. Each one links to its Bitbucket repository.</p>
      <ul>
        {projects.map((p) => (
          <li key={p.repo} className="border-t border-hair last:border-b">
            <a href={p.repo} target="_blank" rel="noreferrer" className="group grid gap-x-8 gap-y-2 py-7 lg:grid-cols-[1fr_15rem_1.5rem]">
              <div>
                <h3 className="wide text-2xl transition-colors group-hover:text-survey sm:text-3xl">{p.title}</h3>
                <p className="mt-3 max-w-prose text-graphite">{p.description}</p>
              </div>
              <div className="text-sm lg:pt-1">
                <p>{p.course}</p>
                <p className="mt-1 text-graphite">{p.stack.join(", ")}</p>
              </div>
              <ArrowUpRight className="hidden size-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-survey lg:block" aria-hidden />
              <span className="sr-only">Open repository in a new tab</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Work() {
  return (
    <Section id="work" title="Client work">
      <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {work.map((w, i) => (
          <li key={w.name} className={i % 2 ? "md:mt-24" : ""}>
            <a href={w.url} target="_blank" rel="noreferrer" className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-ink/[0.06] ring-1 ring-hair">
                {w.image ? (
                  <Image src={w.image} alt={`${w.name} homepage`} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-top" />
                ) : (
                  <span className="absolute inset-0 grid place-items-center text-sm text-graphite">Screenshot to come</span>
                )}
              </div>
              <h3 className="mt-4 text-xl font-semibold group-hover:text-survey">{w.name}</h3>
              <p className="mt-1 text-graphite">{w.role} for {w.client}</p>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
        <div className="max-w-prose space-y-5 text-lg leading-relaxed">
          {site.about.map((p) => <p key={p}>{p}</p>)}
          <p className="text-graphite">Based in {site.location}.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {site.photos.length
            ? site.photos.map((ph, i) => (
                <Image key={ph.src} src={ph.src} alt={ph.alt} width={400} height={500} className={`aspect-[4/5] w-full rounded-[3px] object-cover ${i % 2 ? "mt-12" : ""}`} />
              ))
            : [0, 1].map((i) => (
                <div key={i} className={`grid aspect-[4/5] place-items-center rounded-[3px] bg-ink/[0.06] text-sm text-graphite ring-1 ring-hair ${i ? "mt-12" : ""}`}>Photo</div>
              ))}
        </div>
      </div>
    </Section>
  );
}

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol>
      {entries.map((e) => (
        <li key={e.title + e.org} className="grid gap-x-8 gap-y-1 border-t border-hair py-6 sm:grid-cols-[9rem_1fr]">
          <p className="text-sm tabular-nums text-graphite sm:pt-1">{e.period}</p>
          <div>
            <h4 className="text-xl font-semibold">{e.title}</h4>
            <p className="text-graphite">{e.org}</p>
            {e.points.length > 0 && (
              <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 marker:text-survey">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Resume() {
  return (
    <Section id="resume" title="Resume">
      <h3 className="mb-2 font-semibold">Experience</h3>
      <Timeline entries={experience} />
      <h3 className="mb-2 mt-12 font-semibold">Education</h3>
      <Timeline entries={education} />
      <p className="mt-12 max-w-prose leading-relaxed">
        <span className="font-semibold">Tools I work with: </span>
        <span className="text-graphite">{skills.join(", ")}.</span>
      </p>
      <a href={site.resumePdf} download className="mt-10 inline-block rounded-[3px] bg-ink px-5 py-3 font-medium text-paper hover:bg-survey">
        Download resume (PDF)
      </a>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-prose text-lg">Hiring, or need a website built? Email is the fastest way to reach me.</p>
      <a href={`mailto:${site.email}`} className="wide mt-6 inline-block break-all text-[clamp(1.75rem,6vw,4.5rem)] underline decoration-hair decoration-2 underline-offset-8 hover:text-survey hover:decoration-survey">
        {site.email}
      </a>
      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
        {site.links.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 py-2 hover:text-survey">
              {l.label} <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
