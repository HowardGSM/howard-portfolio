import * as React from "react";
import { cn } from "@/lib/utils";

function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-border bg-surface-raised px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted",
        className
      )}
      {...props}
    />
  );
}

export { Badge };
