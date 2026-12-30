"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

// Linux weights for a few nice values (nice 0 = 1024).
const NICE_WEIGHTS = [
  { nice: -10, weight: 9548 },
  { nice: -5, weight: 3121 },
  { nice: 0, weight: 1024 },
  { nice: 5, weight: 335 },
  { nice: 10, weight: 110 },
  { nice: 15, weight: 36 },
  { nice: 19, weight: 15 }
];

const W1 = 1024;

export function NiceShare() {
  const [idx, setIdx] = useState(3);
  const { nice, weight } = NICE_WEIGHTS[idx];

  const share2 = (weight / (W1 + weight)) * 100;
  const share1 = 100 - share2;
  const speed = W1 / weight;

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <p className="text-muted-foreground mb-3 text-sm">
        Two CPU-bound tasks share one core. Task 1 has nice 0. Pick the nice
        value of Task 2.
      </p>

      <div
        className="mb-5 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Nice value of Task 2">
        <span className="text-muted-foreground mr-1 text-sm">Task 2 nice</span>
        {NICE_WEIGHTS.map((n, i) => (
          <Button
            key={n.nice}
            size="sm"
            variant={i === idx ? "default" : "outline"}
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}>
            {n.nice}
          </Button>
        ))}
      </div>

      <div className="flex h-10 overflow-hidden rounded-lg border text-sm font-semibold">
        <div
          style={{ width: `${share1}%` }}
          className="flex items-center justify-center overflow-hidden bg-sky-500/20">
          {share1 >= 8 && `Task 1  ${share1.toFixed(1)}%`}
        </div>
        <div
          style={{ width: `${share2}%` }}
          className="flex items-center justify-center overflow-hidden border-l bg-emerald-500/20">
          {share2 >= 8 && `Task 2  ${share2.toFixed(1)}%`}
        </div>
      </div>

      <div
        className="bg-muted/50 mt-4 rounded-lg border p-4"
        aria-live="polite">
        <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-muted-foreground">Weights</dt>
            <dd className="font-medium tabular-nums">
              Task 1: {W1}, Task 2: {weight}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">CPU share</dt>
            <dd className="font-medium tabular-nums">
              {share1.toFixed(1)}% and {share2.toFixed(1)}%
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Task 2 vruntime grows</dt>
            <dd className="font-medium tabular-nums">
              {speed.toFixed(2)}x as fast as Task 1
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-sm font-medium">
          {nice === 0
            ? "Same nice value, same weight: each task gets half of the CPU."
            : nice > 0
              ? "A higher nice value means a lower weight. Its vruntime grows faster, so it gets picked less often and gets a smaller share."
              : "A lower nice value means a higher weight. Its vruntime grows slower, so it gets picked more often and gets a bigger share."}
        </p>
      </div>
    </div>
  );
}
