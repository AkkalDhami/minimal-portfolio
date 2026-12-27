"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TICKS = 12;

interface Job {
  name: string;
  arrival: number;
  left: number;
  base: number;
  waited: number;
}

interface Snap {
  time: number;
  ready: { name: string; pri: number }[];
  running: string;
  lWaited: number;
  lPri: number;
  lDone: boolean;
  text: string;
}

// One unit-long high-priority job (H) arrives at every tick.
// L is a low-priority job that needs 2 units. Lower number = higher priority.
function simulate(aging: boolean): Snap[] {
  const jobs: Job[] = [];
  const snaps: Snap[] = [];
  const eff = (j: Job) => (aging ? Math.max(1, j.base - j.waited) : j.base);

  for (let t = 0; t < TICKS; t++) {
    if (t === 0)
      jobs.push({ name: "L", arrival: 0, left: 2, base: 10, waited: 0 });
    jobs.push({ name: `H${t + 1}`, arrival: t, left: 1, base: 1, waited: 0 });

    const alive = jobs.filter(j => j.left > 0);
    const pick = [...alive].sort(
      (a, b) => eff(a) - eff(b) || a.arrival - b.arrival
    )[0];
    const L = jobs[0];

    let text = `Time ${t}: ${pick.name} runs.`;
    if (pick.name === "L") {
      text +=
        " L's priority has improved to 1 while it waited, and it arrived first, so it finally gets the CPU.";
    } else if (L.left > 0) {
      text += ` L has waited ${L.waited} unit${L.waited === 1 ? "" : "s"}.`;
      text += aging
        ? ` Its priority is now ${eff(L)}.`
        : " Its priority stays at 10, so every new high-priority job goes first.";
    } else {
      text += " L is already done.";
    }
    if (t === TICKS - 1) {
      text += aging
        ? " L ran at times 9 and 10 and finished. Aging prevented starvation."
        : " After 12 units L has still not run once. This is starvation.";
    }

    snaps.push({
      time: t,
      ready: alive.map(j => ({ name: j.name, pri: eff(j) })),
      running: pick.name,
      lWaited: L.waited,
      lPri: eff(L),
      lDone: L.left <= 0,
      text
    });

    pick.left -= 1;
    alive.forEach(j => {
      if (j !== pick) j.waited += 1;
    });
  }
  return snaps;
}

const SNAPS = { off: simulate(false), on: simulate(true) };

export function AgingDemo() {
  const [aging, setAging] = useState(false);
  const [step, setStep] = useState(0);

  const snaps = aging ? SNAPS.on : SNAPS.off;
  const snap = snaps[step];
  const isLast = step === snaps.length - 1;

  function pick(value: boolean) {
    setAging(value);
    setStep(0);
  }

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <p className="text-muted-foreground mb-3 text-sm">
        L is a low-priority job (priority 10) that needs 2 units. A new
        high-priority job (priority 1, 1 unit) arrives at every time unit. The
        CPU picks the best priority. Lower number means higher priority.
      </p>

      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        <Button
          role="tab"
          aria-selected={!aging}
          size="sm"
          variant={!aging ? "default" : "outline"}
          onClick={() => pick(false)}>
          Without aging
        </Button>
        <Button
          role="tab"
          aria-selected={aging}
          size="sm"
          variant={aging ? "default" : "outline"}
          onClick={() => pick(true)}>
          With aging
        </Button>
      </div>

      <p className="text-muted-foreground mb-2 text-xs font-medium">
        Ready queue at time {snap.time}
      </p>
      <div className="bg-muted/30 flex flex-wrap items-center gap-2 rounded-lg border-2 p-2">
        {snap.ready.map(j => (
          <span
            key={j.name}
            className={cn(
              "rounded-md border px-2.5 py-1 text-sm tabular-nums",
              j.name === snap.running
                ? "border-primary bg-primary/10 font-semibold"
                : "bg-background"
            )}>
            {j.name} (priority {j.pri}){j.name === snap.running && " - running"}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <span>
          <span className="text-muted-foreground">L waited so far: </span>
          <span className="font-medium tabular-nums">{snap.lWaited}</span>
        </span>
        <span>
          <span className="text-muted-foreground">L priority now: </span>
          <span className="font-medium tabular-nums">{snap.lPri}</span>
        </span>
        <span>
          <span className="text-muted-foreground">L finished: </span>
          <span className="font-medium">{snap.lDone ? "Yes" : "No"}</span>
        </span>
      </div>

      <div
        className="bg-muted/50 mt-4 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-muted-foreground mb-1 text-sm">
          Step {step + 1} of {snaps.length}
        </p>
        <p className="font-medium">{snap.text}</p>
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
