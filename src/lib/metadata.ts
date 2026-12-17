import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
};

/** Consistent title, description, canonical and social tags for every page. */
export function pageMetadata({ title, description, path, image, imageAlt, type = "website" }: PageMeta): Metadata {
  const img = image ?? siteConfig.doctor.photo;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title: `${title} | ${siteConfig.shortName}`,
      description,
      url: path,
      siteName: siteConfig.brand,
      locale: "en_IN",
      images: [{ url: img, alt: imageAlt ?? siteConfig.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}
