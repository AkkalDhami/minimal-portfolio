"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Phase = "Ready" | "Fetch" | "Decode" | "Execute";

interface Step {
  phase: Phase;
  pc: number;
  ir: string;
  a: string;
  out: string;
  highlight: number | null;
  text: string;
}

const PROGRAM = ["LOAD A, 7", "ADD A, 3", "STORE A, [100]"];

const STEPS: Step[] = [
  {
    phase: "Ready",
    pc: 0,
    ir: "-",
    a: "-",
    out: "-",
    highlight: null,
    text: "The program is in memory. PC (Program Counter) points to address 0. Press Next step."
  },
  {
    phase: "Fetch",
    pc: 1,
    ir: "LOAD A, 7",
    a: "-",
    out: "-",
    highlight: 0,
    text: "The CPU reads the instruction at address 0 (where PC pointed) and puts it in IR (Instruction Register). PC moves to 1."
  },
  {
    phase: "Decode",
    pc: 1,
    ir: "LOAD A, 7",
    a: "-",
    out: "-",
    highlight: 0,
    text: "The control unit reads IR and understands: 'put the number 7 into register A'."
  },
  {
    phase: "Execute",
    pc: 1,
    ir: "LOAD A, 7",
    a: "7",
    out: "-",
    highlight: 0,
    text: "The CPU does it. Register A now holds 7."
  },
  {
    phase: "Fetch",
    pc: 2,
    ir: "ADD A, 3",
    a: "7",
    out: "-",
    highlight: 1,
    text: "Next instruction. The CPU fetches address 1 into IR. PC moves to 2."
  },
  {
    phase: "Decode",
    pc: 2,
    ir: "ADD A, 3",
    a: "7",
    out: "-",
    highlight: 1,
    text: "The control unit understands: 'add 3 to the value in A'."
  },
  {
    phase: "Execute",
    pc: 2,
    ir: "ADD A, 3",
    a: "10",
    out: "-",
    highlight: 1,
    text: "The ALU (the part that does maths) calculates 7 + 3. A now holds 10."
  },
  {
    phase: "Fetch",
    pc: 3,
    ir: "STORE A, [100]",
    a: "10",
    out: "-",
    highlight: 2,
    text: "The CPU fetches address 2 into IR. PC moves to 3."
  },
  {
    phase: "Decode",
    pc: 3,
    ir: "STORE A, [100]",
    a: "10",
    out: "-",
    highlight: 2,
    text: "The control unit understands: 'write the value of A into memory address 100'."
  },
  {
    phase: "Execute",
    pc: 3,
    ir: "STORE A, [100]",
    a: "10",
    out: "10",
    highlight: 2,
    text: "The CPU writes 10 to memory address 100. The program is done. This fetch, decode, execute loop repeats billions of times per second."
  }
];

const PHASE_STYLE: Record<Phase, string> = {
  Ready: "bg-muted text-muted-foreground",
  Fetch: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  Decode: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Execute: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
};

function Register({
  name,
  full,
  value,
  changed
}: {
  name: string;
  full: string;
  value: string | number;
  changed: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border-2 p-3 transition-colors",
        changed ? "border-primary bg-primary/10" : "border-border bg-muted/30"
      )}>
      <p className="text-sm font-semibold">{name}</p>
      <p className="text-muted-foreground mb-1 text-xs">{full}</p>
      <p className="font-mono text-base tabular-nums">{value}</p>
    </div>
  );
}

export function InstructionCycle() {
  const [i, setI] = useState(0);
  const step = STEPS[i];
  const prev = i > 0 ? STEPS[i - 1] : null;
  const isLast = i === STEPS.length - 1;

  const changed = {
    pc: prev !== null && prev.pc !== step.pc,
    ir: prev !== null && prev.ir !== step.ir,
    a: prev !== null && prev.a !== step.a
  };

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Memory */}
        <div>
          <p className="mb-2 text-sm font-semibold">Memory (RAM)</p>
          <div className="flex flex-col gap-1.5">
            {PROGRAM.map((ins, addr) => (
              <div
                key={addr}
                className={cn(
                  "flex items-center gap-3 rounded-md border-2 px-3 py-2 font-mono text-sm transition-colors",
                  step.highlight === addr
                    ? "border-primary bg-primary/10"
                    : "border-border bg-muted/30"
                )}>
                <span className="text-muted-foreground w-8">{addr}</span>
                <span>{ins}</span>
              </div>
            ))}
            <div
              className={cn(
                "mt-2 flex items-center gap-3 rounded-md border-2 px-3 py-2 font-mono text-sm transition-colors",
                step.out !== "-" && prev?.out === "-"
                  ? "border-primary bg-primary/10"
                  : "border-border bg-muted/30"
              )}>
              <span className="text-muted-foreground w-8">100</span>
              <span>{step.out === "-" ? "(empty)" : step.out}</span>
            </div>
          </div>
        </div>

        {/* CPU */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold">CPU registers</p>
            <span
              className={cn(
                "rounded-full px-3 py-0.5 text-xs font-semibold",
                PHASE_STYLE[step.phase]
              )}>
              {step.phase}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Register
              name="PC"
              full="Program Counter"
              value={step.pc}
              changed={changed.pc}
            />
            <Register
              name="IR"
              full="Instruction Reg."
              value={step.ir}
              changed={changed.ir}
            />
            <Register
              name="A"
              full="General purpose"
              value={step.a}
              changed={changed.a}
            />
          </div>
        </div>
      </div>

      <div
        className="bg-muted/50 mt-5 min-h-22 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-muted-foreground mb-1 text-sm">
          Step {i} of {STEPS.length - 1}
        </p>
        <p className="font-medium">{step.text}</p>
      </div>

      <div className="mt-4 flex items-center gap-2">
        {isLast ? (
          <Button size="sm" variant="outline" onClick={() => setI(0)}>
            Replay
          </Button>
        ) : (
          <Button size="sm" onClick={() => setI(i + 1)}>
            Next step
          </Button>
        )}
        <Button
          size="sm"
          variant="outline"
          disabled={i === 0}
          onClick={() => setI(i - 1)}>
          Back
        </Button>
      </div>
    </div>
  );
}
