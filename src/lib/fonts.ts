import { Fraunces, Manrope } from "next/font/google";

/** Display serif — swap here to rebrand typography. */
export const fontDisplay = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif-brand",
  display: "swap",
  axes: ["SOFT", "opsz"],
});

/** UI sans. */
export const fontSans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans-brand",
  display: "swap",
});
