"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Who = 1 | 2;

const INSTR = ["LOAD R, counter", "ADD R, 1", "STORE counter, R"];

interface Scenario {
  name: string;
  order: Who[];
  note: string;
}

const SCENARIOS: Scenario[] = [
  {
    name: "One after the other",
    order: [1, 1, 1, 2, 2, 2],
    note: "Thread 1 finishes all three steps before Thread 2 starts. No overlap, so the answer is correct."
  },
  {
    name: "Interleaved A",
    order: [1, 2, 1, 2, 1, 2],
    note: "Both threads load the old value before either one stores. One update is lost."
  },
  {
    name: "Interleaved B",
    order: [1, 1, 2, 2, 2, 1],
    note: "Thread 2 runs completely in the middle of Thread 1. Thread 1 then overwrites the result with an old value."
  }
];

interface State {
  counter: number;
  r: Record<Who, number>;
  pc: Record<Who, number>;
  last: { who: Who; instr: number } | null;
  text: string;
}

function simulate(order: Who[], steps: number): State {
  const s: State = {
    counter: 0,
    r: { 1: 0, 2: 0 },
    pc: { 1: 0, 2: 0 },
    last: null,
    text: ""
  };

  for (let i = 0; i < steps; i++) {
    const who = order[i];
    const instr = s.pc[who];
    if (instr === 0) {
      s.r[who] = s.counter;
      s.text = `Thread ${who} loads counter (${s.counter}) into its own register R. R = ${s.r[who]}.`;
    } else if (instr === 1) {
      s.r[who] += 1;
      s.text = `Thread ${who} adds 1 to its register. R = ${s.r[who]}.`;
    } else {
      const lost = s.counter !== s.r[who] - 1;
      s.text = `Thread ${who} stores R (${s.r[who]}) into counter.`;
      if (lost) {
        s.text += ` But R was computed from an old value, so this overwrites the other thread's update. One increment is lost.`;
      }
      s.counter = s.r[who];
    }
    s.pc[who] += 1;
    s.last = { who, instr };
  }
  return s;
}

export function RaceStepper() {
  const [idx, setIdx] = useState(0);
  const [step, setStep] = useState(0);

  const scenario = SCENARIOS[idx];
  const st = simulate(scenario.order, step);
  const total = scenario.order.length;
  const isLast = step === total;

  const text =
    step === 0
      ? "Two threads each run counter++ once. The shared counter starts at 0, so the correct final value is 2. Each counter++ is three CPU instructions. Press Next step to run one instruction at a time."
      : st.text +
        (isLast
          ? ` Final counter = ${st.counter}. The correct answer is 2.${st.counter === 2 ? " Correct this time." : " The result is wrong."}`
          : "");

  function pick(i: number) {
    setIdx(i);
    setStep(0);
  }

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {SCENARIOS.map((s, i) => (
          <Button
            key={s.name}
            role="tab"
            aria-selected={i === idx}
            size="sm"
            variant={i === idx ? "default" : "outline"}
            onClick={() => pick(i)}>
            {s.name}
          </Button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {([1, 2] as Who[]).map(who => (
          <div
            key={who}
            className={cn(
              "rounded-lg border-2 p-3 transition-colors",
              st.last?.who === who
                ? "border-primary bg-primary/10"
                : "border-border bg-muted/30"
            )}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-semibold">Thread {who}</span>
              <span className="text-muted-foreground tabular-nums">
                its register R ={" "}
                <span className="text-foreground font-medium">{st.r[who]}</span>
              </span>
            </div>
            <ol className="flex flex-col gap-1">
              {INSTR.map((line, i) => {
                const done = i < st.pc[who];
                const justRan = st.last?.who === who && st.last.instr === i;
                return (
                  <li
                    key={line}
                    className={cn(
                      "rounded border px-2 py-1 font-mono text-xs sm:text-sm",
                      justRan
                        ? "border-primary bg-background font-semibold"
                        : done
                          ? "bg-muted/50 text-muted-foreground line-through"
                          : "bg-background"
                    )}>
                    {line}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>

      <div className="bg-muted/30 mt-3 flex items-center justify-between rounded-lg border-2 px-4 py-3">
        <span className="text-sm font-semibold">
          Shared counter (in memory)
        </span>
        <span className="font-mono text-2xl font-semibold tabular-nums">
          {st.counter}
        </span>
      </div>

      <div
        className="bg-muted/50 mt-4 min-h-27.5 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-muted-foreground mb-1 text-sm">
          Step {step + 1} of {total + 1}
        </p>
        <p className="font-medium">{text}</p>
        {isLast && (
          <p className="text-muted-foreground mt-2 text-sm">{scenario.note}</p>
        )}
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
