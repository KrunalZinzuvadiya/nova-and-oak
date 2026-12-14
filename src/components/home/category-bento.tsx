import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const layout = [
  "col-span-2 md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto",
  "col-span-2 md:col-span-5 aspect-[16/11] md:aspect-auto",
  "col-span-1 md:col-span-2 aspect-[3/4] md:aspect-auto",
  "col-span-1 md:col-span-3 aspect-[3/4] md:aspect-auto",
];

export function CategoryBento() {
  return (
    <section className="container-x py-20 md:py-28" aria-labelledby="cat-heading">
      <SectionHeading id="cat-heading" eyebrow="Shop by category" title="Everything, considered." className="mb-12 md:mb-16">
        Four collections, one point of view — natural materials, honest construction and quiet design.
      </SectionHeading>
      <div className="grid grid-cols-2 gap-3 md:h-[78vh] md:max-h-[860px] md:grid-cols-12 md:grid-rows-2 md:gap-5">
        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c.slug).length;
          return (
            <Reveal key={c.slug} delay={i * 0.08} className={cn("relative", layout[i])}>
              <Link href={`/shop?category=${c.slug}`} className="group absolute inset-0 overflow-hidden rounded-xl bg-muted">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes={i === 0 ? "(min-width:768px) 58vw, 100vw" : "(min-width:768px) 40vw, 50vw"}
                  className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" aria-hidden />
                <div className={cn("absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white", i > 1 ? "md:p-5" : "md:p-7")}>
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/75">{count} pieces</p>
                    <h3 className={cn("mt-1 leading-none", i === 0 ? "text-4xl md:text-7xl" : i === 1 ? "text-3xl md:text-5xl" : "text-2xl lg:text-3xl")}>{c.name}</h3>
                    {i < 2 ? <p className="mt-2 hidden max-w-xs text-sm text-white/80 md:block">{c.blurb}</p> : null}
                  </div>
                  <span className={cn("grid size-10 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-white group-hover:text-black md:size-12", i > 1 && "md:hidden xl:grid")}>
                    <ArrowUpRight className="size-5" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
