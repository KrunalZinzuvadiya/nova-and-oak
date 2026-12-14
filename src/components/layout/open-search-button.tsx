"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUI } from "@/store/ui";

export function OpenSearchButton({ label = "Search the store" }: { label?: string }) {
  const setSearchOpen = useUI((s) => s.setSearchOpen);
  return (
    <Button size="lg" variant="outline" onClick={() => setSearchOpen(true)}>
      <Search aria-hidden /> {label}
    </Button>
  );
}
