import type { Metadata } from "next";

export const SITE_URL = "https://mscrownstitch.com";
export const SITE_NAME = "MS Crown Stitch";

type PageSeo = {
  title: string; // short title; the root template adds " | MS Crown Stitch"
  description: string; // keep under ~160 characters
  path: string; // e.g. "/services"
};

export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    // openGraph / twitter replace the parent's object completely,
    // so the shared fields are repeated here on purpose.
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
