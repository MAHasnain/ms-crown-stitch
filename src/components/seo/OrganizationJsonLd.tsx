import { SITE_NAME, SITE_URL } from "@/lib/seo";

export default function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/ms-cs-gold-logo.png`,
    description:
      "Custom embroidery design, digitizing and manufacturing for businesses.",
    // Must match the contact details shown on the site. Update both together.
    telephone: ["+923421738429", "+923432044470"],
    email: ["shaheer@mscrownstitch.com", "farhan@mscrownstitch.com"],
    sameAs: [
      "https://www.instagram.com/mscrownstitch/",
      "https://www.facebook.com/profile.php?id=61593667155781",
      "https://www.tiktok.com/@ms.crown.stitch",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
