import type { CategorySlug, ColorOption, Product } from "@/lib/types";
import { unsplash, type ImageKey } from "./images";

/* ── shared option sets ─────────────────────────────────────── */
const APPAREL_SIZES = ["XS", "S", "M", "L", "XL"];
const SHOE_SIZES = ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];
const ONE_SIZE = ["One size"];

const C = {
  ivory: { name: "Ivory", hex: "#efe8dc" },
  sand: { name: "Sand", hex: "#d6c3a3" },
  camel: { name: "Camel", hex: "#b88a57" },
  terracotta: { name: "Terracotta", hex: "#b4573a" },
  rust: { name: "Rust", hex: "#9c4a2a" },
  olive: { name: "Olive", hex: "#5d6340" },
  sage: { name: "Sage", hex: "#9aa58a" },
  forest: { name: "Forest", hex: "#2f4a3a" },
  navy: { name: "Navy", hex: "#1f2a44" },
  indigo: { name: "Indigo", hex: "#33416b" },
  sky: { name: "Sky", hex: "#9ab8d4" },
  charcoal: { name: "Charcoal", hex: "#2b2a28" },
  black: { name: "Black", hex: "#141414" },
  white: { name: "White", hex: "#fafafa" },
  blush: { name: "Blush", hex: "#e3b8ad" },
  scarlet: { name: "Scarlet", hex: "#b3262b" },
  cognac: { name: "Cognac", hex: "#8a4b26" },
  chocolate: { name: "Chocolate", hex: "#4a2f22" },
  gold: { name: "Gold", hex: "#c9a35a" },
  silver: { name: "Silver", hex: "#b9bcc0" },
  rose: { name: "Rose gold", hex: "#d4a08b" },
  stone: { name: "Stone", hex: "#a9a196" },
  emerald: { name: "Emerald", hex: "#1f5c4a" },
  mustard: { name: "Mustard", hex: "#d1a23a" },
} satisfies Record<string, ColorOption>;

const MATERIALS: Record<CategorySlug, { materials: string; care: string }> = {
  apparel: {
    materials:
      "Woven and knitted in family-run mills using GOTS-certified organic cotton, European flax linen and responsibly sourced wool. Every fibre is traceable to its origin.",
    care: "Cold machine wash on a gentle cycle, inside out. Dry flat in shade. Cool iron if needed.",
  },
  footwear: {
    materials:
      "Vegetable-tanned leather from a Gold-rated LWG tannery, natural rubber outsoles and a cork-latex footbed that moulds to you over time.",
    care: "Brush off dust after wear. Condition leather every few months. Store with cedar shoe trees.",
  },
  accessories: {
    materials:
      "Full-grain leather, recycled sterling silver and 18k gold vermeil, finished by hand in our partner ateliers in Jaipur and Florence.",
    care: "Keep away from perfume and water. Wipe with the included soft cloth and store in the dust bag.",
  },
  home: {
    materials:
      "Solid FSC-certified wood, kiln-fired stoneware, hand-loomed wool and stonewashed linen. Built to be lived with — and handed down.",
    care: "Dust with a dry cloth. Spot clean textiles. Avoid prolonged direct sunlight to preserve natural finishes.",
  },
};

const LIFESTYLE: Record<CategorySlug, ImageKey> = {
  apparel: "neutralRack",
  footwear: "flatlayBoots",
  accessories: "jewelrySpread",
  home: "livingCalm",
};

type Def = {
  name: string;
  category: CategorySlug;
  sub: string;
  price: number;
  compare?: number;
  rating: number;
  reviews: number;
  stock: number;
  img: ImageKey[];
  colors: ColorOption[];
  sizes?: string[];
  soldOut?: string[];
  tags: string[];
  desc: string;
  details: string[];
  isNew?: boolean;
  best?: boolean;
  date: string;
};

const defs: Def[] = [
  /* ── Apparel ─────────────────────────────────────────────── */
  { name: "Sienna Belted Trench", category: "apparel", sub: "Outerwear", price: 12999, compare: 15999, rating: 4.8, reviews: 214, stock: 18, img: ["trench", "plaidCoat"], colors: [C.camel, C.stone], tags: ["outerwear", "bestseller", "linen"], desc: "A fluid, mid-weight trench cut from water-repellent cotton gabardine with a soft drape that moves with you from city mornings to cooler evenings.", details: ["Relaxed fit, falls below the knee", "Storm flap and removable belt", "Horn buttons", "Fully lined in cupro"], best: true, date: "2026-09-02" },
  { name: "Atlas Leather Biker", category: "apparel", sub: "Outerwear", price: 18499, rating: 4.7, reviews: 96, stock: 6, img: ["leatherJacket", "manTrench"], colors: [C.black, C.chocolate], tags: ["outerwear", "leather"], desc: "A heritage biker silhouette in buttery lambskin, softened with an enzyme wash so it feels broken-in from the first wear.", details: ["Asymmetric zip front", "Quilted shoulder panels", "Antique brass hardware", "Regular fit"], date: "2026-07-21" },
  { name: "Terra Bomber Jacket", category: "apparel", sub: "Outerwear", price: 7499, compare: 8999, rating: 4.6, reviews: 132, stock: 22, img: ["bomber", "utilityJacket"], colors: [C.terracotta, C.olive], tags: ["outerwear", "new"], desc: "Our lightest layer: a crisp nylon-cotton bomber with a gently ribbed collar, finished in a sun-baked terracotta.", details: ["Two-way zip", "Ribbed cuffs and hem", "Interior phone pocket", "Packs into its own pocket"], isNew: true, date: "2026-11-28" },
  { name: "Field Utility Jacket", category: "apparel", sub: "Outerwear", price: 9999, rating: 4.5, reviews: 74, stock: 14, img: ["utilityJacket", "bomber"], colors: [C.olive, C.sand], tags: ["outerwear", "cotton"], desc: "Four-pocket utility jacket in garment-dyed canvas with a shearling-feel collar for the first cold days.", details: ["Four bellows pockets", "Removable faux-shearling collar", "Snap closure", "Boxy fit"], date: "2026-08-12" },
  { name: "Halo Knit Poncho", category: "apparel", sub: "Knitwear", price: 5499, rating: 4.9, reviews: 58, stock: 9, img: ["knitPoncho", "neutralRack"], colors: [C.ivory, C.sand], sizes: ONE_SIZE, tags: ["knitwear", "wool"], desc: "A V-neck poncho in a cloud-soft merino blend, finished with hand-knotted fringe.", details: ["One size, relaxed", "Hand-knotted fringe", "Merino and organic cotton blend"], isNew: true, date: "2026-11-20" },
  { name: "Everyday Organic Tee", category: "apparel", sub: "Tops", price: 1499, rating: 4.7, reviews: 642, stock: 120, img: ["whiteTee", "teeStack"], colors: [C.white, C.black, C.navy, C.sage], tags: ["essentials", "bestseller", "cotton"], desc: "The tee we live in. Mid-weight 180gsm organic cotton jersey that holds its shape wash after wash.", details: ["Regular fit", "Reinforced shoulder seams", "Pre-shrunk", "Made in Tiruppur"], best: true, date: "2026-03-14" },
  { name: "Cloud Heavyweight Sweatshirt", category: "apparel", sub: "Tops", price: 3499, compare: 3999, rating: 4.8, reviews: 301, stock: 40, img: ["sweatshirt", "flatlay"], colors: [C.white, C.stone, C.forest], tags: ["essentials", "cotton"], desc: "Brushed-back loopback cotton with a slightly dropped shoulder — structured, cosy and made to be worn on repeat.", details: ["400gsm loopback cotton", "Dropped shoulder", "Ribbed trims", "Unisex sizing"], date: "2026-06-02" },
  { name: "Mira Flowing Maxi Dress", category: "apparel", sub: "Dresses", price: 6999, rating: 4.7, reviews: 88, stock: 11, img: ["redMaxi", "floralDress"], colors: [C.scarlet, C.ivory], tags: ["dresses", "occasion"], desc: "A sweeping maxi in silky cupro twill with a cinched waist and a skirt that catches every breeze.", details: ["Adjustable straps", "Invisible side zip", "Fully lined bodice", "Falls to the ankle"], date: "2026-05-09" },
  { name: "Rosa Polka Midi", category: "apparel", sub: "Dresses", price: 4999, compare: 6499, rating: 4.6, reviews: 120, stock: 15, img: ["polkaDress", "redMaxi"], colors: [C.scarlet], tags: ["dresses", "sale"], desc: "A playful fit-and-flare midi in crisp cotton poplin, printed with hand-drawn polka dots.", details: ["Self-tie belt", "Concealed back zip", "In-seam pockets", "Midi length"], soldOut: ["XS"], date: "2026-04-18" },
  { name: "Coastline Floral Wrap", category: "apparel", sub: "Dresses", price: 5799, rating: 4.5, reviews: 67, stock: 8, img: ["floralDress", "rackWhite"], colors: [C.ivory, C.sky], tags: ["dresses", "linen"], desc: "A wrap dress in breezy linen-viscose with a painterly botanical print, made for long lunches by the sea.", details: ["True wrap with tie", "Flutter sleeves", "Relaxed fit", "Knee length"], isNew: true, date: "2026-11-30" },
  { name: "Chambray Workshirt", category: "apparel", sub: "Shirts", price: 3299, rating: 4.6, reviews: 159, stock: 34, img: ["chambray", "shirtsTrio"], colors: [C.sky, C.indigo], tags: ["shirts", "cotton"], desc: "Slubby chambray with a lived-in hand, twin chest pockets and corozo buttons.", details: ["Twin flap pockets", "Corozo buttons", "Curved hem", "Regular fit"], date: "2026-02-22" },
  { name: "Heritage Oxford Shirt", category: "apparel", sub: "Shirts", price: 2999, rating: 4.7, reviews: 211, stock: 0, img: ["shirtsTrio", "chambray"], colors: [C.white, C.sky, C.rust], tags: ["shirts", "essentials"], desc: "A soft-collared Oxford woven from long-staple Suvin cotton for a smooth, breathable finish.", details: ["Button-down collar", "Box pleat at back", "Mother-of-pearl buttons", "Tailored fit"], date: "2026-01-11" },
  { name: "Rigid Straight Jean", category: "apparel", sub: "Denim", price: 4499, rating: 4.6, reviews: 187, stock: 26, img: ["rigidDenim", "denimHangers"], colors: [C.indigo, C.black], tags: ["denim"], desc: "Raw 13.5oz selvedge denim, woven on vintage shuttle looms and cut in a timeless straight leg.", details: ["Straight leg, mid rise", "Selvedge outseam", "Copper rivets", "Fades beautifully"], date: "2026-03-30" },
  { name: "Sunfade Relaxed Jean", category: "apparel", sub: "Denim", price: 3999, compare: 4999, rating: 4.4, reviews: 93, stock: 19, img: ["jeansStreet", "denimHangers"], colors: [C.sky], tags: ["denim", "sale"], desc: "A slouchy, relaxed jean with a light vintage wash — the pair you reach for on weekends.", details: ["Relaxed tapered leg", "Comfort stretch", "Five-pocket styling", "Laser-finished, low water wash"], date: "2026-07-03" },
  { name: "Soft Lounge Jogger", category: "apparel", sub: "Bottoms", price: 2799, rating: 4.7, reviews: 248, stock: 44, img: ["joggers", "trouserDetail"], colors: [C.blush, C.stone, C.charcoal], tags: ["lounge", "cotton"], desc: "A tapered jogger in brushed French terry with a soft drawcord waist — polished enough for the café.", details: ["Elasticated waist with drawcord", "Deep side pockets", "Cuffed ankle", "Organic cotton"], date: "2026-06-21" },
  { name: "Pleated Wide Trouser", category: "apparel", sub: "Bottoms", price: 4299, rating: 4.5, reviews: 72, stock: 12, img: ["stripedTrouser", "trouserDetail"], colors: [C.charcoal, C.ivory], tags: ["tailoring"], desc: "High-waisted, double-pleated trousers with a fluid wide leg in a fine pinstripe.", details: ["High rise", "Double front pleats", "Slanted pockets", "Full length"], isNew: true, date: "2026-12-04" },
  { name: "Marlow Tailored Blazer", category: "apparel", sub: "Tailoring", price: 14999, rating: 4.8, reviews: 54, stock: 7, img: ["blueSuit", "navySuit"], colors: [C.navy, C.indigo], tags: ["tailoring", "wool"], desc: "A half-canvassed single-breasted blazer in Italian wool with a natural shoulder.", details: ["Half-canvas construction", "Notch lapel", "Functional cuff buttons", "Bemberg lining"], date: "2026-02-08" },

  /* ── Footwear ────────────────────────────────────────────── */
  { name: "Pastel Court Sneaker", category: "footwear", sub: "Sneakers", price: 6499, rating: 4.6, reviews: 143, stock: 21, img: ["pastelCourt", "pastelRunner"], colors: [C.blush, C.white], sizes: SHOE_SIZES, tags: ["sneakers", "new"], desc: "A low-profile court sneaker in soft nubuck panels with a candy-coloured palette.", details: ["Nubuck and leather upper", "Cushioned cork footbed", "Natural rubber cupsole", "True to size"], isNew: true, date: "2026-11-24" },
  { name: "Drift Runner", category: "footwear", sub: "Sneakers", price: 7299, compare: 8499, rating: 4.5, reviews: 98, stock: 16, img: ["pastelRunner", "pastelCourt"], colors: [C.white, C.sage], sizes: SHOE_SIZES, soldOut: ["UK 5"], tags: ["sneakers"], desc: "A featherlight runner with a recycled-mesh upper and a responsive sugarcane-foam sole.", details: ["Recycled mesh upper", "Sugarcane EVA midsole", "Pull tab heel", "Weighs 240g"], date: "2026-08-30" },
  { name: "Canvas Low Classic", category: "footwear", sub: "Sneakers", price: 3499, rating: 4.7, reviews: 389, stock: 60, img: ["whiteSneaker", "flatlayBoots"], colors: [C.white, C.ivory], sizes: SHOE_SIZES, tags: ["sneakers", "essentials", "bestseller"], desc: "The minimalist white sneaker, perfected. Organic canvas, vulcanised sole, zero logos.", details: ["Organic cotton canvas", "Vulcanised rubber sole", "Removable insole", "Vegan"], best: true, date: "2026-01-26" },
  { name: "Ridge Hiking Boot", category: "footwear", sub: "Boots", price: 9999, rating: 4.8, reviews: 112, stock: 13, img: ["hikingBoots", "walkingBoots"], colors: [C.cognac], sizes: SHOE_SIZES, tags: ["boots", "outdoor"], desc: "A Goodyear-welted trail boot with a grippy lugged sole and waxed leather that shrugs off rain.", details: ["Goodyear welt — resoleable", "Waxed leather", "Vibram-style lug sole", "Speed hooks"], date: "2026-09-15" },
  { name: "Weekend Chelsea Boot", category: "footwear", sub: "Boots", price: 8999, compare: 10999, rating: 4.7, reviews: 201, stock: 17, img: ["chelseaBoot", "walkingBoots"], colors: [C.chocolate, C.black], sizes: SHOE_SIZES, tags: ["boots", "bestseller", "sale"], desc: "A sleek Chelsea in polished calf leather with stretch gussets and a stacked leather heel.", details: ["Blake-stitched", "Elastic side gussets", "Leather sole with rubber insert", "Heel 3cm"], best: true, date: "2026-05-27" },
  { name: "Whitby Wingtip Brogue", category: "footwear", sub: "Formal", price: 10499, rating: 4.8, reviews: 64, stock: 5, img: ["brogue", "monkStrap"], colors: [C.cognac], sizes: SHOE_SIZES, soldOut: ["UK 10"], tags: ["formal", "leather"], desc: "Full brogue detailing, hand-burnished to a rich cognac. A shoe to wear for decades.", details: ["Hand-burnished leather", "Goodyear welt", "Leather lining", "Fits slightly large"], date: "2026-04-04" },
  { name: "Double Monk Strap", category: "footwear", sub: "Formal", price: 9499, rating: 4.6, reviews: 41, stock: 10, img: ["monkStrap", "brogue"], colors: [C.chocolate], sizes: SHOE_SIZES, tags: ["formal", "leather"], desc: "A clean double monk in espresso calf with brushed brass buckles.", details: ["Brushed brass buckles", "Blake stitched", "Leather sole", "Almond toe"], date: "2026-03-06" },
  { name: "Azure Satin Stiletto", category: "footwear", sub: "Heels", price: 7999, rating: 4.4, reviews: 37, stock: 9, img: ["azureHeels", "navyPump"], colors: [C.sky], sizes: SHOE_SIZES, tags: ["heels", "occasion"], desc: "A sculpted satin stiletto in a brilliant azure print for the evenings that matter.", details: ["Heel 9cm", "Padded insole", "Leather sole", "Pointed toe"], isNew: true, date: "2026-12-01" },
  { name: "Midnight Suede Pump", category: "footwear", sub: "Heels", price: 6799, compare: 7999, rating: 4.6, reviews: 82, stock: 14, img: ["navyPump", "azureHeels"], colors: [C.navy, C.black], sizes: SHOE_SIZES, tags: ["heels", "sale"], desc: "A suede court with a comfortable block-wrapped heel and a cushioned memory-foam insole.", details: ["Heel 7cm", "Italian suede", "Memory-foam insole", "Rounded toe"], date: "2026-06-14" },

  /* ── Accessories ─────────────────────────────────────────── */
  { name: "Meridian Leather Watch", category: "accessories", sub: "Watches", price: 11999, rating: 4.8, reviews: 176, stock: 23, img: ["minimalWatch", "roseWatch"], colors: [C.cognac, C.black], sizes: ONE_SIZE, tags: ["watches", "bestseller"], desc: "A 38mm minimalist watch with a domed sapphire crystal and a quick-release leather strap.", details: ["Swiss quartz movement", "Sapphire crystal", "5 ATM water resistance", "Interchangeable strap"], best: true, date: "2026-02-28" },
  { name: "Aurora Rose Dial", category: "accessories", sub: "Watches", price: 13499, rating: 4.7, reviews: 63, stock: 8, img: ["roseWatch", "minimalWatch"], colors: [C.rose], sizes: ONE_SIZE, tags: ["watches"], desc: "A guilloché rose dial framed in brushed rose-gold steel. Quiet, considered, timeless.", details: ["Automatic movement", "Exhibition caseback", "34mm case", "Milanese mesh strap"], date: "2026-08-08" },
  { name: "Studio Smart Watch", category: "accessories", sub: "Watches", price: 15999, compare: 18999, rating: 4.3, reviews: 147, stock: 30, img: ["smartWatch", "minimalWatch"], colors: [C.white, C.silver], sizes: ONE_SIZE, tags: ["watches", "tech", "sale"], desc: "Health tracking that doesn't look like tech. A ceramic-white smartwatch with a seven-day battery.", details: ["AMOLED always-on display", "7-day battery", "Heart-rate and sleep tracking", "Ceramic case"], date: "2026-07-17" },
  { name: "Carmine Top-Handle Bag", category: "accessories", sub: "Bags", price: 14499, rating: 4.9, reviews: 89, stock: 4, img: ["redBag", "wovenBag"], colors: [C.scarlet, C.black], sizes: ONE_SIZE, tags: ["bags", "leather"], desc: "A structured top-handle in saffiano leather, with a detachable strap and a polished turn-lock.", details: ["Detachable shoulder strap", "Suede-lined interior", "Polished brass turn-lock", "28 × 20 × 11 cm"], isNew: true, date: "2026-12-06" },
  { name: "Woven Market Tote", category: "accessories", sub: "Bags", price: 5999, compare: 6999, rating: 4.7, reviews: 158, stock: 25, img: ["wovenBag", "redBag"], colors: [C.camel, C.terracotta], sizes: ONE_SIZE, tags: ["bags", "bestseller"], desc: "Hand-woven by artisans in Kutch, with rolled leather handles and a removable cotton pouch.", details: ["Hand-woven leather", "Removable inner pouch", "Magnetic closure", "Fits a 13\" laptop"], best: true, date: "2026-05-02" },
  { name: "Commuter Backpack", category: "accessories", sub: "Bags", price: 6999, rating: 4.6, reviews: 214, stock: 33, img: ["backpack", "flatlayBoots"], colors: [C.navy, C.charcoal], sizes: ONE_SIZE, tags: ["bags", "travel"], desc: "Recycled ripstop with a padded 16\" laptop sleeve and a clamshell opening for easy packing.", details: ["Recycled ripstop", "16\" laptop sleeve", "Luggage pass-through", "22L capacity"], date: "2026-03-23" },
  { name: "Lune Round Sunglasses", category: "accessories", sub: "Eyewear", price: 4499, rating: 4.5, reviews: 91, stock: 28, img: ["roundSunglasses", "beachSunglasses"], colors: [C.gold, C.black], sizes: ONE_SIZE, tags: ["eyewear"], desc: "Featherweight titanium frames with polarised, UV400 mineral-glass lenses.", details: ["Titanium frame", "Polarised UV400 lenses", "Adjustable nose pads", "Includes case"], date: "2026-04-29" },
  { name: "Riviera Sunglasses", category: "accessories", sub: "Eyewear", price: 3999, rating: 4.4, reviews: 76, stock: 19, img: ["beachSunglasses", "sunnyPortrait"], colors: [C.camel, C.chocolate], sizes: ONE_SIZE, tags: ["eyewear", "new"], desc: "Bio-acetate frames in a warm tortoise with gradient lenses made for slow summer afternoons.", details: ["Plant-based acetate", "Gradient UV400 lenses", "Five-barrel hinges", "Unisex"], isNew: true, date: "2026-11-18" },
  { name: "Braided Gold Bracelet", category: "accessories", sub: "Jewellery", price: 3299, rating: 4.8, reviews: 104, stock: 37, img: ["bracelet", "jewelrySpread"], colors: [C.gold, C.rose], sizes: ONE_SIZE, tags: ["jewellery"], desc: "A delicate braided chain in 18k gold vermeil over recycled sterling silver.", details: ["18k gold vermeil", "Adjustable 16–19cm", "Lobster clasp", "Hypoallergenic"], date: "2026-06-06" },
  { name: "Ember Pendant Necklace", category: "accessories", sub: "Jewellery", price: 4799, rating: 4.7, reviews: 52, stock: 12, img: ["pendant", "pearls"], colors: [C.gold], sizes: ONE_SIZE, tags: ["jewellery", "new"], desc: "A sculptural circle pendant set with a single London blue topaz.", details: ["London blue topaz", "45cm chain", "18k gold vermeil", "Gift-boxed"], isNew: true, date: "2026-11-26" },
  { name: "Freshwater Pearl Strand", category: "accessories", sub: "Jewellery", price: 6499, rating: 4.9, reviews: 47, stock: 6, img: ["pearls", "pendant"], colors: [C.ivory], sizes: ONE_SIZE, tags: ["jewellery", "occasion"], desc: "Hand-knotted freshwater pearls with a sterling silver box clasp.", details: ["6–7mm freshwater pearls", "Hand-knotted silk", "Silver box clasp", "42cm"], date: "2026-02-14" },
  { name: "Sapphire Drop Earrings", category: "accessories", sub: "Jewellery", price: 5299, compare: 6299, rating: 4.6, reviews: 39, stock: 10, img: ["earrings", "jewelrySpread"], colors: [C.silver], sizes: ONE_SIZE, tags: ["jewellery", "sale"], desc: "Art-deco inspired drops in sterling silver with lab-grown sapphires.", details: ["Lab-grown sapphires", "Sterling silver", "Butterfly backs", "3.5cm drop"], date: "2026-07-27" },
  { name: "Slim Bifold Wallet", category: "accessories", sub: "Small leather goods", price: 2499, rating: 4.7, reviews: 266, stock: 52, img: ["wallet", "flatlayBoots"], colors: [C.chocolate, C.black], sizes: ONE_SIZE, tags: ["leather", "gifts"], desc: "A pared-back bifold with six card slots, cut from a single hide of vegetable-tanned leather.", details: ["Six card slots", "Full-length note pocket", "RFID-shielded", "Ages beautifully"], date: "2026-01-19" },
  { name: "Washed Cotton Cap", category: "accessories", sub: "Hats", price: 1299, rating: 4.5, reviews: 188, stock: 70, img: ["cap", "fedora"], colors: [C.charcoal, C.sand, C.olive], sizes: ONE_SIZE, tags: ["hats", "essentials"], desc: "A soft, unstructured six-panel cap in garment-washed cotton twill.", details: ["Unstructured crown", "Brass slide closure", "Embroidered eyelets", "Washed for softness"], date: "2026-05-16" },
  { name: "Wide-Brim Felt Fedora", category: "accessories", sub: "Hats", price: 3899, rating: 4.6, reviews: 57, stock: 11, img: ["fedora", "cap"], colors: [C.stone, C.charcoal], sizes: ["S/M", "M/L"], tags: ["hats", "wool"], desc: "A packable wool-felt fedora with a grosgrain band and a gently pinched crown.", details: ["100% wool felt", "Grosgrain band", "Packable", "7cm brim"], date: "2026-09-25" },

  /* ── Home ────────────────────────────────────────────────── */
  { name: "Sol Lounge Chair", category: "home", sub: "Furniture", price: 24999, compare: 28999, rating: 4.8, reviews: 73, stock: 7, img: ["yellowArmchair", "yellowChairRoom"], colors: [C.mustard, C.sage], sizes: ONE_SIZE, tags: ["furniture", "bestseller"], desc: "A low, generous lounge chair in bouclé, with solid ash legs and a pocket-sprung seat.", details: ["Solid ash frame", "Pocket-sprung seat", "Removable bouclé cover", "W 76 × D 80 × H 74 cm"], best: true, date: "2026-04-11" },
  { name: "Emerald Velvet Sofa", category: "home", sub: "Furniture", price: 64999, rating: 4.9, reviews: 38, stock: 3, img: ["greenSofa", "livingMacrame"], colors: [C.emerald, C.rust], sizes: ["2-seater", "3-seater"], tags: ["furniture", "sofas"], desc: "A mid-century three-seater in deep emerald velvet with tapered walnut legs.", details: ["Kiln-dried hardwood frame", "Feather-wrapped cushions", "Walnut legs", "White-glove delivery"], date: "2026-03-02" },
  { name: "Ember Modular Sofa", category: "home", sub: "Furniture", price: 72999, rating: 4.7, reviews: 22, stock: 4, img: ["orangeSofa", "livingOrange"], colors: [C.terracotta, C.sand], sizes: ["2-seater", "3-seater", "Corner"], tags: ["furniture", "sofas", "new"], desc: "Low, deep and endlessly reconfigurable. A modular sofa in performance weave that stands up to life.", details: ["Modular — add pieces anytime", "Stain-resistant performance fabric", "High-resilience foam", "Assembles in minutes"], isNew: true, date: "2026-12-08" },
  { name: "Oat Linen Sofa", category: "home", sub: "Furniture", price: 58999, compare: 66999, rating: 4.6, reviews: 51, stock: 5, img: ["oatSofa", "livingBeige"], colors: [C.sand, C.stone], sizes: ["2-seater", "3-seater"], tags: ["furniture", "sofas", "sale", "linen"], desc: "Loose-cover linen sofa with a relaxed, slouchy silhouette and washable covers.", details: ["Machine-washable linen covers", "Solid oak base", "Down-blend cushions", "Assembled on delivery"], date: "2026-06-26" },
  { name: "Paris Tufted Side Chair", category: "home", sub: "Furniture", price: 15999, rating: 4.5, reviews: 29, stock: 9, img: ["whiteChair", "bedroomWhite"], colors: [C.ivory], sizes: ONE_SIZE, tags: ["furniture", "chairs"], desc: "A button-tufted side chair with turned legs — a little romance for a bedroom corner.", details: ["Hand-tufted", "Turned beech legs", "Cotton-linen upholstery", "W 56 × D 58 × H 86 cm"], date: "2026-02-01" },
  { name: "Atelier Counter Stool", category: "home", sub: "Furniture", price: 6999, rating: 4.6, reviews: 84, stock: 20, img: ["stool", "cafeLounge"], colors: [C.ivory, C.charcoal], sizes: ["Counter", "Bar"], tags: ["furniture", "chairs"], desc: "A sturdy powder-coated steel and oak stool for kitchen counters and studio benches.", details: ["Powder-coated steel", "Solid oak seat", "Footrest ring", "Floor protectors"], date: "2026-05-22" },
  { name: "Shell Dining Chair", category: "home", sub: "Furniture", price: 8499, compare: 9999, rating: 4.4, reviews: 116, stock: 32, img: ["shellChair", "lounge"], colors: [C.black, C.white], sizes: ONE_SIZE, tags: ["furniture", "chairs", "sale"], desc: "An ergonomic moulded shell seat with a cushioned pad on solid beech legs.", details: ["Recycled polypropylene shell", "Beech legs", "Stackable in pairs", "Indoor and covered outdoor"], date: "2026-08-19" },
  { name: "Arc Floor Lamp", category: "home", sub: "Lighting", price: 11499, rating: 4.7, reviews: 68, stock: 15, img: ["floorLamp", "yellowChairRoom"], colors: [C.charcoal, C.white], sizes: ONE_SIZE, tags: ["lighting"], desc: "A slender adjustable reading lamp with a weighted marble base and a dimmable warm LED.", details: ["Adjustable head and arm", "Marble base", "Dimmable 2700K LED", "Foot switch"], date: "2026-03-17" },
  { name: "Lagoon Pendant Light", category: "home", sub: "Lighting", price: 7999, rating: 4.6, reviews: 45, stock: 18, img: ["pendantTeal", "copperPendants"], colors: [C.white, C.charcoal], sizes: ONE_SIZE, tags: ["lighting", "new"], desc: "A spun-aluminium dome pendant that throws a soft pool of light over a dining table.", details: ["Spun aluminium", "Adjustable cord drop", "E27 fitting", "Ø 38 cm"], isNew: true, date: "2026-11-22" },
  { name: "Copper Cluster Pendant", category: "home", sub: "Lighting", price: 18999, rating: 4.8, reviews: 26, stock: 6, img: ["copperPendants", "pendantTeal"], colors: [C.camel], sizes: ONE_SIZE, tags: ["lighting"], desc: "Five hand-spun copper domes at staggered heights — a sculpture that happens to give light.", details: ["Hand-spun copper", "Five adjustable drops", "Canopy included", "Professional install advised"], date: "2026-07-09" },
  { name: "Moon Stoneware Vase", category: "home", sub: "Décor", price: 2999, rating: 4.9, reviews: 142, stock: 26, img: ["moonVase", "plantVases"], colors: [C.ivory, C.stone], sizes: ONE_SIZE, tags: ["decor", "ceramics", "bestseller"], desc: "A full-bodied vase thrown on the wheel and finished in a chalky, matte moon glaze.", details: ["Hand-thrown stoneware", "Watertight glaze inside", "H 28 cm", "Each piece unique"], best: true, date: "2026-04-25" },
  { name: "Kiln Cup Set of Four", category: "home", sub: "Tableware", price: 2499, rating: 4.8, reviews: 203, stock: 41, img: ["cups", "potteryWheel"], colors: [C.sand, C.ivory], sizes: ONE_SIZE, tags: ["tableware", "ceramics"], desc: "Handleless cups with a raw clay foot and a soft speckled glaze. For espresso, tea or a little wine.", details: ["Set of four", "200ml each", "Dishwasher safe", "Made in Khurja"], date: "2026-01-30" },
  { name: "Morning Ritual Mug", category: "home", sub: "Tableware", price: 899, rating: 4.6, reviews: 327, stock: 88, img: ["mug", "cups"], colors: [C.white, C.sage], sizes: ONE_SIZE, tags: ["tableware", "gifts", "essentials"], desc: "A generous, perfectly weighted mug with a thumb-rest handle.", details: ["350ml", "Porcelain", "Microwave and dishwasher safe"], date: "2026-02-17" },
  { name: "Terrazzo Succulent Planter", category: "home", sub: "Décor", price: 1499, rating: 4.5, reviews: 96, stock: 0, img: ["succulent", "plantVases"], colors: [C.sage, C.ivory], sizes: ["Small", "Medium"], tags: ["decor", "plants"], desc: "A matte cement planter with a drainage hole and cork base, in our signature mint.", details: ["Drainage hole and saucer", "Cork base", "Ø 12 cm (Small)", "Plant not included"], date: "2026-05-05" },
  { name: "Ember Soy Candle", category: "home", sub: "Fragrance", price: 1799, compare: 2199, rating: 4.8, reviews: 412, stock: 64, img: ["candle", "bedroomNavy"], colors: [C.charcoal], sizes: ["220g", "400g"], tags: ["fragrance", "gifts", "bestseller", "sale"], desc: "Smoked cedar, amber and black tea, hand-poured into a reusable smoked-glass vessel.", details: ["Coconut-soy wax", "Cotton wick", "50-hour burn (220g)", "Phthalate-free"], best: true, date: "2026-06-30" },
  { name: "Stonewashed Linen Bedding", category: "home", sub: "Bedding", price: 9999, rating: 4.8, reviews: 189, stock: 22, img: ["rustBedding", "bedroomNavy"], colors: [C.rust, C.sand, C.sage], sizes: ["Single", "Queen", "King"], soldOut: ["Single"], tags: ["bedding", "linen", "bestseller"], desc: "Duvet cover and two pillowcases in stonewashed European flax — rumpled, breathable, better every wash.", details: ["100% European flax linen", "Stonewashed for softness", "Coconut-shell buttons", "OEKO-TEX certified"], best: true, date: "2026-03-09" },
  { name: "Cloud Down Pillow", category: "home", sub: "Bedding", price: 3499, rating: 4.7, reviews: 156, stock: 35, img: ["pillow", "bedroomWhite"], colors: [C.white], sizes: ["Standard", "King"], tags: ["bedding"], desc: "A medium-loft pillow filled with responsibly sourced down, in an organic cotton sateen shell.", details: ["RDS-certified down", "Organic sateen shell", "Medium support", "Machine washable"], date: "2026-07-24" },
  { name: "Kutch Kilim Rug", category: "home", sub: "Rugs", price: 16999, rating: 4.9, reviews: 34, stock: 5, img: ["kilim", "rugRoll"], colors: [C.terracotta, C.navy], sizes: ["120 × 180", "160 × 230", "200 × 300"], tags: ["rugs", "handmade", "new"], desc: "A flat-woven kilim in vegetable-dyed wool, made on hand looms over three weeks.", details: ["Hand-woven wool", "Vegetable dyes", "Reversible", "Fringed ends"], isNew: true, date: "2026-12-02" },
  { name: "Atlas Woven Wool Rug", category: "home", sub: "Rugs", price: 21999, compare: 25999, rating: 4.6, reviews: 27, stock: 8, img: ["rugRoll", "livingMirrors"], colors: [C.stone, C.ivory], sizes: ["160 × 230", "200 × 300"], tags: ["rugs", "sale"], desc: "A soft, tonal hand-tufted rug with a subtle distressed pattern for calm, grounded rooms.", details: ["New Zealand wool", "Hand-tufted", "Low pile", "Anti-slip backing"], date: "2026-08-03" },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const products: Product[] = defs.map((d, i) => {
  const imageKeys: ImageKey[] = [...d.img, LIFESTYLE[d.category]];
  return {
    id: `p${String(i + 1).padStart(3, "0")}`,
    slug: slugify(d.name),
    name: d.name,
    category: d.category,
    subcategory: d.sub,
    price: d.price,
    compareAtPrice: d.compare,
    rating: d.rating,
    reviewCount: d.reviews,
    stock: d.stock,
    images: imageKeys.map((k, n) => ({
      src: unsplash(k),
      alt: n === 0 ? d.name : n === 1 ? `${d.name} — alternate view` : `${d.name} styled in a lifestyle setting`,
    })),
    colors: d.colors,
    sizes: d.sizes ?? (d.category === "apparel" ? APPAREL_SIZES : d.category === "footwear" ? SHOE_SIZES : ONE_SIZE),
    soldOutSizes: d.soldOut,
    tags: d.tags,
    description: d.desc,
    materials: MATERIALS[d.category].materials,
    care: MATERIALS[d.category].care,
    details: d.details,
    isNew: d.isNew,
    isBestseller: d.best,
    createdAt: d.date,
  };
});
