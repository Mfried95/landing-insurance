import Link from "next/link";
import { SITE } from "../lib/site";

// Sticky call / quote bar, phones only.
export default function MobileBar() {
  const tel = SITE.phone.replace(/[^\d+]/g, "");
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid gap-3 border-t border-[#0c1512]/10 bg-white px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 md:hidden"
      style={{ gridTemplateColumns: tel ? "1fr 1.4fr" : "1fr" }}>
      {tel && (
        <a href={`tel:${tel}`} className="rounded-full border-2 border-[#0c1512] py-3 text-center font-bold text-[#0c1512]">
          Call us
        </a>
      )}
      <Link href="/#quote" className="rounded-full bg-[#f7ce40] py-3 text-center font-bold text-[#0c1512]">
        Get a free quote
      </Link>
    </div>
  );
}
