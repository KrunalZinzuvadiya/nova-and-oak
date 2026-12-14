import type { ReactNode } from "react";
import { StoreChrome } from "@/components/layout/store-chrome";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return <StoreChrome>{children}</StoreChrome>;
}
