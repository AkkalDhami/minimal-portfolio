import { cn } from "@/lib/utils";

const STYLES = {
  core: {
    label: "Core",
    hint: "Part of the 3-month core plan",
    badge:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/15"
  },
  later: {
    label: "Later",
    hint: "Study after the core plan",
    badge:
      "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/15"
  }
} as const;

export function ModuleBadge({
  isCore,
  className
}: {
  isCore: boolean;
  className?: string;
}) {
  const style = isCore ? STYLES.core : STYLES.later;

  return (
    <span
      title={style.hint}
      aria-label={style.hint}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
        style.badge,
        className
      )}>
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-current"
      />
      {style.label}
    </span>
  );
}
