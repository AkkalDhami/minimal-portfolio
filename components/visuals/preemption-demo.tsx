"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Mode = "non" | "pre";

interface Block {
  name: "P1" | "P2";
  start: number;
  end: number;
}

const TOTAL = 10;
const P2_ARRIVES = 1;

const MODES: Record<
  Mode,
  {
    label: string;
    blocks: Block[];
    p1Done: number;
    p2Wait: number;
    avgWait: string;
    switches: number;
    text: string;
  }
> = {
  non: {
    label: "Non-preemptive",
    blocks: [
      { name: "P1", start: 0, end: 8 },
      { name: "P2", start: 8, end: 10 }
    ],
    p1Done: 8,
    p2Wait: 7,
    avgWait: "3.5",
    switches: 1,
    text: "P1 keeps the CPU until it finishes. P2 is short (2 units) but must wait 7 units. It is simple and has few context switches, but one long job blocks everyone behind it."
  },
  pre: {
    label: "Preemptive",
    blocks: [
      { name: "P1", start: 0, end: 1 },
      { name: "P2", start: 1, end: 3 },
      { name: "P1", start: 3, end: 10 }
    ],
    p1Done: 10,
    p2Wait: 0,
    avgWait: "1.0",
    switches: 2,
    text: "When P2 arrives at time 1, the OS takes the CPU away from P1 and runs P2 at once. P2 does not wait at all, and the average wait is much lower. The cost: P1 finishes later, and there are more context switches."
  }
};

const COLORS = {
  P1: "bg-sky-500/20 border-sky-500/50",
  P2: "bg-emerald-500/20 border-emerald-500/50"
};

export function PreemptionDemo() {
  const [mode, setMode] = useState<Mode>("non");
  const m = MODES[mode];

  const labels = Array.from(new Set(m.blocks.flatMap(b => [b.start, b.end])));

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <p className="text-muted-foreground mb-3 text-sm">
        P1 arrives at time 0 and needs 8 units. P2 arrives at time 1 and needs 2
        units.
      </p>

      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {(Object.keys(MODES) as Mode[]).map(key => (
          <Button
            key={key}
            role="tab"
            aria-selected={mode === key}
            size="sm"
            variant={mode === key ? "default" : "outline"}
            onClick={() => setMode(key)}>
            {MODES[key].label}
          </Button>
        ))}
      </div>

      <div className="text-muted-foreground relative h-5 text-xs">
        <span
          style={{ left: `${(P2_ARRIVES / TOTAL) * 100}%` }}
          className="absolute -translate-x-1/2 whitespace-nowrap">
          P2 arrives
        </span>
      </div>

      <div className="bg-muted/30 flex h-12 overflow-hidden rounded-lg border">
        {m.blocks.map((b, i) => (
          <div
            key={`${b.name}-${i}`}
            style={{ width: `${((b.end - b.start) / TOTAL) * 100}%` }}
            className={cn(
              "flex items-center justify-center border-r text-sm font-semibold",
              COLORS[b.name]
            )}>
            {b.name}
          </div>
        ))}
      </div>
      <div className="text-muted-foreground relative mt-1 h-5 text-xs tabular-nums">
        {labels.map(t => (
          <span
            key={t}
            style={{ left: `${(t / TOTAL) * 100}%` }}
            className={cn(
              "absolute",
              t === 0
                ? ""
                : t === TOTAL
                  ? "-translate-x-full"
                  : "-translate-x-1/2"
            )}>
            {t}
          </span>
        ))}
      </div>

      <div
        className="bg-muted/50 mt-4 rounded-lg border p-4"
        aria-live="polite">
        <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-muted-foreground">P2 waiting time</dt>
            <dd className="font-medium tabular-nums">{m.p2Wait}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">P1 finishes at</dt>
            <dd className="font-medium tabular-nums">{m.p1Done}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Average waiting time</dt>
            <dd className="font-medium tabular-nums">{m.avgWait}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Context switches</dt>
            <dd className="font-medium tabular-nums">{m.switches}</dd>
          </div>
        </dl>
        <p className="mt-3 text-sm font-medium">{m.text}</p>
      </div>
    </div>
  );
}
