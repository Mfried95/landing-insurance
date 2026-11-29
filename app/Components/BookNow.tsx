import { SITE } from "../lib/site";

export default function BookNow() {
  return (
    <a
      href={SITE.calendly}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
    >
      Schedule a Quote Call
    </a>
  );
}
