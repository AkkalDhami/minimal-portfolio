"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const QUANTA = [2, 4, 8];
const LEVEL_LABELS = [
  "Q0 - highest priority (quantum 2)",
  "Q1 (quantum 4)",
  "Q2 - lowest priority (quantum 8, then round robin)"
];

const JOBS = [
  { name: "A", at: 0, bt: 10 },
  { name: "B", at: 3, bt: 3 }
];

interface JobState {
  left: number;
  used: number;
}

interface QueueItem {
  name: string;
  left: number;
}

interface Slice {
  name: string;
  level: number;
  start: number;
  end: number;
  event: string;
  queues: QueueItem[][];
}

function simulate(): Slice[] {
  const st: Record<string, JobState> = {};
  JOBS.forEach(j => (st[j.name] = { left: j.bt, used: 0 }));
  const queues: string[][] = [[], [], []];
  const slices: Slice[] = [];
  let admitted = 0;
  let remaining = JOBS.length;
  let t = 0;

  const admit = (time: number) => {
    while (admitted < JOBS.length && JOBS[admitted].at <= time) {
      queues[0].push(JOBS[admitted].name);
      admitted++;
    }
  };
  const snapshot = () =>
    queues.map(q => q.map(n => ({ name: n, left: st[n].left })));

  admit(0);
  while (remaining > 0) {
    const lvl = queues.findIndex(q => q.length > 0);
    if (lvl === -1) {
      t = JOBS[admitted].at;
      admit(t);
      continue;
    }
    const name = queues[lvl][0];
    const s = st[name];
    s.left -= 1;
    s.used += 1;
    t += 1;

    let event = "";
    if (s.left === 0) {
      queues[lvl].shift();
      remaining--;
      event = "it finishes";
    } else if (s.used >= QUANTA[lvl]) {
      queues[lvl].shift();
      s.used = 0;
      if (lvl < QUANTA.length - 1) {
        queues[lvl + 1].push(name);
        event = `it used its whole quantum, so it moves down to Q${lvl + 1}`;
      } else {
        queues[lvl].push(name);
        event = "it used its whole quantum, so it goes to the back of Q2";
      }
    }
    admit(t);

    const last = slices[slices.length - 1];
    if (
      last &&
      last.name === name &&
      last.level === lvl &&
      last.end === t - 1 &&
      last.event === ""
    ) {
      last.end = t;
      last.event = event;
      last.queues = snapshot();
    } else {
      slices.push({
        name,
        level: lvl,
        start: t - 1,
        end: t,
        event,
        queues: snapshot()
      });
    }
  }

  slices.forEach((s, i) => {
    if (s.event === "" && i < slices.length - 1) {
      s.event = `it is preempted, because ${slices[i + 1].name} is waiting in a higher queue`;
    }
  });
  return slices;
}

const SLICES = simulate();
const TOTAL = SLICES[SLICES.length - 1].end;

const COLORS: Record<string, string> = {
  A: "bg-sky-500/20 border-sky-500/50",
  B: "bg-emerald-500/20 border-emerald-500/50"
};

export function MlfqDemo() {
  const [step, setStep] = useState(0);
  const lastStep = SLICES.length;
  const isLast = step === lastStep;
  const shown = SLICES.slice(0, step);

  const queues: QueueItem[][] =
    step === 0
      ? [[{ name: "A", left: JOBS[0].bt }], [], []]
      : SLICES[step - 1].queues;

  let text: string;
  if (step === 0) {
    text =
      "Job A (CPU-heavy, needs 10 units) arrives and starts in the top queue, Q0. Job B (short, needs 3 units) will arrive at time 3. Press Next step.";
  } else {
    const s = SLICES[step - 1];
    text = `${s.name} ran in Q${s.level} from ${s.start} to ${s.end}, and ${s.event}.`;
    if (s.end === 3 && s.name === "A")
      text += " B arrives at time 3 and joins Q0.";
    if (isLast) {
      text +=
        " B arrived at 3 and finished at 9, so it waited only 3 units. With plain FCFS it would have waited 7 behind A. The long job A still finishes at 13. MLFQ helped the short job without knowing its length in advance.";
    }
  }

  const labels = Array.from(new Set(shown.flatMap(s => [s.start, s.end])));

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="flex flex-col gap-2">
        {queues.map((items, level) => (
          <div key={level} className="bg-muted/30 rounded-lg border-2 p-2">
            <p className="text-muted-foreground mb-1 text-xs font-medium">
              {LEVEL_LABELS[level]}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {items.length > 0 ? (
                items.map(it => (
                  <span
                    key={it.name}
                    className="bg-background rounded-md border px-2.5 py-1 text-sm tabular-nums">
                    {it.name} ({it.left} left)
                  </span>
                ))
              ) : (
                <span className="text-muted-foreground px-1 text-sm">
                  Empty
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 mb-2 text-sm font-semibold">Gantt chart</p>
      <div className="bg-muted/30 flex h-12 overflow-hidden border">
        {shown.map((s, i) => (
          <div
            key={`${s.name}-${i}`}
            style={{ width: `${((s.end - s.start) / TOTAL) * 100}%` }}
            className={cn(
              "flex flex-col items-center justify-center overflow-hidden border-r text-xs leading-tight font-semibold",
              COLORS[s.name],
              i === step - 1 && "ring-primary ring-2 ring-inset"
            )}>
            <span>{s.name}</span>
            <span className="text-muted-foreground font-normal">
              Q{s.level}
            </span>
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
