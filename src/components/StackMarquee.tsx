import { stack } from "@/lib/content";
import { TechIcon } from "./ui/TechIcon";

function Row({ items, reverse, dur }: { items: string[]; reverse?: boolean; dur: string }) {
  const doubled = [...items, ...items];
  return (
    <div className={`marquee overflow-hidden ${reverse ? "marquee--rev" : ""}`} style={{ ["--dur" as string]: dur }}>
      <ul className="marquee__track gap-3 py-1.5">
        {doubled.map((t, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex h-14 items-center gap-3 rounded-2xl border border-line bg-bg-2/80 px-5 text-[15px] text-ink"
          >
            <TechIcon name={t} size={22} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function StackMarquee() {
  const half = Math.ceil(stack.length / 2);
  return (
    <section aria-label="Tools I build with" className="relative py-12">
      <p className="label mb-6 text-center">The tools behind every site</p>
      <div className="space-y-3">
        <Row items={stack.slice(0, half)} dur="45s" />
        <Row items={stack.slice(half)} dur="38s" reverse />
      </div>
    </section>
  );
}
