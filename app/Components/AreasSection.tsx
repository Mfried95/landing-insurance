import Link from "next/link";
import { cities } from "../lib/content";

export default function AreasSection() {
  return (
    <section id="areas" aria-labelledby="areas-heading" className="scroll-mt-20 bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="areas-heading" className="text-3xl font-bold text-[#0c1512]">Insurance broker across Toronto and the GTA</h2>
        <p className="mt-3 max-w-2xl text-[#0c1512]/70">Find local information on auto, home and business insurance for your area.</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link href={`/insurance-broker/${c.slug}`} className="inline-block rounded-full bg-[#0c1512]/5 px-5 py-2.5 text-sm font-medium text-[#0c1512] transition hover:bg-[#f7ce40]">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
