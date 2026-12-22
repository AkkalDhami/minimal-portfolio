"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type StateName = "Running" | "Ready" | "Waiting" | "Zombie" | "Gone";

interface Card {
  program: string;
  pid: number;
  state: StateName;
  note: string;
}

interface Step {
  actor: "parent" | "child" | "both";
  parent: Card;
  child: Card | null;
  code: string;
  text: string;
}

const parent = (state: StateName, note: string): Card => ({
  program: "bash",
  pid: 100,
  state,
  note
});

const child = (program: string, state: StateName, note: string): Card => ({
  program,
  pid: 101,
  state,
  note
});

const STEPS: Step[] = [
  {
    actor: "parent",
    parent: parent("Running", "Waiting for a command"),
    child: null,
    code: "$ ls",
    text: "You type ls and press Enter. The shell (bash, PID 100) reads the command. It needs a new process to run ls."
  },
  {
    actor: "parent",
    parent: parent("Running", "Calls fork()"),
    child: child("bash (copy)", "Ready", "Just created by fork()"),
    code: "pid = fork();",
    text: "The shell calls fork(). The kernel makes a copy of the shell. The copy is the child and gets a new PID, 101."
  },
  {
    actor: "both",
    parent: parent("Waiting", "Called wait()"),
    child: child("bash (copy)", "Running", "fork() returned 0 here"),
    code: "if (pid == 0) execvp(...); else wait(&status);",
    text: "fork() returns twice. In the parent it returns 101 (the child's PID). In the child it returns 0, so the child knows it is the child. The parent calls wait() and goes to Waiting."
  },
  {
    actor: "child",
    parent: parent("Waiting", "Called wait()"),
    child: child("ls", "Running", "Memory replaced by ls"),
    code: 'execvp("ls", args);',
    text: "The child calls exec. The kernel replaces the child's memory with the ls program. It is still process 101, but it now runs ls."
  },
  {
    actor: "child",
    parent: parent("Waiting", "Called wait()"),
    child: child("ls", "Running", "Reading the directory, printing names"),
    code: "open(); read(); write();",
    text: "ls runs. It uses system calls to read the directory and write the file names to the screen."
  },
  {
    actor: "child",
    parent: parent("Waiting", "Called wait()"),
    child: child("ls", "Zombie", "Exited with status 0. PCB kept."),
    code: "exit(0);",
    text: "ls calls exit(0). The child is finished, but its PCB stays so the parent can read the exit status. A finished process that waits for this is called a zombie."
  },
  {
    actor: "parent",
    parent: parent("Running", "wait() returned. Prints the prompt"),
    child: child("ls", "Gone", "PCB removed"),
    code: "wait() returns",
    text: "The parent's wait() returns with the exit status. The kernel removes the child's PCB. The shell prints the prompt again."
  }
];

const BADGE: Record<StateName, string> = {
  Running: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  Ready: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  Waiting: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Zombie: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
  Gone: "bg-muted text-muted-foreground"
};

function ProcessCard({
  title,
  card,
  active
}: {
  title: string;
  card: Card | null;
  active: boolean;
}) {
  if (!card) {
    return (
      <div className="rounded-lg border-2 border-dashed p-3">
        <p className="text-muted-foreground text-xs font-medium">{title}</p>
        <p className="text-muted-foreground mt-2 text-sm">Not created yet</p>
      </div>
    );
  }

  const gone = card.state === "Gone";

  return (
    <div
      className={cn(
        "rounded-lg border-2 p-3 transition-colors",
        gone && "border-dashed opacity-60",
        !gone && active
          ? "border-primary bg-primary/10"
          : !gone && "border-border bg-muted/30"
      )}>
      <p className="text-muted-foreground text-xs font-medium">{title}</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <p className="leading-tight font-semibold">
          {card.program}{" "}
          <span className="text-muted-foreground font-normal">
            PID {card.pid}
          </span>
        </p>
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-semibold",
            BADGE[card.state]
          )}>
          {card.state}
        </span>
      </div>
      <p className="text-muted-foreground mt-2 text-sm">{card.note}</p>
    </div>
  );
}

export function ForkExecWait() {
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <ProcessCard
          title="Parent (the shell)"
          card={current.parent}
          active={current.actor === "parent" || current.actor === "both"}
        />
        <ProcessCard
          title="Child"
          card={current.child}
          active={current.actor === "child" || current.actor === "both"}
        />
      </div>

      <p className="bg-background mt-4 rounded-md border px-3 py-2 font-mono text-xs sm:text-sm">
        {current.code}
      </p>

      <div
        className="bg-muted/50 mt-4 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-muted-foreground mb-1 text-sm">
          Step {step + 1} of {STEPS.length}
        </p>
        <p className="font-medium">{current.text}</p>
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
