/**
 * ─────────────────────────────────────────────────────────────
 *  BRAND CONFIG — the single place to rebrand the whole store.
 *  Change name, copy, colours, currency and commerce rules here.
 *  Fonts live in src/lib/fonts.ts (next/font needs static calls).
 * ─────────────────────────────────────────────────────────────
 */

export type CurrencyConfig = {
  /** ISO 4217 code */
  code: string;
  /** Intl locale used for number formatting */
  locale: string;
  /** Multiplier applied to catalogue prices (catalogue is stored in INR). */
  rate: number;
};

const currencies = {
  INR: { code: "INR", locale: "en-IN", rate: 1 },
  USD: { code: "USD", locale: "en-US", rate: 0.012 },
  EUR: { code: "EUR", locale: "de-DE", rate: 0.011 },
} satisfies Record<string, CurrencyConfig>;

/** Colour tokens. Any CSS colour string works (hex, oklch, rgb). */
type Palette = {
  background: string;
  surface: string;
  foreground: string;
  muted: string;
  mutedForeground: string;
  border: string;
  accent: string;
  accentForeground: string;
  secondary: string;
  success: string;
  danger: string;
};

export const brand = {
  name: "Nova & Oak",
  shortName: "N&O",
  /** Two-word wordmark rendered by <Logo />; the ampersand gets the accent colour. */
  wordmark: { left: "Nova", joiner: "&", right: "Oak" },
  tagline: "Crafted for the way you live.",
  description:
    "Nova & Oak is a modern lifestyle store for considered fashion, footwear, accessories and home décor — made in small runs from natural materials.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nova-and-oak.vercel.app",
  locale: "en_IN",
  email: "hello@novaandoak.example",
  phone: "+91 80 4000 1234",
  address: "12 Indiranagar Double Road, Bengaluru 560038",
  established: 2019,

  currency: currencies.INR as CurrencyConfig,

  commerce: {
    freeShippingThreshold: 4999,
    shippingFee: 249,
    taxRate: 0.18,
    taxLabel: "GST (18%)",
    returnDays: 30,
    coupons: { SAVE10: 0.1 } as Record<string, number>,
    /** End of the "limited-time deal" countdown, in hours from first visit of the day. */
    dealHours: 54,
  },

  colors: {
    light: {
      background: "#f5f1ea",
      surface: "#fbf9f5",
      foreground: "#1e1c1a",
      muted: "#ebe4d9",
      mutedForeground: "#6b645b",
      border: "#ddd4c6",
      accent: "#a94f2b",
      accentForeground: "#fbf9f5",
      secondary: "#4b5a3c",
      success: "#3f6b45",
      danger: "#b23a2e",
    } satisfies Palette,
    dark: {
      background: "#131211",
      surface: "#1b1a18",
      foreground: "#ede6db",
      muted: "#26241f",
      mutedForeground: "#a39a8d",
      border: "#34312c",
      accent: "#d9784f",
      accentForeground: "#131211",
      secondary: "#9db083",
      success: "#7fb487",
      danger: "#e07062",
    } satisfies Palette,
  },

  /** Marquee strip. "Free shipping over …" is prepended automatically from commerce settings. */
  promises: [
    "30-day easy returns",
    "Made in small batches",
    "Natural & traceable materials",
    "Carbon-neutral delivery",
    "Pay on delivery available",
  ],

  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],

  instagramHandle: "@novaandoak",
} as const;

export const currencyPresets = currencies;
export type Brand = typeof brand;
