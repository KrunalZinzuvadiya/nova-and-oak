import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompleteTheLook } from "@/components/shop/complete-the-look";
import { ProductInfo } from "@/components/shop/product-detail";
import { ProductGallery } from "@/components/shop/product-gallery";
import { ProductRail } from "@/components/shop/product-rail";
import { RecentlyViewed } from "@/components/shop/recently-viewed";
import { Reviews } from "@/components/shop/reviews";
import { brand } from "@/config/brand";
import { categoryBySlug } from "@/data/categories";
import { products } from "@/data/products";
import { getRatingBreakdown, getReviews } from "@/data/reviews";
import { getCompleteTheLook, getProduct, getRelated } from "@/lib/catalog";
import { convert } from "@/lib/format";
import { absoluteUrl } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.name} · ${brand.name}`,
      description: product.description,
      url: `/product/${product.slug}`,
      images: [{ url: product.images[0]!.src, width: 1600, height: 2000, alt: product.images[0]!.alt }],
    },
    twitter: { card: "summary_large_image", images: [product.images[0]!.src] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = categoryBySlug[product.category];
  const reviews = getReviews(product);
  const breakdown = getRatingBreakdown(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id.toUpperCase(),
    image: product.images.map((i) => i.src),
    brand: { "@type": "Brand", name: brand.name },
    category: `${category.name} > ${product.subcategory}`,
    color: product.colors.map((c) => c.name).join(", "),
    aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount },
    review: reviews.slice(0, 3).map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      datePublished: r.date.slice(0, 10),
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
      name: r.title,
      reviewBody: r.body,
    })),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${product.slug}`),
      priceCurrency: brand.currency.code,
      price: convert(product.price).toFixed(2),
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: brand.name },
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: category.name, item: absoluteUrl(`/shop?category=${category.slug}`) },
      { "@type": "ListItem", position: 3, name: product.name, item: absoluteUrl(`/product/${product.slug}`) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbLd]) }} />
      <div className="container-x pt-20 md:pt-28">
        <nav aria-label="Breadcrumb" className="mb-6 hidden text-xs text-muted-foreground md:block">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/" className="hover:text-foreground">Home</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={`/shop?category=${category.slug}`} className="hover:text-foreground">
                {category.name}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-foreground">
              {product.name}
            </li>
          </ol>
        </nav>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div id="pdp-gallery" className="min-w-0 lg:col-span-7">
            <ProductGallery images={product.images} name={product.name} />
          </div>
          <div className="min-w-0 lg:col-span-5">
            <ProductInfo product={product} />
          </div>
        </div>
        <div className="mt-20 md:mt-28">
          <CompleteTheLook main={product} items={getCompleteTheLook(product)} />
          <Reviews rating={product.rating} count={product.reviewCount} reviews={reviews} breakdown={breakdown} />
        </div>
      </div>
      <section className="border-t py-16 md:py-24" aria-labelledby="related-heading">
        <div className="container-x mb-10">
          <h2 id="related-heading" className="text-4xl md:text-5xl">
            You may also <span className="italic">like</span>
          </h2>
        </div>
        <ProductRail products={getRelated(product)} label="You may also like" />
      </section>
      <RecentlyViewed excludeId={product.id} />
    </>
  );
}
