import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "About Us",
    description:
        "MS Crown Stitch is a custom embroidery studio led by a founder with 10+ years of hands-on embroidery and digitizing experience.",
    path: "/about",
});

export default function AboutLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}