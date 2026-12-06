import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { CONTACT, SITE_URL } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const title = "Website Design in Nigeria | Kaytech Web Solutions";
const description =
  "Kaytech Web Solutions is a Nigeria-focused website design studio creating modern, responsive website designs for small businesses and established companies.";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": SITE_URL + "/#organization",
  name: "Kaytech Web Solutions",
  url: SITE_URL,
  description,
  email: CONTACT.email,
  areaServed: [
    { "@type": "Country", name: "Nigeria" },
    { "@type": "City", name: "Abuja" },
  ],
  knowsAbout: [
    "Website design",
    "Business website design",
    "E-commerce website design",
    "Custom website design",
    "Website user experience design",
  ],
  sameAs: [CONTACT.twitterUrl],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_URL + "/#website",
  name: "Kaytech Web Solutions",
  url: SITE_URL,
  description,
  inLanguage: "en-NG",
  publisher: { "@id": SITE_URL + "/#organization" },
};

export const viewport = { width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Kaytech Web Solutions",
    type: "website",
    locale: "en_NG",
    images: [{ url: "/opengraph-image", alt: "Kaytech Web Solutions website design in Nigeria" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NG" className={inter.variable + " h-full antialiased"} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider>
          <Navbar />
          <div className="pt-24 sm:pt-28">{children}</div>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </body>
    </html>
  );
}
