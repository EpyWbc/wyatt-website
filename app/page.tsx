import { site } from "@/content/site";
import { Hero, Projects, Work, About, Resume, Contact } from "@/components/Sections";
import { Nav } from "@/components/ui";

export default function Home() {
  return (
    <>
      <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Nav />
      <Hero />
      <main className="mx-auto max-w-7xl px-4 sm:px-10">
        <Projects />
        <Work />
        <About />
        <Resume />
        <Contact />
      </main>
      <footer className="mx-auto max-w-7xl px-4 pb-10 text-sm text-ink/50 sm:px-10">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </>
  );
}
