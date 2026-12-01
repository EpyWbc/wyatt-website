import type { Metadata, Viewport } from "next";
import { Inter_Tight, Gloock } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"] });
const serif = Gloock({ variable: "--font-serif-display", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  // TODO(wyatt): set to your domain, e.g. new URL("https://wyattcampbell.dev")
  metadataBase: new URL("http://localhost:3000"),
  title: `${site.name} — ${site.role}`,
  description: site.tagline,
  openGraph: { title: site.name, description: site.tagline, type: "website" },
};

export const viewport: Viewport = { themeColor: "#0a0e1a", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable} antialiased`}>
      <body className="overflow-x-clip font-sans">{children}</body>
    </html>
  );
}
