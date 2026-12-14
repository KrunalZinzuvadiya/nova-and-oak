import { products } from "@/data/products";
import type { CategorySlug, Product } from "./types";

export const PRICE_MIN = 0;
export const PRICE_MAX = Math.ceil(Math.max(...products.map((p) => p.price)) / 1000) * 1000;

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function getNewArrivals(limit = 10) {
  return [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit);
}

export function getBestsellers(limit = 8) {
  return products.filter((p) => p.isBestseller).slice(0, limit);
}

export function getRelated(product: Product, limit = 8) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .sort((a, b) => Number(b.subcategory === product.subcategory) - Number(a.subcategory === product.subcategory))
    .slice(0, limit);
}

/** "Complete the look": pieces from other categories that pair well. */
export function getCompleteTheLook(product: Product, limit = 3) {
  const pairs: Record<CategorySlug, CategorySlug[]> = {
    apparel: ["footwear", "accessories"],
    footwear: ["apparel", "accessories"],
    accessories: ["apparel", "footwear"],
    home: ["home"],
  };
  const wanted = pairs[product.category];
  const pool = products.filter((p) => p.id !== product.id && wanted.includes(p.category) && p.subcategory !== product.subcategory);
  const offset = parseInt(product.id.slice(1), 10) % Math.max(1, pool.length - limit);
  return pool.slice(offset, offset + limit);
}

export const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes))).filter((s) => s !== "One size");
export const allColors = Array.from(new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values());

export type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "rating";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

export type Filters = {
  q: string;
  categories: CategorySlug[];
  sizes: string[];
  colors: string[];
  min: number;
  max: number;
  rating: number;
  inStock: boolean;
  sale: boolean;
  sort: SortKey;
};

export const defaultFilters: Filters = {
  q: "",
  categories: [],
  sizes: [],
  colors: [],
  min: PRICE_MIN,
  max: PRICE_MAX,
  rating: 0,
  inStock: false,
  sale: false,
  sort: "featured",
};

const list = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);

export function parseFilters(params: URLSearchParams): Filters {
  const num = (k: string, d: number) => {
    const n = Number(params.get(k));
    return params.has(k) && Number.isFinite(n) ? n : d;
  };
  const sort = params.get("sort") as SortKey | null;
  return {
    q: params.get("q") ?? "",
    categories: list(params.get("category")) as CategorySlug[],
    sizes: list(params.get("size")),
    colors: list(params.get("color")),
    min: num("min", PRICE_MIN),
    max: num("max", PRICE_MAX),
    rating: num("rating", 0),
    inStock: params.get("stock") === "1",
    sale: params.get("sale") === "1",
    sort: sort && sortOptions.some((o) => o.value === sort) ? sort : "featured",
  };
}

export function filtersToParams(f: Filters) {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.categories.length) p.set("category", f.categories.join(","));
  if (f.sizes.length) p.set("size", f.sizes.join(","));
  if (f.colors.length) p.set("color", f.colors.join(","));
  if (f.min !== PRICE_MIN) p.set("min", String(f.min));
  if (f.max !== PRICE_MAX) p.set("max", String(f.max));
  if (f.rating) p.set("rating", String(f.rating));
  if (f.inStock) p.set("stock", "1");
  if (f.sale) p.set("sale", "1");
  if (f.sort !== "featured") p.set("sort", f.sort);
  return p;
}

export function searchProducts(query: string, limit = 8) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return products
    .map((p) => {
      const hay = `${p.name} ${p.category} ${p.subcategory} ${p.tags.join(" ")} ${p.colors.map((c) => c.name).join(" ")}`.toLowerCase();
      const score = terms.reduce((s, t) => s + (p.name.toLowerCase().includes(t) ? 3 : hay.includes(t) ? 1 : -10), 0);
      return { p, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.p);
}

export function applyFilters(all: Product[], f: Filters) {
  const q = f.q.trim().toLowerCase();
  const out = all.filter((p) => {
    if (q && !`${p.name} ${p.subcategory} ${p.tags.join(" ")}`.toLowerCase().includes(q)) return false;
    if (f.categories.length && !f.categories.includes(p.category)) return false;
    if (f.sizes.length && !p.sizes.some((s) => f.sizes.includes(s))) return false;
    if (f.colors.length && !p.colors.some((c) => f.colors.includes(c.name))) return false;
    if (p.price < f.min || p.price > f.max) return false;
    if (f.rating && p.rating < f.rating) return false;
    if (f.inStock && p.stock <= 0) return false;
    if (f.sale && !(p.compareAtPrice && p.compareAtPrice > p.price)) return false;
    return true;
  });
  switch (f.sort) {
    case "newest":
      return out.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "price-asc":
      return out.sort((a, b) => a.price - b.price);
    case "price-desc":
      return out.sort((a, b) => b.price - a.price);
    case "rating":
      return out.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    default:
      return out.sort((a, b) => Number(!!b.isBestseller) - Number(!!a.isBestseller));
  }
}

export function countActiveFilters(f: Filters) {
  return (
    f.categories.length +
    f.sizes.length +
    f.colors.length +
    (f.min !== PRICE_MIN || f.max !== PRICE_MAX ? 1 : 0) +
    (f.rating ? 1 : 0) +
    (f.inStock ? 1 : 0) +
    (f.sale ? 1 : 0)
  );
}
