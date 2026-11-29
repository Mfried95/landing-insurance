import type { Metadata } from "next";
import PageShell from "../Components/PageShell";
import PageHero from "../Components/PageHero";
import JsonLd from "../Components/JsonLd";
import QuoteForm from "../Components/QuoteForm";
import { SITE } from "../lib/site";
import { agencyLd } from "../lib/seo";

export const metadata: Metadata = {
  title: "About",
  description: "Meet your RIBO-licensed Ontario insurance broker. Learn how we work and how we are paid.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <PageShell>
      <JsonLd data={agencyLd()} />
      <PageHero title={`About ${SITE.name}`} lead="A licensed broker who shops insurers for you." />
      <div className="mx-auto max-w-3xl px-6 py-14 text-lg leading-relaxed text-[#0c1512]/80">
        <h2 className="text-3xl font-bold text-[#0c1512]">Who you’ll work with</h2>
        <p className="mt-4">
          {SITE.name} is a brokerage serving clients across Toronto and the GTA. Our brokers are licensed by the Registered Insurance Brokers of Ontario (RIBO){SITE.riboLicence ? `, licence ${SITE.riboLicence}` : ""}.
        </p>
        <h2 className="mt-10 text-3xl font-bold text-[#0c1512]">How we work</h2>
        <p className="mt-4">We ask about your situation, compare options from the insurers we work with, and explain the differences in coverage and price before you decide.</p>
        <h2 className="mt-10 text-3xl font-bold text-[#0c1512]">How we are paid</h2>
        {/* TODO: replace with your exact compensation wording. */}
        <p className="mt-4">Brokers are generally paid a commission by the insurer. Ask us how we are compensated on any quote and we will tell you.</p>
      </div>
      <QuoteForm source="/about" />
    </PageShell>
  );
}
