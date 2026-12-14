import type { CSSProperties } from "react";

const text =
  "We believe in fewer, better things. Pieces made slowly by people who care, from materials that age with grace — so the things you live with every day feel like they were made just for you.";

/** Scroll-scrubbed manifesto: words light up as you scroll (CSS scroll-driven, no JS). */
export function Manifesto() {
  const words = text.split(" ");
  return (
    <section className="container-x py-28 md:py-44" aria-label="Our philosophy">
      <p className="eyebrow mb-10">Our philosophy</p>
      <p className="manifesto max-w-6xl font-display text-[clamp(1.9rem,4.6vw,4.4rem)] font-light leading-[1.08] tracking-[-0.025em]">
        <span className="sr-only">{text}</span>
        <span aria-hidden>
          {words.map((w, i) => (
            <span
              key={`${w}-${i}`}
              className="manifesto-word inline-block"
              style={{ ["--a" as string]: `${(i / words.length) * 100}%`, ["--b" as string]: `${((i + 1) / words.length) * 100}%` } as CSSProperties}
            >
              {w}&nbsp;
            </span>
          ))}
        </span>
      </p>
    </section>
  );
}
