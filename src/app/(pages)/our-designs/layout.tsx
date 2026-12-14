import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Designs",
  description:
    "Browse embroidered apparel, patches and machine-in-action shots from MS Crown Stitch, a custom embroidery design and manufacturing studio.",
  path: "/our-designs",
});

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}