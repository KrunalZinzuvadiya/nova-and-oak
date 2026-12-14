import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SplitText } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  children,
  action,
  className,
  align = "left",
  id,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", align === "center" && "items-center text-center md:flex-col md:items-center", className)}>
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
        <SplitText as="h2" id={id} text={title} className="block text-4xl leading-[1.02] md:text-6xl" />
        {children ? <div className="mt-4 text-muted-foreground">{children}</div> : null}
      </div>
      {action}
    </div>
  );
}
