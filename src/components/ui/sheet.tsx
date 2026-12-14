"use client";

import { Dialog as D } from "radix-ui";
import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { DialogOverlay } from "./dialog";

export const Sheet = D.Root;
export const SheetTrigger = D.Trigger;
export const SheetClose = D.Close;
export const SheetTitle = D.Title;
export const SheetDescription = D.Description;

export function SheetContent({
  side = "right",
  className,
  children,
  ...props
}: ComponentProps<typeof D.Content> & { side?: "left" | "right" }) {
  return (
    <D.Portal>
      <DialogOverlay />
      <D.Content
        data-lenis-prevent
        className={cn(
          "fixed inset-y-0 z-50 flex w-full max-w-md flex-col bg-surface shadow-2xl focus:outline-none",
          side === "right" ? "anim-right right-0" : "anim-left left-0",
          className,
        )}
        {...props}
      >
        {children}
      </D.Content>
    </D.Portal>
  );
}

export function SheetHeader({ title, description, className }: { title: string; description?: string; className?: string }) {
  return (
    <div className={cn("flex items-start justify-between gap-4 border-b px-6 py-5", className)}>
      <div>
        <D.Title className="font-display text-2xl">{title}</D.Title>
        {description ? <D.Description className="mt-0.5 text-sm text-muted-foreground">{description}</D.Description> : <D.Description className="sr-only">{title}</D.Description>}
      </div>
      <D.Close className="grid size-9 shrink-0 place-items-center rounded-full transition hover:bg-muted">
        <X className="size-4" aria-hidden />
        <span className="sr-only">Close</span>
      </D.Close>
    </div>
  );
}
