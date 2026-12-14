import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CategoryBento } from "@/components/home/category-bento";
import { CraftStory } from "@/components/home/craft-story";
import { DealCountdown } from "@/components/home/deal-countdown";
import { Gallery } from "@/components/home/gallery";
import { Hero } from "@/components/home/hero";
import { Lookbook } from "@/components/home/lookbook";
import { Manifesto } from "@/components/home/manifesto";
import { PromiseMarquee } from "@/components/home/marquee";
import { Newsletter } from "@/components/home/newsletter";
import { Testimonials } from "@/components/home/testimonials";
import { ProductRail } from "@/components/shop/product-rail";
import { SectionHeading } from "@/components/ui/section-heading";
import { brand } from "@/config/brand";
import { getNewArrivals } from "@/lib/catalog";

export default function HomePage() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    url: brand.url,
    slogan: brand.tagline,
    email: brand.email,
    sameAs: brand.social.map((s) => s.href),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <Hero />
      <PromiseMarquee />
      <Manifesto />
      <CategoryBento />
      <section className="py-20 md:py-28" aria-labelledby="new-heading">
        <div className="container-x mb-12 md:mb-16">
          <SectionHeading
            id="new-heading"
            eyebrow="Just landed"
            title="New arrivals"
            action={
              <Link href="/shop?sort=newest" className="group inline-flex items-center gap-2 font-semibold">
                <span className="link-underline">View all new</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            }
          >
            Drag to explore the latest pieces from the studio.
          </SectionHeading>
        </div>
        <ProductRail products={getNewArrivals(10)} label="New arrivals" />
      </section>
      <CraftStory />
      <Lookbook />
      <DealCountdown />
      <Testimonials />
      <Gallery />
      <Newsletter />
    </>
  );
}
