import { categories } from "@/data/categories";

export const mainNav = [
  { href: "/shop", label: "Shop all" },
  ...categories.map((c) => ({ href: `/shop?category=${c.slug}`, label: c.name })),
  { href: "/shop?sale=1", label: "Sale" },
];
