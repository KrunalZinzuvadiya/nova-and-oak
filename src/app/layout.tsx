import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { BrandStyles } from "@/components/layout/brand-styles";
import { Providers } from "@/components/layout/providers";
import { brand } from "@/config/brand";
import { fontDisplay, fontSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { default: `${brand.name} — ${brand.tagline}`, template: `%s · ${brand.name}` },
  description: brand.description,
  applicationName: brand.name,
  keywords: ["lifestyle store", "sustainable fashion", "home décor", "footwear", "accessories", brand.name],
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: brand.locale,
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.description,
  },
  twitter: { card: "summary_large_image", title: brand.name, description: brand.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: brand.colors.light.background },
    { media: "(prefers-color-scheme: dark)", color: brand.colors.dark.background },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fontDisplay.variable} ${fontSans.variable}`}>
      <head>
        <BrandStyles />
      </head>
      <body className="grain min-h-dvh antialiased">
        <a href="#main" className="sr-only z-[100] rounded-full bg-foreground px-5 py-3 text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
