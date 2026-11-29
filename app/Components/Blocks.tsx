import type { Block } from "../lib/content";

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="max-w-3xl">
      {blocks.map((b, i) =>
        "h" in b ? (
          <h2 key={i} className="mt-10 text-3xl font-bold text-[#0c1512] first:mt-0">{b.h}</h2>
        ) : "p" in b ? (
          <p key={i} className="mt-4 text-lg leading-relaxed text-[#0c1512]/80">{b.p}</p>
        ) : (
          <ul key={i} className="mt-4 list-disc space-y-2 pl-6 text-lg text-[#0c1512]/80">
            {b.ul.map((li) => <li key={li}>{li}</li>)}
          </ul>
        ),
      )}
    </div>
  );
}
