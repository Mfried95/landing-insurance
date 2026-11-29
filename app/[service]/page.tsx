import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "../Components/PageShell";
import PageHero from "../Components/PageHero";
import Blocks from "../Components/Blocks";
import FaqList from "../Components/FaqList";
import JsonLd from "../Components/JsonLd";
import QuoteForm from "../Components/QuoteForm";
import { services } from "../lib/content";
import { agencyLd, faqLd } from "../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

type Props = { params: Promise<{ service: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params;
  const s = services.find((x) => x.slug === service);
  if (!s) return {};
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { title: s.title, description: s.description, url: `/${s.slug}`, type: "website", locale: "en_CA" },
  };
}

export default async function ServicePage({ params }: Props) {
  const { service } = await params;
  const s = services.find((x) => x.slug === service);
  if (!s) notFound();

  return (
    <PageShell>
      <JsonLd data={agencyLd()} />
      <JsonLd data={faqLd(s.faq)} />
      <PageHero title={s.h1} lead={s.lead} image={s.image} imageAlt={s.imageAlt} />
      <div className="mx-auto max-w-6xl px-6 py-14">
        <Blocks blocks={s.blocks} />
        <FaqList faq={s.faq} />
      </div>
      <QuoteForm source={`/${s.slug}`} defaultCoverage={s.coverage} />
    </PageShell>
  );
}
