import type { Category } from "@/lib/types";
import { unsplash } from "./images";

export const categories: Category[] = [
  {
    slug: "apparel",
    name: "Apparel",
    blurb: "Natural fibres, easy shapes, made to be worn on repeat.",
    image: { src: unsplash("neutralRack"), alt: "Neutral knitwear hanging on a wooden rail" },
  },
  {
    slug: "home",
    name: "Home",
    blurb: "Pieces that make a room feel lived in.",
    image: { src: unsplash("livingCalm"), alt: "A calm living room with a linen sofa and wooden furniture" },
  },
  {
    slug: "accessories",
    name: "Accessories",
    blurb: "The finishing touch — bags, jewellery, watches.",
    image: { src: unsplash("wovenBag"), alt: "A hand-woven tan leather bag" },
  },
  {
    slug: "footwear",
    name: "Footwear",
    blurb: "Built on welted soles to be resoled, not replaced.",
    image: { src: unsplash("chelseaBoot"), alt: "Dark brown leather Chelsea boots" },
  },
];

export const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c])) as Record<Category["slug"], Category>;
