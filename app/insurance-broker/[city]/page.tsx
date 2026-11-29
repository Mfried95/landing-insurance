import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import fs from "node:fs";
import path from "node:path";
import PageShell from "../../Components/PageShell";
import PageHero from "../../Components/PageHero";
import FaqList from "../../Components/FaqList";
import JsonLd from "../../Components/JsonLd";
import QuoteForm from "../../Components/QuoteForm";
import { cities, services } from "../../lib/content";
import { agencyLd, faqLd } from "../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const c = cities.find((x) => x.slug === city);
  if (!c) return {};
  const title = `Insurance Broker in ${c.name} | Auto & Home`;
  const description = `Looking for car or home insurance in ${c.name}? A RIBO-licensed broker compares insurers for ${c.name} drivers, homeowners and renters. Free quote.`;
  const url = `/insurance-broker/${c.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website", locale: "en_CA" } };
}

// Uses /public/assets/cities/<slug>.jpg if you add one, else /public/assets/gta.jpg, else no photo.
function pickImage(slug: string): string | undefined {
  const exists = (p: string) => fs.existsSync(path.join(process.cwd(), "public", p));
  const own = `/assets/cities/${slug}.jpg`;
  if (exists(own)) return own;
  return exists("/assets/gta.jpg") ? "/assets/gta.jpg" : undefined;
}

export default async function CityPage({ params }: Props) {
  const { city } = await params;
  const c = cities.find((x) => x.slug === city);
  if (!c) notFound();
  const faq = [
    { q: c.q, a: c.a },
    { q: `Do you serve all of ${c.name}?`, a: `Yes, we work with clients throughout ${c.name} and the surrounding area.` },
  ];

  return (
    <PageShell>
      <JsonLd data={agencyLd()} />
      <JsonLd data={faqLd(faq)} />
      <PageHero
        title={`Insurance broker in ${c.name}`}
        lead={`Auto, home, tenant and business insurance for ${c.name}, compared by a licensed broker.`}
        image={pickImage(c.slug)}
        imageAlt={`Neighbourhoods in ${c.name}`}
      />
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-[#0c1512]">Car and home insurance in {c.name}</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#0c1512]/80">We serve {c.name} clients including {c.hoods}.</p>
          <p className="mt-4 text-lg leading-relaxed text-[#0c1512]/80">{c.note}</p>

          <h2 className="mt-10 text-3xl font-bold text-[#0c1512]">What we can arrange in {c.name}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-[#0c1512]/80">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/${s.slug}`} className="underline underline-offset-4">{s.coverage}</Link></li>
            ))}
          </ul>

          <h2 className="mt-10 text-3xl font-bold text-[#0c1512]">Other areas we serve</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {cities.filter((x) => x.slug !== c.slug).map((x) => (
              <li key={x.slug}>
                <Link href={`/insurance-broker/${x.slug}`} className="inline-block rounded-full bg-[#0c1512]/5 px-4 py-2 text-sm font-medium text-[#0c1512] hover:bg-[#f7ce40]">{x.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <FaqList faq={faq} />
      </div>
      <QuoteForm source={`/insurance-broker/${c.slug}`} defaultCoverage="Auto Insurance" />
    </PageShell>
  );
}
