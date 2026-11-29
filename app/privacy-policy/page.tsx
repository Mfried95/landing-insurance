import type { Metadata } from "next";
import PageShell from "../Components/PageShell";
import { SITE } from "../lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

// Starter text only. Have it reviewed for PIPEDA compliance before relying on it.
export default function Privacy() {
  const h = "mt-8 text-2xl font-bold text-[#0c1512]";
  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-6 py-14 leading-relaxed text-[#0c1512]/80">
        <h1 className="text-4xl font-bold text-[#0c1512]">Privacy policy</h1>
        <h2 className={h}>What we collect</h2>
        <p className="mt-3">When you request a quote we collect your name, email, phone number and the details you give us about the insurance you need.</p>
        <h2 className={h}>Why we collect it</h2>
        <p className="mt-3">To contact you, prepare quotes and arrange coverage. We ask for your consent when you submit the form.</p>
        <h2 className={h}>Who we share it with</h2>
        <p className="mt-3">Insurers we approach for quotes on your behalf, and service providers that help us run this site, such as our form provider (Formspree), scheduling tool (Calendly) and analytics (Google Analytics). We do not sell your information.</p>
        <h2 className={h}>Your choices</h2>
        <p className="mt-3">You can withdraw consent, or ask to see or correct your information, at any time by contacting us{SITE.email ? ` at ${SITE.email}` : ""}{SITE.phone ? ` or ${SITE.phone}` : ""}.</p>
        <h2 className={h}>Please don’t send sensitive details</h2>
        <p className="mt-3">Do not put your SIN, driver’s licence number or payment details in the form. We will ask for what we need through a secure channel.</p>
      </div>
    </PageShell>
  );
}
