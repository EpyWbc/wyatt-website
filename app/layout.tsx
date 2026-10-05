import type { Metadata, Viewport } from "next";
import { Archivo, Geist } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  // TODO(wyatt): set to your domain, e.g. new URL("https://wyattcampbell.dev")
  metadataBase: new URL("http://localhost:3000"),
  title: `${site.name} — ${site.role}`,
  description: site.tagline,
  openGraph: { title: site.name, description: site.tagline, type: "website" },
};

export const viewport: Viewport = { themeColor: "#e7e9ed" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${geist.variable} antialiased`}>
      <body className="overflow-x-clip font-sans">{children}</body>
    </html>
  );
}
