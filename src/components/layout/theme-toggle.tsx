"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn("group relative grid size-10 place-items-center overflow-hidden rounded-full transition hover:bg-foreground/10", className)}
      aria-label="Toggle dark mode"
    >
      <Sun className="size-[18px] transition-transform duration-500 ease-out-expo group-hover:rotate-45 dark:hidden" aria-hidden />
      <Moon className="hidden size-[18px] transition-transform duration-500 ease-out-expo group-hover:-rotate-12 dark:block" aria-hidden />
    </button>
  );
}
