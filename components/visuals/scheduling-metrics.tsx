"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PROCS = [
  { name: "P1", at: 0, bt: 6 },
  { name: "P2", at: 1, bt: 3 },
  { name: "P3", at: 2, bt: 1 }
];

// First come, first served: run in arrival order.
const RUNS = (() => {
  let t = 0;
  return PROCS.map(p => {
    const start = Math.max(t, p.at);
    const end = start + p.bt;
    t = end;
    return {
      ...p,
      start,
      end,
      ct: end,
      tat: end - p.at,
      wt: end - p.at - p.bt,
      rt: start - p.at
    };
  });
})();

const TOTAL = RUNS[RUNS.length - 1].end;
const LAST_STEP = RUNS.length + 1;

const COLORS = [
  "bg-sky-500/20 border-sky-500/50",
  "bg-emerald-500/20 border-emerald-500/50",
  "bg-amber-500/20 border-amber-500/50"
];

const avg = (key: "tat" | "wt" | "rt") =>
  (RUNS.reduce((sum, r) => sum + r[key], 0) / RUNS.length).toFixed(2);

function caption(step: number) {
  if (step === 0) {
    return "Three processes arrive. The CPU runs them in the order they arrived (FCFS, first come first served). Press Next step to run them one by one.";
  }
  if (step <= RUNS.length) {
    const r = RUNS[step - 1];
    return `${r.name} runs from ${r.start} to ${r.end}. CT = ${r.ct}. TAT = CT - AT = ${r.ct} - ${r.at} = ${r.tat}. WT = TAT - BT = ${r.tat} - ${r.bt} = ${r.wt}. RT = first run - AT = ${r.start} - ${r.at} = ${r.rt}.`;
  }
  return `Averages: TAT = ${avg("tat")}, WT = ${avg("wt")}, RT = ${avg("rt")}. P3 needs only 1 unit, but it waits 7 units behind longer jobs. Other scheduling algorithms try to improve this.`;
}

export function SchedulingMetrics() {
  const [step, setStep] = useState(0);
  const done = Math.min(step, RUNS.length);
  const isLast = step === LAST_STEP;

  const labels: number[] = [];
  for (let i = 0; i < done; i++) labels.push(RUNS[i].start);
  if (done > 0) labels.push(RUNS[done - 1].end);

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <p className="mb-2 text-sm font-semibold">Gantt chart</p>
      <div className="bg-muted/30 flex h-12 overflow-hidden rounded-lg border">
        {RUNS.slice(0, done).map((r, i) => (
          <div
            key={r.name}
            style={{ width: `${((r.end - r.start) / TOTAL) * 100}%` }}
            className={cn(
              "flex items-center justify-center border-r text-sm font-semibold",
              COLORS[i],
              step === i + 1 && "ring-primary ring-2 ring-inset"
            )}>
            {r.name}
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
        <table className="w-full min-w-105 border-collapse text-sm">
          <thead>
            <tr className="text-muted-foreground border-b text-left">
              {["Process", "AT", "BT", "CT", "TAT", "WT", "RT"].map(h => (
                <th key={h} className="px-2 py-1.5 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RUNS.map((r, i) => {
              const finished = i < done;
              const current = step === i + 1;
              return (
                <tr
                  key={r.name}
                  className={cn(
                    "border-b tabular-nums",
                    current && "bg-primary/10"
                  )}>
                  <td className="px-2 py-1.5 font-medium">{r.name}</td>
                  <td className="px-2 py-1.5">{r.at}</td>
                  <td className="px-2 py-1.5">{r.bt}</td>
                  <td className="px-2 py-1.5">{finished ? r.ct : "-"}</td>
                  <td className="px-2 py-1.5">{finished ? r.tat : "-"}</td>
                  <td className="px-2 py-1.5">{finished ? r.wt : "-"}</td>
                  <td className="px-2 py-1.5">{finished ? r.rt : "-"}</td>
                </tr>
              );
            })}
            {isLast && (
              <tr className="font-medium tabular-nums">
                <td className="px-2 py-1.5" colSpan={4}>
                  Average
                </td>
                <td className="px-2 py-1.5">{avg("tat")}</td>
                <td className="px-2 py-1.5">{avg("wt")}</td>
                <td className="px-2 py-1.5">{avg("rt")}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div
        className="bg-muted/50 mt-4 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-muted-foreground mb-1 text-sm">
          Step {step + 1} of {LAST_STEP + 1}
        </p>
        <p className="font-medium">{caption(step)}</p>
      </div>

      <div className="mt-4 flex items-center gap-2">
        {isLast ? (
          <Button size="sm" variant="outline" onClick={() => setStep(0)}>
            Replay
          </Button>
        ) : (
          <Button size="sm" onClick={() => setStep(step + 1)}>
            Next step
          </Button>
        )}
        <Button
          size="sm"
          variant="outline"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}>
          Back
        </Button>
      </div>
    </div>
  );
}
