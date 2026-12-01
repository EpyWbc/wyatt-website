import { Header, Hero, Work, Info, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Info />
      </main>
      <Footer />
    </>
  );
}
