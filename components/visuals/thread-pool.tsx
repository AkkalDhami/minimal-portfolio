"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const DURATIONS = [2, 1, 3, 1, 2, 1];
const WORKERS = 3;

type Job = { task: number; left: number } | null;

interface Snap {
  queue: number[];
  workers: Job[];
  done: number[];
  log: string[];
}

function simulate(): Snap[] {
  const snaps: Snap[] = [];
  const queue = DURATIONS.map((_, i) => i + 1);
  let workers: Job[] = Array.from({ length: WORKERS }, () => null);
  const done: number[] = [];
  let finishedLog: string[] = [];

  snaps.push({
    queue: [...queue],
    workers: [...workers],
    done: [],
    log: ["Six tasks wait in the queue. The three workers are idle."]
  });

  while (queue.length > 0 || workers.some(w => w !== null)) {
    const log = [...finishedLog];

    workers = workers.map((w, i) => {
      if (w === null && queue.length > 0) {
        const task = queue.shift() as number;
        log.push(`Worker ${i + 1} takes Task ${task}.`);
        return { task, left: DURATIONS[task - 1] };
      }
      return w;
    });

    snaps.push({
      queue: [...queue],
      workers: workers.map(w => (w ? { ...w } : null)),
      done: [...done],
      log
    });

    finishedLog = [];
    workers = workers.map(w => {
      if (!w) return null;
      const left = w.left - 1;
      if (left === 0) {
        done.push(w.task);
        finishedLog.push(`Task ${w.task} finished.`);
        return null;
      }
      return { ...w, left };
    });
  }

  snaps.push({
    queue: [],
    workers: workers.map(() => null),
    done: [...done],
    log: [
      ...finishedLog,
      "All tasks are done. The workers stay alive, ready for new tasks."
    ]
  });

  return snaps;
}

const SNAPS = simulate();

function TaskChip({ n, muted }: { n: number; muted?: boolean }) {
  return (
    <span
      className={cn(
        "rounded-md border px-2.5 py-1 text-sm",
        muted ? "bg-muted/50 text-muted-foreground" : "bg-background"
      )}>
      Task {n}
    </span>
  );
}

export function ThreadPool() {
  const [step, setStep] = useState(0);
  const snap = SNAPS[step];
  const isLast = step === SNAPS.length - 1;

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <p className="text-muted-foreground mb-2 text-xs font-medium">
        Task queue
      </p>
      <div className="bg-muted/30 flex min-h-10 flex-wrap items-center gap-2 rounded-lg border-2 p-2">
        {snap.queue.length > 0 ? (
          snap.queue.map(n => <TaskChip key={n} n={n} />)
        ) : (
          <span className="text-muted-foreground px-1 text-sm">Empty</span>
        )}
      </div>

      <p className="text-muted-foreground mt-4 mb-2 text-xs font-medium">
        Thread pool ({WORKERS} workers, always alive)
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {snap.workers.map((w, i) => (
          <div
            key={i}
            className={cn(
              "rounded-lg border-2 p-3 transition-colors",
              w ? "border-primary bg-primary/10" : "border-border bg-muted/30"
            )}>
            <p className="text-sm font-semibold">Worker {i + 1}</p>
            <p className="mt-1 text-sm">
              {w ? (
                `Running Task ${w.task}`
              ) : (
                <span className="text-muted-foreground">Idle</span>
              )}
            </p>
            {w && (
              <p className="text-muted-foreground text-xs">
                {w.left} tick{w.left > 1 ? "s" : ""} left
              </p>
            )}
          </div>
        ))}
      </div>

      <p className="text-muted-foreground mt-4 mb-2 text-xs font-medium">
        Done
      </p>
      <div className="bg-muted/30 flex min-h-10 flex-wrap items-center gap-2 rounded-lg border-2 p-2">
        {snap.done.length > 0 ? (
          snap.done.map(n => <TaskChip key={n} n={n} muted />)
        ) : (
          <span className="text-muted-foreground px-1 text-sm">
            Nothing yet
          </span>
        )}
      </div>

      <div
        className="bg-muted/50 mt-5 min-h-22 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-muted-foreground mb-1 text-sm">
          Step {step + 1} of {SNAPS.length}
        </p>
        <p className="font-medium">{snap.log.join(" ")}</p>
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
