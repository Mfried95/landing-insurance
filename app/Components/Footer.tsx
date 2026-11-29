import Link from "next/link";
import { SITE } from "../lib/site";
import { cities, services } from "../lib/content";

const linkClass =
  "inline-block rounded py-1 text-gray-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c1512]";

export default function Footer() {
  const { address, phone, email, riboLicence, hours } = SITE;
  const hasContact = Boolean(address.street || phone || email);

  return (
    <footer className="border-t bg-white py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-bold text-[#0c1512]">{SITE.legalName || SITE.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            Insurance brokers helping clients across Toronto and Ontario compare auto, home, tenant and business insurance.
          </p>
          {riboLicence && (
            <p className="mt-3 text-sm text-gray-600">
              Licensed by the Registered Insurance Brokers of Ontario (RIBO). Licence no. {riboLicence}.
            </p>
          )}
        </div>

        <nav aria-label="Insurance types">
          <p className="text-sm font-semibold text-[#0c1512]">Insurance</p>
          <ul className="mt-3 space-y-1 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/${s.slug}`} className={linkClass}>{s.coverage}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Areas we serve">
          <p className="text-sm font-semibold text-[#0c1512]">Areas</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 space-y-0 text-sm">
            {cities.map((c) => (
              <li key={c.slug}><Link href={`/insurance-broker/${c.slug}`} className={linkClass}>{c.name}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold text-[#0c1512]">Company</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li><Link href="/about" className={linkClass}>About</Link></li>
            <li><Link href="/contact" className={linkClass}>Contact</Link></li>
            <li><Link href="/privacy-policy" className={linkClass}>Privacy policy</Link></li>
          </ul>
          {hasContact && (
            <address className="mt-4 space-y-2 text-sm not-italic text-gray-700">
              {address.street && (
                <p>{address.street}<br />{[address.city, address.province].filter(Boolean).join(", ")} {address.postalCode}</p>
              )}
              {phone && <p><a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={linkClass}>{phone}</a></p>}
              {email && <p><a href={`mailto:${email}`} className={linkClass}>{email}</a></p>}
              {hours && <p>{hours}</p>}
            </address>
          )}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t px-6 pt-6 text-center">
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p className="mt-2 text-xs text-gray-500">Coverage, eligibility and pricing depend on the insurer and your situation. Quotes are not a contract of insurance.</p>
      </div>
    </footer>
  );
}
