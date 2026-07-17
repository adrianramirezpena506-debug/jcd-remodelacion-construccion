import type { Metadata, Viewport } from "next";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import StructuredData from "@/components/StructuredData";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "JCD Remodelación y Construcción | Remodelaciones en Heredia",
  description: "Remodelaciones, construcción, techos, carpintería, pisos, electricidad, fontanería, gypsum, obra gris, estructuras metálicas y soldadura en Heredia.",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.png", apple: "/icon.png" },
  openGraph: {
    type: "website",
    locale: "es_CR",
    url: "/",
    siteName: "JCD Remodelación y Construcción",
    title: "JCD Remodelación y Construcción | Remodelaciones en Heredia",
    description: "Soluciones completas para reparar, remodelar, construir y mejorar propiedades residenciales y comerciales.",
    images: [{ url: "/images/jcd-og.webp", width: 1200, height: 630, alt: "JCD Remodelación y Construcción" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "JCD Remodelación y Construcción",
    description: "Remodelación, construcción, techos, acabados y estructuras metálicas en Heredia.",
    images: ["/images/jcd-og.webp"],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#050505", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <StructuredData />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
