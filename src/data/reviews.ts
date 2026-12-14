import type { Product, Review } from "@/lib/types";
import { hashString, seeded } from "@/lib/utils";

const authors = ["Priya K.", "Sam W.", "Neha D.", "Arjun P.", "Maya L.", "Zoya H.", "Dev A.", "Ira M.", "Nikhil B.", "Sara F."];
const titles: Record<number, string[]> = {
  5: ["Worth every rupee", "Better than expected", "My new favourite", "Beautifully made", "Buying another one"],
  4: ["Really lovely", "Great quality, slight wait", "Very happy", "Almost perfect"],
  3: ["Good, not great", "Nice but runs small"],
};
const bodies: Record<number, string[]> = {
  5: [
    "The quality is immediately obvious — the material, the finishing, even the packaging. It looks even better in person.",
    "I've had it for a couple of months now and it still looks brand new. Exactly as described and the fit is spot on.",
    "Arrived a day early and beautifully packed. You can tell a lot of care goes into these pieces.",
  ],
  4: [
    "Really lovely piece. Took off one star only because delivery took a little longer than estimated.",
    "Beautiful and well made. The colour is a touch warmer than on screen, which I actually prefer.",
  ],
  3: ["Nice quality, but I'd size up. Exchange was easy though, and support was very helpful."],
};

/** Deterministic sample reviews for a product. */
export function getReviews(product: Product, count = 6): Review[] {
  const rand = seeded(hashString(product.id));
  const offset = Math.floor(rand() * 10);
  return Array.from({ length: count }, (_, i) => {
    const roll = rand();
    const rating = roll > 0.35 ? 5 : roll > 0.1 ? 4 : 3;
    const pick = <T,>(arr: T[]) => arr[Math.floor(rand() * arr.length)]!;
    const nth = <T,>(arr: T[]) => arr[(offset + i) % arr.length]!;
    return {
      id: `${product.id}-r${i}`,
      author: nth(authors),
      rating,
      title: nth(titles[rating]!),
      body: bodies[rating]![(offset + i * 2) % bodies[rating]!.length]!,
      date: new Date(Date.UTC(2026, 10 - i, 1 + Math.floor(rand() * 27))).toISOString(),
      verified: rand() > 0.15,
      size: product.sizes.length > 1 ? pick(product.sizes) : undefined,
    };
  });
}

/** Star distribution derived from average rating, sums to reviewCount. */
export function getRatingBreakdown(product: Product) {
  const r = product.rating;
  const weights = [
    Math.max(0.02, (r - 4) * 0.9 + 0.1),
    0.22,
    0.07,
    0.03,
    0.02,
  ];
  const total = weights.reduce((a, b) => a + b, 0);
  return [5, 4, 3, 2, 1].map((stars, i) => {
    const count = Math.round((weights[i]! / total) * product.reviewCount);
    return { stars, count, pct: product.reviewCount ? count / product.reviewCount : 0 };
  });
}
