import type { Metadata } from "next";
import PageShell from "../Components/PageShell";
import PageHero from "../Components/PageHero";
import JsonLd from "../Components/JsonLd";
import QuoteForm from "../Components/QuoteForm";
import { SITE } from "../lib/site";
import { agencyLd } from "../lib/seo";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact a RIBO-licensed Ontario insurance broker for auto, home, tenant or business insurance quotes.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const a = SITE.address;
  const tel = SITE.phone.replace(/[^\d+]/g, "");
  return (
    <PageShell>
      <JsonLd data={agencyLd()} />
      <PageHero title="Contact us" lead="Call, email or send the form and we will get back to you." />
      <div className="mx-auto max-w-3xl px-6 py-14 text-lg text-[#0c1512]/80">
        <h2 className="text-3xl font-bold text-[#0c1512]">Get in touch</h2>
        <ul className="mt-4 space-y-2">
          {SITE.phone && <li>Phone: <a className="underline" href={`tel:${tel}`}>{SITE.phone}</a></li>}
          {SITE.email && <li>Email: <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
          {a.street && <li>Office: {a.street}, {a.city}, {a.province} {a.postalCode}</li>}
          {SITE.hours && <li>Hours: {SITE.hours}</li>}
          <li>Service area: Toronto, Peel, York, Halton and Durham</li>
        </ul>
      </div>
      <QuoteForm source="/contact" />
    </PageShell>
  );
}
