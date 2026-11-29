import type { Metadata } from "next";
import PageShell from "./Components/PageShell";
import Hero from "./Components/Hero";
import CoverageCards from "./Components/CoverageCards";
import AreasSection from "./Components/AreasSection";
import PartnersCarousel from "./Components/PartnersCarousel";
import QuoteForm from "./Components/QuoteForm";
import JsonLd from "./Components/JsonLd";
import { agencyLd } from "./lib/seo";

const title = "Auto & Home Insurance Quotes in Toronto & Ontario | Rate Shop Ontario";
const description =
  "Compare auto, home, tenant and business insurance quotes from a RIBO-licensed Ontario broker. Fast, personalized coverage with no obligation.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Rate Shop Ontario", title, description, locale: "en_CA" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={agencyLd()} />
      <Hero />
      <CoverageCards />
      <AreasSection />
      <div className="py-12 md:py-16">
        <PartnersCarousel />
      </div>
      <QuoteForm />
    </PageShell>
  );
}
