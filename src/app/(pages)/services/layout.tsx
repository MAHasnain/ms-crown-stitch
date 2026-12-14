import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Embroidery Services",
    description:
        "Design & digitizing, bulk embroidery and samples for businesses in Pakistan and worldwide. Flat, chenille, 3D puff, cap and keychain embroidery.",
    path: "/services",
});

export default function ServicesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
