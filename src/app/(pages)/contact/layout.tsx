import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Get a Quote",
    description:
        "Send your design, quantity and deadline for a custom embroidery quote. We reply within 24 hours.",
    path: "/contact",
});

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}