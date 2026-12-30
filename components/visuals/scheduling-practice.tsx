"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Algo = "fcfs" | "sjf" | "srtf" | "prio" | "prio-p" | "rr";

interface Proc {
  name: string;
  at: number;
  bt: number;
  pri?: number;
}

interface Block {
  name: string;
  start: number;
  end: number;
}

interface Problem {
  title: string;
  algo: Algo;
  quantum?: number;
  second: "tat" | "util";
  procs: Proc[];
  explain: string;
}

const PROBLEMS: Problem[] = [
  {
    title: "FCFS",
    algo: "fcfs",
    second: "tat",
    procs: [
      { name: "P1", at: 0, bt: 5 },
      { name: "P2", at: 1, bt: 3 },
      { name: "P3", at: 2, bt: 8 },
      { name: "P4", at: 3, bt: 6 }
    ],
    explain:
      "FCFS runs the processes in the order they arrived: P1, P2, P3, P4. Each one starts when the one before it ends. Then WT = CT - AT - BT."
  },
  {
    title: "SJF (non-preemptive)",
    algo: "sjf",
    second: "tat",
    procs: [
      { name: "P1", at: 0, bt: 8 },
      { name: "P2", at: 1, bt: 4 },
      { name: "P3", at: 2, bt: 9 },
      { name: "P4", at: 3, bt: 5 }
    ],
    explain:
      "At time 0 only P1 has arrived, so it runs from 0 to 8 and cannot be interrupted. At time 8, P2 (4), P3 (9), and P4 (5) are ready. The shortest goes first: P2, then P4, then P3."
  },
  {
    title: "SRTF (preemptive SJF)",
    algo: "srtf",
    second: "tat",
    procs: [
      { name: "P1", at: 0, bt: 8 },
      { name: "P2", at: 1, bt: 4 },
      { name: "P3", at: 2, bt: 9 },
      { name: "P4", at: 3, bt: 5 }
    ],
    explain:
      "P1 starts. At time 1, P2 (4) is shorter than what P1 has left (7), so P2 preempts it. P2 finishes at 5. Now P4 (5) is shorter than P1 (7 left) and P3 (9), so P4 runs. Then P1, then P3. Always compare with the REMAINING time."
  },
  {
    title: "Priority (non-preemptive)",
    algo: "prio",
    second: "tat",
    procs: [
      { name: "P1", at: 0, bt: 10, pri: 3 },
      { name: "P2", at: 0, bt: 1, pri: 1 },
      { name: "P3", at: 0, bt: 2, pri: 4 },
      { name: "P4", at: 0, bt: 1, pri: 5 },
      { name: "P5", at: 0, bt: 5, pri: 2 }
    ],
    explain:
      "All processes arrive at time 0. A lower number means a higher priority, so the order is P2 (1), P5 (2), P1 (3), P3 (4), P4 (5)."
  },
  {
    title: "Priority (preemptive)",
    algo: "prio-p",
    second: "tat",
    procs: [
      { name: "P1", at: 0, bt: 6, pri: 3 },
      { name: "P2", at: 1, bt: 4, pri: 1 },
      { name: "P3", at: 2, bt: 2, pri: 2 },
      { name: "P4", at: 3, bt: 3, pri: 4 }
    ],
    explain:
      "P1 runs first. At time 1, P2 (priority 1) arrives and preempts it. P3 and P4 arrive while P2 runs, but they have a worse priority, so P2 runs until 5. Then the ready processes are P1 (3), P3 (2), and P4 (4): P3 goes first, then P1, then P4."
  },
  {
    title: "Round Robin, q = 4",
    algo: "rr",
    quantum: 4,
    second: "tat",
    procs: [
      { name: "P1", at: 0, bt: 24 },
      { name: "P2", at: 0, bt: 3 },
      { name: "P3", at: 0, bt: 3 }
    ],
    explain:
      "The queue is P1, P2, P3. P1 runs 0 to 4 and goes to the back. P2 needs only 3, so it runs 4 to 7 and finishes. P3 runs 7 to 10 and finishes. Now P1 is alone with 20 units left, so it keeps the CPU from 10 to 30 (nobody else is waiting, so there is no real switch)."
  },
  {
    title: "Round Robin, q = 3, staggered arrivals",
    algo: "rr",
    quantum: 3,
    second: "tat",
    procs: [
      { name: "P1", at: 0, bt: 5 },
      { name: "P2", at: 1, bt: 4 },
      { name: "P3", at: 2, bt: 2 },
      { name: "P4", at: 4, bt: 1 }
    ],
    explain:
      "Queue trace. Time 0: P1 runs 0 to 3 (2 left). P2 and P3 arrived meanwhile, so the queue is P2, P3, P1. Time 3: P2 runs 3 to 6 (1 left). P4 arrived at 4, so the queue becomes P3, P1, P4, P2. Time 6: P3 runs 6 to 8 and finishes. Time 8: P1 runs 8 to 10 and finishes. Time 10: P4 runs 10 to 11. Time 11: P2 runs 11 to 12."
  },
  {
    title: "FCFS with idle time",
    algo: "fcfs",
    second: "util",
    procs: [
      { name: "P1", at: 2, bt: 3 },
      { name: "P2", at: 3, bt: 2 },
      { name: "P3", at: 10, bt: 4 }
    ],
    explain:
      "No process has arrived at time 0, so the CPU is idle from 0 to 2. P1 runs 2 to 5 and P2 runs 5 to 7. Then nothing is ready until P3 arrives at 10, so the CPU is idle again from 7 to 10. Idle time does not count as waiting time. CPU utilization = busy time / total time = 9 / 14."
  }
];

/* ---------- simulation (the answers are computed, never typed in) ---------- */

function tickSim(procs: Proc[], algo: Algo): Block[] {
  const left: Record<string, number> = {};
  procs.forEach(p => (left[p.name] = p.bt));
  const blocks: Block[] = [];
  const nonPre = algo === "fcfs" || algo === "sjf" || algo === "prio";

  const key = (p: Proc): number[] => {
    const i = procs.indexOf(p);
    if (algo === "fcfs") return [p.at, i];
    if (algo === "sjf") return [p.bt, p.at, i];
    if (algo === "srtf") return [left[p.name], p.at, i];
    return [p.pri ?? 0, p.at, i];
  };
  const cmp = (a: Proc, b: Proc) => {
    const ka = key(a);
    const kb = key(b);
    for (let i = 0; i < ka.length; i++) {
      if (ka[i] !== kb[i]) return ka[i] - kb[i];
    }
    return 0;
  };

  let t = 0;
  let done = 0;
  let current: Proc | null = null;

  while (done < procs.length) {
    const ready = procs.filter(p => p.at <= t && left[p.name] > 0);
    let pick: Proc | null = null;
    if (nonPre && current && left[current.name] > 0) pick = current;
    else if (ready.length > 0) pick = [...ready].sort(cmp)[0];

    if (pick) {
      left[pick.name] -= 1;
      if (left[pick.name] === 0) {
        done++;
        current = null;
      } else {
        current = pick;
      }
    }
    t += 1;

    const name = pick ? pick.name : "Idle";
    const last = blocks[blocks.length - 1];
    if (last && last.name === name && last.end === t - 1) last.end = t;
    else blocks.push({ name, start: t - 1, end: t });
  }
  return blocks;
}

// A process that arrives exactly when a quantum ends goes into the queue
// BEFORE the process that was just preempted.
function rrSim(procs: Proc[], q: number): Block[] {
  const sorted = [...procs].sort((a, b) => a.at - b.at);
  const left: Record<string, number> = {};
  sorted.forEach(p => (left[p.name] = p.bt));
  const queue: string[] = [];
  const blocks: Block[] = [];
  let next = 0;
  let t = 0;

  const admit = (upTo: number) => {
    while (next < sorted.length && sorted[next].at <= upTo) {
      queue.push(sorted[next].name);
      next++;
    }
  };
  const push = (name: string, start: number, end: number) => {
    const last = blocks[blocks.length - 1];
    if (last && last.name === name && last.end === start) last.end = end;
    else blocks.push({ name, start, end });
  };

  admit(0);
  while (queue.length > 0 || next < sorted.length) {
    if (queue.length === 0) {
      push("Idle", t, sorted[next].at);
      t = sorted[next].at;
      admit(t);
    }
    const name = queue.shift() as string;
    const run = Math.min(q, left[name]);
    const start = t;
    t += run;
    left[name] -= run;
    admit(t);
    if (left[name] > 0) queue.push(name);
    push(name, start, t);
  }
  return blocks;
}

function analyse(p: Problem) {
  const blocks =
    p.algo === "rr"
      ? rrSim(p.procs, p.quantum as number)
      : tickSim(p.procs, p.algo);
  const rows = p.procs.map(proc => {
    const mine = blocks.filter(b => b.name === proc.name);
    const first = Math.min(...mine.map(b => b.start));
    const ct = Math.max(...mine.map(b => b.end));
    const tat = ct - proc.at;
    return { ...proc, ct, tat, wt: tat - proc.bt, rt: first - proc.at };
  });
  const n = rows.length;
  const total = blocks[blocks.length - 1].end;
  const busy = blocks
    .filter(b => b.name !== "Idle")
    .reduce((s, b) => s + b.end - b.start, 0);
  const mean = (k: "tat" | "wt" | "rt") =>
    rows.reduce((s, r) => s + r[k], 0) / n;
  return {
    blocks,
    rows,
    total,
    avgWt: mean("wt"),
    avgTat: mean("tat"),
    avgRt: mean("rt"),
    util: (busy / total) * 100
  };
}

const ANALYSIS = PROBLEMS.map(analyse);

const COLORS: Record<string, string> = {
  P1: "bg-sky-500/20 border-sky-500/50",
  P2: "bg-emerald-500/20 border-emerald-500/50",
  P3: "bg-amber-500/20 border-amber-500/50",
  P4: "bg-rose-500/20 border-rose-500/50",
  P5: "bg-violet-500/20 border-violet-500/50",
  Idle: "bg-muted border-dashed text-muted-foreground"
};

interface PState {
  inputs: [string, string];
  result: [boolean | null, boolean | null];
  checked: boolean;
  shown: boolean;
}

const fresh = (): PState => ({
  inputs: ["", ""],
  result: [null, null],
  checked: false,
  shown: false
});

export function SchedulingPractice() {
  const [idx, setIdx] = useState(0);
  const [states, setStates] = useState<PState[]>(() => PROBLEMS.map(fresh));

  const problem = PROBLEMS[idx];
  const a = ANALYSIS[idx];
  const state = states[idx];
  const hasPri = problem.algo === "prio" || problem.algo === "prio-p";

  const labels = [
    "Average waiting time",
    problem.second === "tat" ? "Average turnaround time" : "CPU utilization (%)"
  ];
  const answers = [a.avgWt, problem.second === "tat" ? a.avgTat : a.util];
  const tolerance = [0.011, problem.second === "tat" ? 0.011 : 0.15];

  function update(patch: Partial<PState>) {
    setStates(all => all.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  }

  function setInput(i: 0 | 1, value: string) {
    const inputs: [string, string] = [...state.inputs] as [string, string];
    inputs[i] = value;
    update({ inputs, checked: false });
  }

  function check() {
    const result = state.inputs.map((v, i) => {
      const num = parseFloat(v.replace(",", "."));
      return Number.isFinite(num) && Math.abs(num - answers[i]) <= tolerance[i];
    }) as [boolean, boolean];
    update({ result, checked: true });
  }

  const solved = (i: number) =>
    states[i].result[0] === true && states[i].result[1] === true;
  const total = a.total;
  const marks = Array.from(new Set(a.blocks.flatMap(b => [b.start, b.end])));

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center gap-2" role="tablist">
        <span className="text-muted-foreground mr-1 text-sm">Problem</span>
        {PROBLEMS.map((_, i) => (
          <Button
            key={i}
            role="tab"
            aria-selected={i === idx}
            size="sm"
            variant={i === idx ? "default" : "outline"}
            onClick={() => setIdx(i)}>
            {i + 1}
            {solved(i) && " (done)"}
          </Button>
        ))}
      </div>

      <p className="font-semibold">
        Problem {idx + 1}: {problem.title}
        {problem.quantum ? `, time quantum = ${problem.quantum}` : ""}
      </p>
      <p className="text-muted-foreground mb-3 text-sm">
        Round your answers to 2 decimals.
        {hasPri && " A lower priority number means a higher priority."}
      </p>

      <div className="overflow-x-auto">
        <table className="w-full min-w-75 border-collapse text-sm">
          <thead>
            <tr className="text-muted-foreground border-b text-left">
              <th className="px-2 py-1.5 font-medium">Process</th>
              <th className="px-2 py-1.5 font-medium">AT</th>
              <th className="px-2 py-1.5 font-medium">BT</th>
              {hasPri && <th className="px-2 py-1.5 font-medium">Priority</th>}
            </tr>
          </thead>
          <tbody>
            {problem.procs.map(p => (
              <tr key={p.name} className="border-b tabular-nums">
                <td className="px-2 py-1.5 font-medium">{p.name}</td>
                <td className="px-2 py-1.5">{p.at}</td>
                <td className="px-2 py-1.5">{p.bt}</td>
                {hasPri && <td className="px-2 py-1.5">{p.pri}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {labels.map((label, i) => (
          <label key={label} className="flex flex-col gap-1 text-sm">
            <span className="text-muted-foreground">{label}</span>
            <input
              type="text"
              inputMode="decimal"
              value={state.inputs[i]}
              onChange={e => setInput(i as 0 | 1, e.target.value)}
              placeholder="Your answer"
              className="bg-background focus-visible:ring-ring h-9 rounded-md border px-3 text-sm tabular-nums outline-none focus-visible:ring-2"
            />
          </label>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={check}>
          Check answers
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => update({ shown: !state.shown })}>
          {state.shown ? "Hide solution" : "Show solution"}
        </Button>
        <Button size="sm" variant="outline" onClick={() => update(fresh())}>
          Reset
        </Button>
      </div>

      <div
        className="bg-muted/50 mt-4 rounded-lg border p-4"
        aria-live="polite">
        {!state.checked && !state.shown && (
          <p className="text-sm font-medium">
            Solve it on paper first. Draw the Gantt chart, then enter your
            answers and check them.
          </p>
        )}

        {state.checked && (
          <ul className="flex flex-col gap-1 text-sm">
            {labels.map((label, i) => (
              <li key={label} className="flex items-center gap-2">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                    state.result[i]
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                  )}>
                  {state.result[i] ? "Correct" : "Not correct yet"}
                </span>
                <span>{label}</span>
              </li>
            ))}
            {!(state.result[0] && state.result[1]) && (
              <li className="text-muted-foreground mt-2">
                Check your Gantt chart. Did you use arrival times and the right
                tie rule? Open the solution to compare.
              </li>
            )}
          </ul>
        )}

        {state.shown && (
          <div className={cn(state.checked && "mt-4 border-t pt-4")}>
            <p className="mb-2 text-sm font-semibold">Gantt chart</p>
            <div className="bg-muted/30 flex h-12 overflow-hidden rounded-lg border">
              {a.blocks.map((b, i) => (
                <div
                  key={`${b.name}-${i}`}
                  style={{ width: `${((b.end - b.start) / total) * 100}%` }}
                  className={cn(
                    "flex items-center justify-center overflow-hidden border-r text-xs font-semibold sm:text-sm",
                    COLORS[b.name]
                  )}>
                  {b.name}
                </div>
              ))}
            </div>
            <div className="text-muted-foreground relative mt-1 h-5 text-xs tabular-nums">
              {marks.map(t => (
                <span
                  key={t}
                  style={{ left: `${(t / total) * 100}%` }}
                  className={cn(
                    "absolute",
                    t === 0
                      ? ""
                      : t === total
                        ? "-translate-x-full"
                        : "-translate-x-1/2"
                  )}>
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-90 border-collapse text-sm">
                <thead>
                  <tr className="text-muted-foreground border-b text-left">
                    {["Process", "CT", "TAT", "WT", "RT"].map(h => (
                      <th key={h} className="px-2 py-1.5 font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {a.rows.map(r => (
                    <tr key={r.name} className="border-b tabular-nums">
                      <td className="px-2 py-1.5 font-medium">{r.name}</td>
                      <td className="px-2 py-1.5">{r.ct}</td>
                      <td className="px-2 py-1.5">{r.tat}</td>
                      <td className="px-2 py-1.5">{r.wt}</td>
                      <td className="px-2 py-1.5">{r.rt}</td>
                    </tr>
                  ))}
                  <tr className="font-medium tabular-nums">
                    <td className="px-2 py-1.5">Average</td>
                    <td className="px-2 py-1.5">-</td>
                    <td className="px-2 py-1.5">{a.avgTat.toFixed(2)}</td>
                    <td className="px-2 py-1.5">{a.avgWt.toFixed(2)}</td>
                    <td className="px-2 py-1.5">{a.avgRt.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {problem.second === "util" && (
              <p className="mt-3 text-sm font-medium">
                CPU utilization = {a.util.toFixed(2)}%
              </p>
            )}
            <p className="mt-3 text-sm">{problem.explain}</p>
          </div>
        )}
      </div>
    </div>
  );
}
