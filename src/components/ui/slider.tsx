"use client";

import { Slider as S } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Slider({ className, thumbLabels = [], ...props }: ComponentProps<typeof S.Root> & { thumbLabels?: string[] }) {
  const count = (props.value ?? props.defaultValue ?? [0]).length;
  return (
    <S.Root className={cn("relative flex h-6 w-full touch-none select-none items-center", className)} {...props}>
      <S.Track className="relative h-[3px] grow overflow-hidden rounded-full bg-border">
        <S.Range className="absolute h-full bg-foreground" />
      </S.Track>
      {Array.from({ length: count }, (_, i) => (
        <S.Thumb
          key={i}
          aria-label={thumbLabels[i]}
          className="block size-5 rounded-full border-2 border-foreground bg-surface shadow transition-transform hover:scale-110 focus-visible:scale-110"
        />
      ))}
    </S.Root>
  );
}
