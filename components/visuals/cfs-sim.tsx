"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Linux weights for a few nice values (nice 0 = 1024).
const WEIGHT: Record<number, number> = { 0: 1024, 5: 335, 10: 110, 19: 15 };
const NICE_OPTIONS = [0, 5, 10, 19];
const SLICE_MS = 6;
const STEPS = 12;
const NICE0_WEIGHT = 1024;

interface TaskState {
  name: string;
  nice: number;
  weight: number;
  vr: number;
  cpu: number;
}

interface Snap {
  tasks: TaskState[];
  picked: string | null;
  vrBefore: number;
  inc: number;
}

function simulate(niceC: number): Snap[] {
  const tasks: TaskState[] = [
    { name: "A", nice: 0 },
    { name: "B", nice: 0 },
    { name: "C", nice: niceC }
  ].map(t => ({ ...t, weight: WEIGHT[t.nice], vr: 0, cpu: 0 }));

  const copy = () => tasks.map(t => ({ ...t }));
  const snaps: Snap[] = [{ tasks: copy(), picked: null, vrBefore: 0, inc: 0 }];

  for (let i = 0; i < STEPS; i++) {
    // The task with the smallest vruntime runs next (ties: first in the list).
    const pick = tasks.reduce(
      (best, t) => (t.vr < best.vr ? t : best),
      tasks[0]
    );
    const vrBefore = pick.vr;
    const inc = (SLICE_MS * NICE0_WEIGHT) / pick.weight;
    pick.vr += inc;
    pick.cpu += SLICE_MS;
    snaps.push({ tasks: copy(), picked: pick.name, vrBefore, inc });
  }
  return snaps;
}

const SIMS: Record<number, Snap[]> = Object.fromEntries(
  NICE_OPTIONS.map(n => [n, simulate(n)])
);

export function CfsSim() {
  const [niceC, setNiceC] = useState(5);
  const [step, setStep] = useState(0);

  const snaps = SIMS[niceC];
  const snap = snaps[step];
  const isLast = step === snaps.length - 1;

  const maxVr = Math.max(1, ...snap.tasks.map(t => t.vr));
  const order = [...snap.tasks].sort((a, b) => a.vr - b.vr);
  const totalCpu = snap.tasks.reduce((s, t) => s + t.cpu, 0);
  const totalWeight = snap.tasks.reduce((s, t) => s + t.weight, 0);

  let text: string;
  if (step === 0) {
    text = `Three CPU-bound tasks start with vruntime 0. A and B have nice 0 (weight 1024). C has nice ${niceC} (weight ${WEIGHT[niceC]}). Each step, the scheduler runs the task with the smallest vruntime for ${SLICE_MS} ms.`;
  } else {
    const picked = snap.tasks.find(t => t.name === snap.picked) as TaskState;
    text = `Step ${step}: ${snap.picked} had the smallest vruntime (${snap.vrBefore.toFixed(1)}), so it ran for ${SLICE_MS} ms. Its vruntime grew by ${snap.inc.toFixed(1)} (${SLICE_MS} ms x 1024 / ${picked.weight}).`;
  }
  if (isLast) {
    const parts = snap.tasks.map(
      t =>
        `${t.name} ${((t.cpu / totalCpu) * 100).toFixed(0)}% (fair share by weight: ${((t.weight / totalWeight) * 100).toFixed(0)}%)`
    );
    text += ` After ${STEPS} steps the CPU time is ${parts.join(", ")}.`;
  }

  function pick(n: number) {
    setNiceC(n);
    setStep(0);
  }

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center gap-2" role="tablist">
        <span className="text-muted-foreground mr-1 text-sm">
          Nice value of task C
        </span>
        {NICE_OPTIONS.map(n => (
          <Button
            key={n}
            role="tab"
            aria-selected={n === niceC}
            size="sm"
            variant={n === niceC ? "default" : "outline"}
            onClick={() => pick(n)}>
            {n}
          </Button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {snap.tasks.map(t => (
          <div
            key={t.name}
            className={cn(
              "rounded-lg border-2 p-3 transition-colors",
              t.name === snap.picked
                ? "border-primary bg-primary/10"
                : "border-border bg-muted/30"
            )}>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-semibold">
                Task {t.name}{" "}
                <span className="text-muted-foreground font-normal">
                  nice {t.nice}, weight {t.weight}
                </span>
              </span>
              <span className="text-muted-foreground tabular-nums">
                CPU time {t.cpu} ms
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-muted h-3 flex-1 overflow-hidden rounded-full border">
                <div
                  className="bg-primary/70 h-full"
                  style={{ width: `${(t.vr / maxVr) * 100}%` }}
                />
              </div>
              <span className="w-24 text-right text-sm tabular-nums">
                vruntime {t.vr.toFixed(1)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="text-muted-foreground mt-4 mb-2 text-xs font-medium">
        Run queue order (smallest vruntime first, so the leftmost runs next)
      </p>
      <div className="bg-muted/30 flex flex-wrap items-center gap-2 rounded-lg border-2 p-2">
        {order.map((t, i) => (
          <span
            key={t.name}
            className={cn(
              "rounded-md border px-2.5 py-1 text-sm tabular-nums",
              i === 0
                ? "border-primary bg-primary/10 font-semibold"
                : "bg-background"
            )}>
            {t.name} ({t.vr.toFixed(1)}){i === 0 && " - next"}
          </span>
        ))}
      </div>

      <div
        className="bg-muted/50 mt-4 min-h-27.5 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-muted-foreground mb-1 text-sm">
          Step {step + 1} of {snaps.length}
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
