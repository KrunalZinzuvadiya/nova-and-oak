import type { ReactNode } from "react";
import { BottomNav } from "./bottom-nav";
import { FlyLayer } from "./fly-layer";
import { Footer } from "./footer";
import { Header } from "./header";
import { Overlays } from "./overlays";

/** Storefront chrome shared by the (store) layout and the 404 page. */
export function StoreChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="min-h-[70vh]">
        {children}
      </main>
      <Footer />
      <BottomNav />
      <Overlays />
      <FlyLayer />
    </>
  );
}
