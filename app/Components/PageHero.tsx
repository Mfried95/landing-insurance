import Image from "next/image";
import Link from "next/link";
import BookNow from "./BookNow";

type Props = { title: string; lead: string; image?: string; imageAlt?: string };

export default function PageHero({ title, lead, image, imageAlt = "" }: Props) {
  return (
    <section className="bg-[#f8faf9] py-12 md:py-20">
      <div className={`mx-auto grid max-w-6xl items-center gap-10 px-6 ${image ? "md:grid-cols-2" : ""}`}>
        <div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#0c1512] md:text-5xl">{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#0c1512]/70">{lead}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="#quote" className="inline-flex items-center justify-center rounded-full bg-[#f7ce40] px-8 py-3.5 font-semibold text-black shadow-lg transition hover:bg-[#0c1512] hover:text-white">
              Get Your Free Quote <span aria-hidden="true" className="ml-2">→</span>
            </Link>
            <BookNow />
          </div>
        </div>
        {image && (
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.12)]">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
