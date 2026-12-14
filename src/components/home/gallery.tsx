import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { brand } from "@/config/brand";
import { galleryImages } from "@/data/content";
import { cn } from "@/lib/utils";

const spans = ["col-span-2 row-span-2", "", "", "row-span-2", "", "", "", ""];

export function Gallery() {
  const insta = brand.social.find((s) => s.label === "Instagram");
  return (
    <section className="container-x py-20 md:py-28" aria-labelledby="gallery-heading">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-4">#LivingWithNovaOak</p>
          <h2 id="gallery-heading" className="text-5xl leading-none md:text-7xl">
            From your homes
          </h2>
        </div>
        {insta ? (
          <a href={insta.href} target="_blank" rel="noreferrer noopener" className="group inline-flex items-center gap-2 font-semibold">
            <span className="link-underline">Follow {brand.instagramHandle}</span>
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : null}
      </div>
      <ul className="grid auto-rows-[38vw] grid-cols-2 gap-2 md:auto-rows-[15vw] md:grid-cols-4 md:gap-4 2xl:auto-rows-[220px]">
        {galleryImages.map((img, i) => (
          <li key={img.src} className={cn("relative", spans[i])}>
            <Reveal delay={(i % 4) * 0.06} className="group absolute inset-0 overflow-hidden rounded-lg bg-muted">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/25" aria-hidden />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
