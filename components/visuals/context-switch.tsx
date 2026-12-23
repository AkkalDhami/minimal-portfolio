"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ProcState = "Running" | "Ready";
type Mode = "User" | "Kernel";

interface Snapshot {
  a: { state: ProcState; pc: string; r1: string };
  b: { state: ProcState; pc: string; r1: string; note?: string };
  cpu: { mode: Mode; proc: "A" | "B"; pc: string; r1: string; pt: string };
  text: string;
}

const STEPS: Snapshot[] = [
  {
    a: { state: "Running", pc: "-", r1: "-" },
    b: { state: "Ready", pc: "0x400", r1: "2" },
    cpu: { mode: "User", proc: "A", pc: "0x120", r1: "7", pt: "A" },
    text: "Process A is running. The CPU holds A's PC (0x120) and register R1 (7). Process B is Ready. Its PC and R1 were saved in its PCB the last time it stopped."
  },
  {
    a: { state: "Running", pc: "-", r1: "-" },
    b: { state: "Ready", pc: "0x400", r1: "2" },
    cpu: { mode: "Kernel", proc: "A", pc: "0x120", r1: "7", pt: "A" },
    text: "A timer interrupt fires: A's time slice is over. The CPU switches to kernel mode and runs the kernel. This is a mode switch."
  },
  {
    a: { state: "Ready", pc: "0x120", r1: "7" },
    b: { state: "Ready", pc: "0x400", r1: "2" },
    cpu: { mode: "Kernel", proc: "A", pc: "0x120", r1: "7", pt: "A" },
    text: "The kernel saves A's PC and R1 from the CPU into PCB A, and marks A as Ready. A can now be resumed later from exactly this point."
  },
  {
    a: { state: "Ready", pc: "0x120", r1: "7" },
    b: {
      state: "Ready",
      pc: "0x400",
      r1: "2",
      note: "Chosen by the scheduler"
    },
    cpu: { mode: "Kernel", proc: "A", pc: "0x120", r1: "7", pt: "A" },
    text: "The scheduler looks at the ready queue and picks Process B. It only decides. Nothing is loaded yet."
  },
  {
    a: { state: "Ready", pc: "0x120", r1: "7" },
    b: { state: "Running", pc: "0x400", r1: "2" },
    cpu: { mode: "Kernel", proc: "B", pc: "0x400", r1: "2", pt: "B" },
    text: "The dispatcher loads B's PC and R1 from PCB B into the CPU, and switches the page tables to B's memory. B is now Running."
  },
  {
    a: { state: "Ready", pc: "0x120", r1: "7" },
    b: { state: "Running", pc: "0x400", r1: "2" },
    cpu: { mode: "User", proc: "B", pc: "0x404", r1: "3", pt: "B" },
    text: "The kernel returns to user mode. B continues at 0x400 as if it never stopped, and its PC moves on. Later the OS does the same in reverse: it saves B and loads A, and A continues at 0x120 with R1 = 7."
  }
];

const flat = (s: Snapshot): Record<string, string> => ({
  "a.state": s.a.state,
  "a.pc": s.a.pc,
  "a.r1": s.a.r1,
  "b.state": s.b.state,
  "b.pc": s.b.pc,
  "b.r1": s.b.r1,
  "cpu.mode": s.cpu.mode,
  "cpu.proc": s.cpu.proc,
  "cpu.pc": s.cpu.pc,
  "cpu.r1": s.cpu.r1,
  "cpu.pt": s.cpu.pt
});

const BADGE = {
  Running: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  Ready: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  User: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  Kernel: "bg-rose-500/15 text-rose-700 dark:text-rose-300"
};

function Field({
  label,
  value,
  changed
}: {
  label: string;
  value: string;
  changed: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span
        className={cn(
          "rounded border px-1.5 py-0.5 font-mono tabular-nums",
          changed ? "border-primary bg-primary/10" : "border-transparent"
        )}>
        {value}
      </span>
    </div>
  );
}

function Box({
  title,
  badge,
  badgeClass,
  active,
  children,
  note
}: {
  title: string;
  badge: string;
  badgeClass: string;
  active: boolean;
  children: ReactNode;
  note?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border-2 p-3 transition-colors",
        active ? "border-primary bg-primary/10" : "border-border bg-muted/30"
      )}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="font-semibold">{title}</p>
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-semibold",
            badgeClass
          )}>
          {badge}
        </span>
      </div>
      <div className="flex flex-col gap-1">{children}</div>
      {note && <p className="text-muted-foreground mt-2 text-xs">{note}</p>}
    </div>
  );
}

export function ContextSwitch() {
  const [step, setStep] = useState(0);
  const cur = STEPS[step];
  const prev = step > 0 ? flat(STEPS[step - 1]) : null;
  const now = flat(cur);
  const changed = (key: string) => prev !== null && prev[key] !== now[key];
  const isLast = step === STEPS.length - 1;

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <Box
          title="PCB of A"
          badge={cur.a.state}
          badgeClass={BADGE[cur.a.state]}
          active={cur.cpu.proc === "A"}
          note={cur.a.pc === "-" ? "Nothing saved yet" : undefined}>
          <Field label="Saved PC" value={cur.a.pc} changed={changed("a.pc")} />
          <Field label="Saved R1" value={cur.a.r1} changed={changed("a.r1")} />
        </Box>

        <Box
          title="CPU"
          badge={`${cur.cpu.mode} mode`}
          badgeClass={BADGE[cur.cpu.mode]}
          active={false}>
          <Field
            label="Process"
            value={cur.cpu.proc}
            changed={changed("cpu.proc")}
          />
          <Field label="PC" value={cur.cpu.pc} changed={changed("cpu.pc")} />
          <Field label="R1" value={cur.cpu.r1} changed={changed("cpu.r1")} />
          <Field
            label="Page tables"
            value={cur.cpu.pt}
            changed={changed("cpu.pt")}
          />
        </Box>

        <Box
          title="PCB of B"
          badge={cur.b.state}
          badgeClass={BADGE[cur.b.state]}
          active={cur.cpu.proc === "B"}
          note={cur.b.note}>
          <Field label="Saved PC" value={cur.b.pc} changed={changed("b.pc")} />
          <Field label="Saved R1" value={cur.b.r1} changed={changed("b.r1")} />
        </Box>
      </div>

      <div
        className="bg-muted/50 mt-5 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-muted-foreground mb-1 text-sm">
          Step {step + 1} of {STEPS.length}
        </p>
        <p className="font-medium">{cur.text}</p>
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
