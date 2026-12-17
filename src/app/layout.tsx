import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.shortName}` },
  description: siteConfig.description,
  applicationName: siteConfig.brand,
  authors: [{ name: siteConfig.name, url: `${siteConfig.url}/about` }],
  creator: siteConfig.name,
  category: "health",
  keywords: [
    "gastroenterologist in Hyderabad",
    "hepatologist in Hyderabad",
    "liver specialist HITEC City",
    "gastroenterologist Shamshabad",
    "ERCP Hyderabad",
    "EUS Hyderabad",
    "POEM achalasia Hyderabad",
    "fatty liver doctor Hyderabad",
    "Dr Karthikeya Raman Reddy",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  other: { "geo.region": "IN-TG", "geo.placename": "Hyderabad" },
  openGraph: {
    type: "website",
    siteName: siteConfig.brand,
    locale: "en_IN",
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    images: [{ url: siteConfig.doctor.photo, alt: `${siteConfig.name}, ${siteConfig.doctor.designation}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.doctor.photo],
  },
};

export const viewport: Viewport = {
  themeColor: "#152785",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
