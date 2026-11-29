import type { Faq } from "../lib/content";

export default function FaqList({ faq }: { faq: Faq[] }) {
  return (
    <section aria-labelledby="faq-heading" className="mt-14 max-w-3xl">
      <h2 id="faq-heading" className="text-3xl font-bold text-[#0c1512]">Common questions</h2>
      <div className="mt-4 divide-y divide-[#0c1512]/10 border-y border-[#0c1512]/10">
        {faq.map(({ q, a }) => (
          <details key={q} className="py-4">
            <summary className="cursor-pointer font-semibold text-[#0c1512]">{q}</summary>
            <p className="mt-2 leading-relaxed text-[#0c1512]/75">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
