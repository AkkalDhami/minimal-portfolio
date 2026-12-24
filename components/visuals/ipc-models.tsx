"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Actor = "A" | "mid" | "B";

interface Step {
  actor: Actor;
  a: string;
  mid: string;
  b: string;
  kernel: boolean;
  sys: number;
  copies: number;
  text: string;
}

interface Scenario {
  name: string;
  midTitle: string;
  steps: Step[];
}

const SCENARIOS: Scenario[] = [
  {
    name: "Message passing",
    midTitle: "Kernel buffer",
    steps: [
      {
        actor: "A",
        a: "hello",
        mid: "-",
        b: "-",
        kernel: false,
        sys: 0,
        copies: 0,
        text: "Process A wants to send 'hello' to Process B. They cannot see each other's memory, so they need the kernel's help."
      },
      {
        actor: "A",
        a: "hello",
        mid: "-",
        b: "-",
        kernel: true,
        sys: 1,
        copies: 0,
        text: "A calls send(). This is a system call, so the CPU enters the kernel."
      },
      {
        actor: "mid",
        a: "hello",
        mid: "hello",
        b: "-",
        kernel: true,
        sys: 1,
        copies: 1,
        text: "The kernel copies the message from A's memory into a kernel buffer (a queue). A can now continue its work."
      },
      {
        actor: "B",
        a: "hello",
        mid: "hello",
        b: "-",
        kernel: true,
        sys: 2,
        copies: 1,
        text: "B calls receive(). Another system call. If the message is not there yet, B would wait in the Waiting state."
      },
      {
        actor: "B",
        a: "hello",
        mid: "-",
        b: "hello",
        kernel: true,
        sys: 2,
        copies: 2,
        text: "The kernel copies the message from the buffer into B's memory. Done: 2 system calls and 2 copies for this one message. Every new message costs this again."
      }
    ]
  },
  {
    name: "Shared memory",
    midTitle: "Shared region",
    steps: [
      {
        actor: "A",
        a: "hello",
        mid: "-",
        b: "-",
        kernel: false,
        sys: 0,
        copies: 0,
        text: "Process A has data for Process B. This time they will use a region of memory that both can see."
      },
      {
        actor: "mid",
        a: "hello",
        mid: "empty",
        b: "-",
        kernel: true,
        sys: 1,
        copies: 0,
        text: "A asks the kernel to create a shared memory region. This is a system call. The kernel reserves the memory."
      },
      {
        actor: "B",
        a: "hello",
        mid: "empty",
        b: "-",
        kernel: true,
        sys: 2,
        copies: 0,
        text: "B asks the kernel to attach (map) the same region. Now the same physical memory appears in the address spaces of both A and B."
      },
      {
        actor: "A",
        a: "hello",
        mid: "hello",
        b: "-",
        kernel: false,
        sys: 2,
        copies: 0,
        text: "A writes 'hello' straight into the shared region. It is a normal memory write. No system call, and the kernel is not involved."
      },
      {
        actor: "B",
        a: "hello",
        mid: "hello",
        b: "hello",
        kernel: false,
        sys: 2,
        copies: 0,
        text: "B reads the data straight from the same memory. No system call and no copy. Sending more data costs no extra system calls."
      },
      {
        actor: "mid",
        a: "hello",
        mid: "hello",
        b: "hello",
        kernel: false,
        sys: 2,
        copies: 0,
        text: "The catch: the OS does not protect this region. If A and B write at the same time, the data can break (a race condition). You must add your own synchronization, like a mutex or semaphore."
      }
    ]
  }
];

function Box({
  title,
  value,
  active
}: {
  title: string;
  value: string;
  active: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border-2 p-3 transition-colors",
        active ? "border-primary bg-primary/10" : "border-border bg-muted/30"
      )}>
      <p className="mb-2 font-semibold">{title}</p>
      <p className="text-muted-foreground mb-1 text-xs">Data inside</p>
      <p
        className={cn(
          "inline-block rounded border px-2 py-0.5 font-mono text-sm",
          value === "-" ? "text-muted-foreground" : "bg-background"
        )}>
        {value === "-" ? "nothing" : value}
      </p>
    </div>
  );
}

export function IpcModels() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [step, setStep] = useState(0);

  const scenario = SCENARIOS[scenarioIdx];
  const cur = scenario.steps[step];
  const isLast = step === scenario.steps.length - 1;

  function pick(i: number) {
    setScenarioIdx(i);
    setStep(0);
  }

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {SCENARIOS.map((s, i) => (
          <Button
            key={s.name}
            role="tab"
            aria-selected={i === scenarioIdx}
            size="sm"
            variant={i === scenarioIdx ? "default" : "outline"}
            onClick={() => pick(i)}>
            {s.name}
          </Button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Box
          title="Process A (sender)"
          value={cur.a}
          active={cur.actor === "A"}
        />
        <Box
          title={scenario.midTitle}
          value={cur.mid}
          active={cur.actor === "mid"}
        />
        <Box
          title="Process B (receiver)"
          value={cur.b}
          active={cur.actor === "B"}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <span>
          <span className="text-muted-foreground">
            Kernel involved in this step:{" "}
          </span>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-semibold",
              cur.kernel
                ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
            )}>
            {cur.kernel ? "Yes" : "No"}
          </span>
        </span>
        <span>
          <span className="text-muted-foreground">System calls so far: </span>
          <span className="font-medium tabular-nums">{cur.sys}</span>
        </span>
        <span>
          <span className="text-muted-foreground">Copies so far: </span>
          <span className="font-medium tabular-nums">{cur.copies}</span>
        </span>
      </div>

      <div
        className="bg-muted/50 mt-4 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-muted-foreground mb-1 text-sm">
          Step {step + 1} of {scenario.steps.length}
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
