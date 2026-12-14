"use client";

import { ThemeProvider, useTheme } from "next-themes";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";
import { useAccount } from "@/store/orders";
import { useAdmin } from "@/store/admin";
import { useCart } from "@/store/cart";
import { useRecent } from "@/store/recent";
import { useWishlist } from "@/store/wishlist";
import { useMediaQuery } from "@/lib/hooks";
import { SmoothScroll } from "./smooth-scroll";

function StoreHydration() {
  useEffect(() => {
    void useCart.persist.rehydrate();
    void useWishlist.persist.rehydrate();
    void useRecent.persist.rehydrate();
    void useAccount.persist.rehydrate();
    void useAdmin.persist.rehydrate();
  }, []);
  return null;
}

function ThemedToaster() {
  const { resolvedTheme } = useTheme();
  const mobile = useMediaQuery("(max-width: 767px)");
  return (
    <Toaster
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      position={mobile ? "top-center" : "bottom-center"}
      offset={24}
      toastOptions={{
        classNames: {
          toast: "!rounded-xl !border-border !bg-surface !text-foreground !font-sans !shadow-xl",
          actionButton: "!bg-foreground !text-background !rounded-full !font-semibold",
          description: "!text-muted-foreground",
        },
      }}
    />
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <StoreHydration />
      <SmoothScroll>{children}</SmoothScroll>
      <ThemedToaster />
    </ThemeProvider>
  );
}
