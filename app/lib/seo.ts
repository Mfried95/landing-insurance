import { SITE } from "./site";
import type { Faq } from "./content";

export function agencyLd() {
  const a = SITE.address;
  return {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: SITE.name,
    ...(SITE.legalName && { legalName: SITE.legalName }),
    url: SITE.url,
    description:
      "Insurance brokerage offering auto, home, tenant and business insurance quotes across Toronto and the GTA.",
    areaServed: { "@type": "AdministrativeArea", name: "Ontario" },
    ...(SITE.phone && { telephone: SITE.phone }),
    ...(SITE.email && { email: SITE.email }),
    ...(a.street && {
      address: {
        "@type": "PostalAddress",
        streetAddress: a.street,
        addressLocality: a.city,
        addressRegion: a.province,
        postalCode: a.postalCode,
        addressCountry: "CA",
      },
    }),
  };
}

export function faqLd(faq: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
