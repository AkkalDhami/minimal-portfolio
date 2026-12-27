"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PROCS = [
  { name: "P1", at: 0, bt: 7, pri: 3 },
  { name: "P2", at: 2, bt: 4, pri: 1 },
  { name: "P3", at: 4, bt: 1, pri: 4 },
  { name: "P4", at: 5, bt: 4, pri: 2 }
];

interface Block {
  name: string;
  start: number;
  end: number;
}

const ALGOS: { label: string; blocks: Block[]; note: string }[] = [
  {
    label: "FCFS",
    blocks: [
      { name: "P1", start: 0, end: 7 },
      { name: "P2", start: 7, end: 11 },
      { name: "P3", start: 11, end: 12 },
      { name: "P4", start: 12, end: 16 }
    ],
    note: "Runs in arrival order. P3 needs only 1 unit but waits 7: the convoy effect."
  },
  {
    label: "SJF",
    blocks: [
      { name: "P1", start: 0, end: 7 },
      { name: "P3", start: 7, end: 8 },
      { name: "P2", start: 8, end: 12 },
      { name: "P4", start: 12, end: 16 }
    ],
    note: "At time 7 the shortest ready job (P3) goes first. P2 and P4 tie, so the earlier arrival wins. Much better than FCFS, but it needs to know burst times in advance."
  },
  {
    label: "SRTF",
    blocks: [
      { name: "P1", start: 0, end: 2 },
      { name: "P2", start: 2, end: 4 },
      { name: "P3", start: 4, end: 5 },
      { name: "P2", start: 5, end: 7 },
      { name: "P4", start: 7, end: 11 },
      { name: "P1", start: 11, end: 16 }
    ],
    note: "Preemptive SJF. P2 preempts P1 at time 2, and P3 preempts P2 at time 4. It has the lowest average waiting time, but P1 (the longest job) waits the most."
  },
  {
    label: "Priority",
    blocks: [
      { name: "P1", start: 0, end: 7 },
      { name: "P2", start: 7, end: 11 },
      { name: "P4", start: 11, end: 15 },
      { name: "P3", start: 15, end: 16 }
    ],
    note: "Highest priority first (lower number = higher priority). P1 runs first only because it arrived alone. P3 has the lowest priority, so it waits the longest."
  },
  {
    label: "Priority (preemptive)",
    blocks: [
      { name: "P1", start: 0, end: 2 },
      { name: "P2", start: 2, end: 6 },
      { name: "P4", start: 6, end: 10 },
      { name: "P1", start: 10, end: 15 },
      { name: "P3", start: 15, end: 16 }
    ],
    note: "P2 (priority 1) arrives at time 2 and preempts P1. P3 (priority 4) still runs last, so it could starve if more important jobs kept arriving."
  }
];

const TOTAL = 16;

const COLORS: Record<string, string> = {
  P1: "bg-sky-500/20 border-sky-500/50",
  P2: "bg-emerald-500/20 border-emerald-500/50",
  P3: "bg-amber-500/20 border-amber-500/50",
  P4: "bg-rose-500/20 border-rose-500/50"
};

function metrics(blocks: Block[]) {
  return PROCS.map(p => {
    const mine = blocks.filter(b => b.name === p.name);
    const first = Math.min(...mine.map(b => b.start));
    const ct = Math.max(...mine.map(b => b.end));
    const tat = ct - p.at;
    return { ...p, ct, tat, wt: tat - p.bt, rt: first - p.at };
  });
}

const avg = (rows: ReturnType<typeof metrics>, key: "tat" | "wt" | "rt") =>
  rows.reduce((sum, r) => sum + r[key], 0) / rows.length;

const ALL_AVG_WT = ALGOS.map(a => avg(metrics(a.blocks), "wt"));

export function AlgorithmCompare() {
  const [idx, setIdx] = useState(0);
  const algo = ALGOS[idx];
  const rows = metrics(algo.blocks);
  const labels = Array.from(
    new Set(algo.blocks.flatMap(b => [b.start, b.end]))
  );

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {ALGOS.map((a, i) => (
          <Button
            key={a.label}
            role="tab"
            aria-selected={i === idx}
            size="sm"
            variant={i === idx ? "default" : "outline"}
            onClick={() => setIdx(i)}>
            {a.label}
          </Button>
        ))}
      </div>

      <p className="mb-2 text-sm font-semibold">Gantt chart</p>
      <div className="bg-muted/30 flex h-12 overflow-hidden rounded-lg border">
        {algo.blocks.map((b, i) => (
          <div
            key={`${b.name}-${i}`}
            style={{ width: `${((b.end - b.start) / TOTAL) * 100}%` }}
            className={cn(
              "flex items-center justify-center overflow-hidden border-r text-xs font-semibold sm:text-sm",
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

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-115 border-collapse text-sm">
          <thead>
            <tr className="text-muted-foreground border-b text-left">
              {["Process", "AT", "BT", "Pri", "CT", "TAT", "WT", "RT"].map(
                h => (
                  <th key={h} className="px-2 py-1.5 font-medium">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.name} className="border-b tabular-nums">
                <td className="px-2 py-1.5 font-medium">{r.name}</td>
                <td className="px-2 py-1.5">{r.at}</td>
                <td className="px-2 py-1.5">{r.bt}</td>
                <td className="px-2 py-1.5">{r.pri}</td>
                <td className="px-2 py-1.5">{r.ct}</td>
                <td className="px-2 py-1.5">{r.tat}</td>
                <td className="px-2 py-1.5">{r.wt}</td>
                <td className="px-2 py-1.5">{r.rt}</td>
              </tr>
            ))}
            <tr className="font-medium tabular-nums">
              <td className="px-2 py-1.5" colSpan={5}>
                Average
              </td>
              <td className="px-2 py-1.5">{avg(rows, "tat").toFixed(2)}</td>
              <td className="px-2 py-1.5">{avg(rows, "wt").toFixed(2)}</td>
              <td className="px-2 py-1.5">{avg(rows, "rt").toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-muted-foreground mt-1 text-xs">
        Pri is used only by priority scheduling. A lower number means a higher
        priority.
      </p>

      <div
        className="bg-muted/50 mt-4 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-sm font-medium">{algo.note}</p>
        <p className="text-muted-foreground mt-4 mb-1 text-xs">
          Average waiting time of all five on this workload
        </p>
        <div className="flex flex-wrap gap-2 text-sm">
          {ALGOS.map((a, i) => (
            <span
              key={a.label}
              className={cn(
                "rounded-md border px-2.5 py-1 tabular-nums",
                i === idx
                  ? "border-primary bg-primary/10 font-semibold"
                  : "bg-background"
              )}>
              {a.label}: {ALL_AVG_WT[i].toFixed(2)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
