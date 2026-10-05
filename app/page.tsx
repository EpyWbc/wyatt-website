import { site } from "@/content/site";
import { Hero, Projects, Work, About, Resume, Contact } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Hero />
      <main className="px-5 sm:px-10">
        <Projects />
        <Work />
        <About />
        <Resume />
        <Contact />
      </main>
      <footer className="border-t border-hair px-5 py-8 text-sm text-graphite sm:px-10">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </>
  );
}
