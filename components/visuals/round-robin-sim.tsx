"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PROCS = [
  { name: "P1", at: 0, bt: 5 },
  { name: "P2", at: 1, bt: 3 },
  { name: "P3", at: 2, bt: 1 }
];

const QUANTA = [1, 2, 3, 5];

interface Slice {
  name: string;
  start: number;
  end: number;
  left: Record<string, number>;
  done: boolean;
  queue: string[];
}

// A process that arrives at the same moment a quantum ends is placed
// in the queue BEFORE the process that was just preempted.
function simulate(q: number): Slice[] {
  const left: Record<string, number> = {};
  PROCS.forEach(p => (left[p.name] = p.bt));
  const queue: string[] = [];
  const slices: Slice[] = [];
  let next = 0;
  let t = 0;

  const admit = (upTo: number) => {
    while (next < PROCS.length && PROCS[next].at <= upTo) {
      queue.push(PROCS[next].name);
      next++;
    }
  };

  admit(0);
  while (queue.length > 0 || next < PROCS.length) {
    if (queue.length === 0) {
      t = PROCS[next].at;
      admit(t);
    }
    const name = queue.shift() as string;
    const run = Math.min(q, left[name]);
    const start = t;
    t += run;
    left[name] -= run;
    admit(t);
    const done = left[name] === 0;
    if (!done) queue.push(name);
    slices.push({
      name,
      start,
      end: t,
      left: { ...left },
      done,
      queue: [...queue]
    });
  }
  return slices;
}

const SIMS: Record<number, Slice[]> = Object.fromEntries(
  QUANTA.map(q => [q, simulate(q)])
);

const TOTAL = PROCS.reduce((sum, p) => sum + p.bt, 0);

const COLORS: Record<string, string> = {
  P1: "bg-sky-500/20 border-sky-500/50",
  P2: "bg-emerald-500/20 border-emerald-500/50",
  P3: "bg-amber-500/20 border-amber-500/50"
};

export function RoundRobinSim() {
  const [q, setQ] = useState(2);
  const [step, setStep] = useState(0);

  const slices = SIMS[q];
  const shown = slices.slice(0, step);
  const lastStep = slices.length;
  const isLast = step === lastStep;

  const queueNow = step === 0 ? [PROCS[0].name] : slices[step - 1].queue;
  const leftOf = (name: string, bt: number) =>
    step === 0 ? bt : slices[step - 1].left[name];

  const rows = PROCS.map(p => {
    const mine = shown.filter(s => s.name === p.name);
    const first = mine.length ? mine[0].start : null;
    const fin = mine.find(s => s.done);
    const ct = fin ? fin.end : null;
    const tat = ct !== null ? ct - p.at : null;
    return {
      ...p,
      left: leftOf(p.name, p.bt),
      ct,
      tat,
      wt: tat !== null ? tat - p.bt : null,
      rt: first !== null ? first - p.at : null
    };
  });

  const avg = (key: "wt" | "rt") =>
    (rows.reduce((sum, r) => sum + (r[key] ?? 0), 0) / rows.length).toFixed(2);

  let switches = 0;
  for (let i = 1; i < slices.length; i++) {
    if (slices[i].name !== slices[i - 1].name) switches++;
  }

  const labels = Array.from(new Set(shown.flatMap(s => [s.start, s.end])));

  let text: string;
  if (step === 0) {
    text = `Time quantum q = ${q}. P1 is in the queue, and P2 and P3 will arrive at times 1 and 2. Each process runs for at most ${q} unit${q > 1 ? "s" : ""}, then goes to the back of the queue. Press Next step.`;
  } else {
    const s = slices[step - 1];
    const left = s.left[s.name];
    text = `${s.name} runs from ${s.start} to ${s.end}. ${
      s.done
        ? `${s.name} finishes (CT = ${s.end}).`
        : `It has ${left} unit${left > 1 ? "s" : ""} left, so it goes to the back of the queue.`
    }`;
    if (isLast) {
      text += ` All done. Average WT = ${avg("wt")}, average RT = ${avg("rt")}, context switches = ${switches}.`;
    }
  }

  function pick(value: number) {
    setQ(value);
    setStep(0);
  }

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center gap-2" role="tablist">
        <span className="text-muted-foreground mr-1 text-sm">Time quantum</span>
        {QUANTA.map(value => (
          <Button
            key={value}
            role="tab"
            aria-selected={value === q}
            size="sm"
            variant={value === q ? "default" : "outline"}
            onClick={() => pick(value)}>
            q = {value}
          </Button>
        ))}
      </div>

      <p className="mb-2 text-sm font-semibold">Gantt chart</p>
      <div className="bg-muted/30 flex h-12 overflow-hidden border">
        {shown.map((s, i) => (
          <div
            key={`${s.name}-${i}`}
            style={{ width: `${((s.end - s.start) / TOTAL) * 100}%` }}
            className={cn(
              "flex items-center justify-center overflow-hidden border-r text-xs font-semibold sm:text-sm",
              COLORS[s.name],
              i === step - 1 && "ring-primary ring-2 ring-inset"
            )}>
            {s.name}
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

      <p className="text-muted-foreground mt-3 mb-2 text-xs font-medium">
        Ready queue (front to back)
      </p>
      <div className="bg-muted/30 flex flex-wrap items-center gap-2 rounded-lg border-2 p-2">
        {queueNow.length > 0 ? (
          queueNow.map((n, i) => (
            <span
              key={`${n}-${i}`}
              className="bg-background rounded-md border px-2.5 py-1 text-sm">
              {n}
            </span>
          ))
        ) : (
          <span className="text-muted-foreground px-1 text-sm">Empty</span>
        )}
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-muted-foreground border-b text-left">
              {["Process", "AT", "BT", "Left", "CT", "TAT", "WT", "RT"].map(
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
                <td className="px-2 py-1.5">{r.left}</td>
                <td className="px-2 py-1.5">{r.ct ?? "-"}</td>
                <td className="px-2 py-1.5">{r.tat ?? "-"}</td>
                <td className="px-2 py-1.5">{r.wt ?? "-"}</td>
                <td className="px-2 py-1.5">{r.rt ?? "-"}</td>
              </tr>
            ))}
            {isLast && (
              <tr className="font-medium tabular-nums">
                <td className="px-2 py-1.5" colSpan={6}>
                  Average
                </td>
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
          Step {step + 1} of {lastStep + 1}
        </p>
        <p className="font-medium">{text}</p>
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
