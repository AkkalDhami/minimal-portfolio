import React from "react";
import { cn } from "@/lib/utils";

export default function Code({
  children,
  className,
  ...props
}: React.ComponentProps<"code">) {
  return (
    <code
      {...props}
      className={cn(
        "bg-muted font-code text-accent-foreground rounded-md border border-neutral-500/10 px-2 py-0.5",
        className
      )}>
      {children}
    </code>
  );
}
