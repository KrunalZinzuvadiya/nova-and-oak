import { unsplash } from "./images";

/** SAMPLE CONTENT — testimonials are illustrative placeholders for this demo. */
export const testimonials = [
  {
    quote: "The linen bedding is the first thing I've bought that genuinely gets better every week. It feels like sleeping in a well-loved shirt.",
    name: "Ananya R.",
    location: "Pune",
    product: "Stonewashed Linen Bedding",
    avatar: unsplash("portraitC", 200),
  },
  {
    quote: "Packaging was plastic-free, delivery was early and the Chelsea boots fit perfectly out of the box. Rare to see this level of care.",
    name: "Kabir M.",
    location: "Mumbai",
    product: "Weekend Chelsea Boot",
    avatar: unsplash("portraitD", 200),
  },
  {
    quote: "I've been looking for a trench like this for years — the drape, the weight, the colour. Already planning which colour to get next.",
    name: "Leah T.",
    location: "Bengaluru",
    product: "Sienna Belted Trench",
    avatar: unsplash("portraitF", 200),
  },
  {
    quote: "Customer service swapped my size within two days, no questions asked. The kind of shop you want to keep coming back to.",
    name: "Rohan S.",
    location: "Delhi",
    product: "Everyday Organic Tee",
    avatar: unsplash("portraitE", 200),
  },
];

export const galleryImages = [
  { src: unsplash("sunnyPortrait", 900), alt: "Smiling woman in sunglasses on a sunny day" },
  { src: unsplash("plantVases", 900), alt: "Glass vases with green plant cuttings" },
  { src: unsplash("flatlayBoots", 900), alt: "Flat lay of boots, watch and knitwear" },
  { src: unsplash("cups", 900), alt: "Speckled ceramic cups" },
  { src: unsplash("yellowSet", 900), alt: "Woman in a yellow co-ord set by the sea" },
  { src: unsplash("candle", 900), alt: "A lit candle in smoked glass" },
  { src: unsplash("beanieFlatlay", 900), alt: "Knit beanie, denim and tulips on linen" },
  { src: unsplash("potteryWheel", 900), alt: "Hands shaping clay on a pottery wheel" },
];

/** Shoppable lookbook hotspots: x/y are percentages over the image. */
export const lookbook = {
  title: "The Slow Sunday Edit",
  kicker: "Lookbook — Winter '26",
  image: { src: unsplash("yellowChairRoom", 2000), alt: "A sunlit living room with a mustard lounge chair and an arc floor lamp" },
  hotspots: [
    { slug: "sol-lounge-chair", x: 50, y: 68 },
    { slug: "arc-floor-lamp", x: 39, y: 15 },
    { slug: "moon-stoneware-vase", x: 68, y: 55 },
  ],
};

export const dealProductSlug = "woven-market-tote";

export const craftStory = [
  {
    title: "Small runs, on purpose",
    body: "We produce in batches of a few hundred, so nothing ends up in landfill and every piece gets a maker's full attention.",
    image: { src: unsplash("potteryWheel", 1400), alt: "A potter's hands shaping clay" },
  },
  {
    title: "Materials you can trace",
    body: "Flax from Normandy, cotton from Madhya Pradesh, leather from a Gold-rated tannery. We publish every supplier.",
    image: { src: unsplash("rackWhite", 1400), alt: "White linen garments on a rail" },
  },
  {
    title: "Made to be repaired",
    body: "Welted soles, spare buttons, replaceable covers. If it breaks, we'll help you fix it — free for the first year.",
    image: { src: unsplash("flatlayBoots", 1400), alt: "Leather boots with care tools" },
  },
];
