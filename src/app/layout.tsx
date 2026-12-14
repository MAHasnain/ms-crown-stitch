import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "@/lib/seo";
import OrganizationJsonLd from "@/components/seo/OrganizationJsonLd";
import { Playfair_Display, Cinzel, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
});


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MS Crown Stitch | Custom Embroidery Design & Manufacturing",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    " Custom embroidery design, digitizing and manufacturing for businesses in Pakistan and worldwide. Trial orders to bulk production, samples first.",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/",
    title: "MS Crown Stitch | Custom Embroidery Design & Manufacturing",
    description:
      "Custom embroidery design, digitizing and manufacturing for businesses in Pakistan and worldwide. Trial orders to bulk production, samples first.",
  },
  twitter: { card: "summary_large_image" },
  verification: {
    google: "google9484ffe86eb7dbc9.html",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cinzel.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <OrganizationJsonLd />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}