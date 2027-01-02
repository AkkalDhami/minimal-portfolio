"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SIZES = [10, 100, 1000];

interface Thread {
  pc: number;
  reg: number;
  left: number;
}

// Two threads each run counter++ n times. Every counter++ is three steps:
// LOAD, ADD, STORE. At every step the "scheduler" picks a random thread.
// With a lock, a thread that has started counter++ must finish it first.
function runOnce(n: number, useLock: boolean): number {
  let counter = 0;
  const threads: Thread[] = [
    { pc: 0, reg: 0, left: n },
    { pc: 0, reg: 0, left: n }
  ];
  let holder = -1;

  while (threads[0].left > 0 || threads[1].left > 0) {
    const eligible = [0, 1].filter(
      i => threads[i].left > 0 && (!useLock || holder === -1 || holder === i)
    );
    const i = eligible[Math.floor(Math.random() * eligible.length)];
    const th = threads[i];

    if (th.pc === 0) {
      if (useLock) holder = i;
      th.reg = counter;
      th.pc = 1;
    } else if (th.pc === 1) {
      th.reg += 1;
      th.pc = 2;
    } else {
      counter = th.reg;
      th.pc = 0;
      th.left -= 1;
      if (useLock) holder = -1;
    }
  }
  return counter;
}

export function RaceSimulator() {
  const [n, setN] = useState(100);
  const [useLock, setUseLock] = useState(false);
  const [runs, setRuns] = useState<number[]>([]);

  const expected = n * 2;
  const last = runs.length > 0 ? runs[runs.length - 1] : null;

  function run() {
    const result = runOnce(n, useLock);
    setRuns(r => [...r, result].slice(-8));
  }

  function changeN(value: number) {
    setN(value);
    setRuns([]);
  }

  function changeLock(value: boolean) {
    setUseLock(value);
    setRuns([]);
  }

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <p className="text-muted-foreground mb-3 text-sm">
        Two threads each run counter++ many times on the same shared counter.
        The scheduler switches between them at random, after any single
        instruction.
      </p>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-muted-foreground mr-1 text-sm">
          Increments per thread
        </span>
        {SIZES.map(s => (
          <Button
            key={s}
            size="sm"
            variant={s === n ? "default" : "outline"}
            aria-pressed={s === n}
            onClick={() => changeN(s)}>
            {s}
          </Button>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2" role="tablist">
        <Button
          role="tab"
          aria-selected={!useLock}
          size="sm"
          variant={!useLock ? "default" : "outline"}
          onClick={() => changeLock(false)}>
          Without a lock
        </Button>
        <Button
          role="tab"
          aria-selected={useLock}
          size="sm"
          variant={useLock ? "default" : "outline"}
          onClick={() => changeLock(true)}>
          With a lock
        </Button>
        <Button size="sm" className="ml-auto" onClick={run}>
          Run
        </Button>
      </div>

      <div className="bg-muted/50 rounded-lg border p-4" aria-live="polite">
        {last === null ? (
          <p className="text-sm font-medium">
            Press Run. The correct answer is always {expected}. Run it several
            times and watch the result.
          </p>
        ) : (
          <>
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-muted-foreground">Expected</dt>
                <dd className="font-medium tabular-nums">{expected}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Got</dt>
                <dd
                  className={cn(
                    "font-medium tabular-nums",
                    last === expected
                      ? "text-emerald-700 dark:text-emerald-300"
                      : "text-rose-700 dark:text-rose-300"
                  )}>
                  {last}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Lost updates</dt>
                <dd className="font-medium tabular-nums">{expected - last}</dd>
              </div>
            </dl>

            <p className="text-muted-foreground mt-4 mb-1 text-xs">
              Last runs (oldest first)
            </p>
            <div className="flex flex-wrap gap-2">
              {runs.map((r, i) => (
                <span
                  key={i}
                  className={cn(
                    "rounded-md border px-2.5 py-1 text-sm tabular-nums",
                    r === expected
                      ? "bg-background"
                      : "border-rose-500/40 bg-rose-500/10"
                  )}>
                  {r}
                </span>
              ))}
            </div>

            <p className="mt-4 text-sm font-medium">
              {useLock
                ? "With a lock, only one thread is inside counter++ at a time, so the updates never overlap. The answer is correct on every run. The price: one thread sometimes has to wait."
                : "Without a lock, the threads overlap inside counter++. Updates are lost, and the result is different on almost every run. The bug depends on timing."}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
