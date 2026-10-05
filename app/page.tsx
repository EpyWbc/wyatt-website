import { site } from "@/content/site";
import { Spotlight } from "@/components/Living";
import { Nav } from "@/components/Nav";
import { Hero, Projects, Work, About, Resume, Contact } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden />
      <Spotlight />
      <Nav name={site.name} />
      <main className="mx-auto max-w-6xl px-4 sm:px-8">
        <Hero />
        <Projects />
        <Work />
        <About />
        <Resume />
        <Contact />
      </main>
    </>
  );
}
