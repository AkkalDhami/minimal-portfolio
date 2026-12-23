"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SLICES = [
  { label: "50 µs", us: 50 },
  { label: "100 µs", us: 100 },
  { label: "1 ms", us: 1_000 },
  { label: "10 ms", us: 10_000 },
  { label: "100 ms", us: 100_000 }
];

const SWITCH_US = 10;
const PROCESSES = 10;

function fmt(us: number) {
  if (us >= 1_000_000) return `${(us / 1_000_000).toFixed(1)} s`;
  if (us >= 1_000) return `${(us / 1_000).toFixed(us >= 100_000 ? 0 : 1)} ms`;
  return `${Math.round(us)} µs`;
}

export function TimeSliceTradeoff() {
  const [i, setI] = useState(2);
  const slice = SLICES[i].us;

  const overhead = (SWITCH_US / (slice + SWITCH_US)) * 100;
  const wait = (PROCESSES - 1) * (slice + SWITCH_US);

  let verdict =
    "A good balance: little time is wasted, and every process gets its turn quickly.";
  let tone = "text-emerald-700 dark:text-emerald-300";
  if (overhead > 5) {
    verdict =
      "Too many switches. A large part of the CPU time is wasted on switching.";
    tone = "text-rose-700 dark:text-rose-300";
  } else if (wait > 500_000) {
    verdict =
      "The switching cost is tiny, but a process may wait too long for its turn. The system feels slow.";
    tone = "text-amber-700 dark:text-amber-300";
  }

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <p className="text-muted-foreground mb-3 text-sm">
        Assume one context switch costs {SWITCH_US} µs and {PROCESSES} processes
        are ready. Pick a time slice.
      </p>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Time slice">
        {SLICES.map((s, idx) => (
          <Button
            key={s.label}
            size="sm"
            variant={idx === i ? "default" : "outline"}
            aria-pressed={idx === i}
            onClick={() => setI(idx)}>
            {s.label}
          </Button>
        ))}
      </div>

      <div className="mt-5">
        <div className="mb-1 flex justify-between text-sm">
          <span>
            Useful work {(100 - overhead).toFixed(overhead < 1 ? 2 : 1)}%
          </span>
          <span className="text-muted-foreground">
            Wasted on switching {overhead.toFixed(overhead < 1 ? 2 : 1)}%
          </span>
        </div>
        <div className="bg-muted flex h-3 overflow-hidden rounded-full border">
          <div
            className="bg-emerald-500/70"
            style={{ width: `${100 - overhead}%` }}
          />
          <div
            className="min-w-0.5 bg-rose-500/70"
            style={{ width: `${overhead}%` }}
          />
        </div>
      </div>

      <div
        className="bg-muted/50 mt-5 rounded-lg border p-4"
        aria-live="polite">
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Overhead per slice</dt>
            <dd className="font-medium">
              {SWITCH_US} µs of {fmt(slice + SWITCH_US)}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Longest wait for a turn</dt>
            <dd className="font-medium">about {fmt(wait)}</dd>
          </div>
        </dl>
        <p className={cn("mt-3 text-sm font-medium", tone)}>{verdict}</p>
      </div>
    </div>
  );
}
