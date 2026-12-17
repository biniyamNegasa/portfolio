import { PortfolioLayout } from "@/components/PortfolioLayout";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  socialLinks,
} from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: "Software Engineer",
  description: SITE_DESCRIPTION,
  sameAs: socialLinks
    .map((link) => link.href)
    .filter((href) => href.startsWith("https://")),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <PortfolioLayout />
    </>
  );
}
