import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopSkeleton, ShopView } from "@/components/shop/shop-view";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "Shop all",
  description: `Shop ${brand.name}'s full collection of apparel, footwear, accessories and home décor — filter by size, colour, price and more.`,
  alternates: { canonical: "/shop" },
  openGraph: { title: `Shop all · ${brand.name}`, url: "/shop" },
};

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopSkeleton />}>
      <ShopView />
    </Suspense>
  );
}
