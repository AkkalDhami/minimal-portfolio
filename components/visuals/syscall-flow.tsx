"use client";

import { useState } from "react";
import {
  IconAppWindow,
  IconBooks,
  IconCpu,
  IconDoor,
  IconShieldCheck
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type StageId = "app" | "lib" | "gate" | "kernel" | "hw";
type Mode = "user" | "kernel" | "to-kernel" | "to-user";

const STAGES = [
  {
    id: "app" as StageId,
    title: "Your program",
    detail: "Your own code",
    zone: "User space (limited power)",
    gate: false,
    icon: IconAppWindow
  },
  {
    id: "lib" as StageId,
    title: "C library",
    detail: "printf, fopen, malloc",
    zone: null,
    gate: false,
    icon: IconBooks
  },
  {
    id: "gate" as StageId,
    title: "System call gate",
    detail: "The only door into the kernel",
    zone: null,
    gate: true,
    icon: IconDoor
  },
  {
    id: "kernel" as StageId,
    title: "Kernel",
    detail: "File system, drivers, scheduler",
    zone: "Kernel space (full power)",
    gate: false,
    icon: IconShieldCheck
  },
  {
    id: "hw" as StageId,
    title: "Hardware",
    detail: "Disk, screen, keyboard",
    zone: "Hardware",
    gate: false,
    icon: IconCpu
  }
];

const MODE_LABEL: Record<Mode, string> = {
  user: "User mode",
  kernel: "Kernel mode",
  "to-kernel": "Switching: user to kernel",
  "to-user": "Switching: kernel to user"
};

const MODE_STYLE: Record<Mode, string> = {
  user: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  kernel: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
  "to-kernel": "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  "to-user": "bg-violet-500/15 text-violet-700 dark:text-violet-300"
};

const s = (stage: StageId, mode: Mode, text: string) => ({ stage, mode, text });

const SCENARIOS = [
  {
    name: "Print Hello",
    steps: [
      s(
        "app",
        "user",
        'Your program calls printf("Hello"). It is still in user mode.'
      ),
      s(
        "lib",
        "user",
        "printf formats the text, then calls write() from the C library."
      ),
      s(
        "gate",
        "to-kernel",
        "write() puts the system call number and its arguments in registers, then runs the syscall instruction. The CPU switches to kernel mode."
      ),
      s(
        "kernel",
        "kernel",
        "The kernel checks the arguments and your permission, then passes the text to the terminal driver."
      ),
      s("hw", "kernel", "The driver sends the bytes to the screen."),
      s(
        "gate",
        "to-user",
        "The kernel finishes and returns the number of bytes written. The CPU switches back to user mode."
      ),
      s(
        "app",
        "user",
        "Your program continues after printf. It never saw any of the steps in between."
      )
    ]
  },
  {
    name: "Open a file",
    steps: [
      s("app", "user", 'Your program calls fopen("notes.txt", "r").'),
      s("lib", "user", "The library turns this into the open() system call."),
      s(
        "gate",
        "to-kernel",
        "The syscall instruction runs. The CPU switches to kernel mode."
      ),
      s(
        "kernel",
        "kernel",
        "The kernel finds the file in the file system, checks your permission, and reads from the disk if needed."
      ),
      s(
        "gate",
        "to-user",
        "The kernel returns a small number called a file descriptor (for example 3). The CPU switches back to user mode."
      ),
      s(
        "app",
        "user",
        "Your program now holds file descriptor 3. It uses it for every later read() and write() on that file."
      )
    ]
  },
  {
    name: "Break the rules",
    steps: [
      s(
        "app",
        "user",
        "Your program tries to run a privileged instruction directly, for example one that talks to the disk controller."
      ),
      s(
        "gate",
        "user",
        "The CPU checks the mode bit. It says user mode, so the CPU refuses to run the instruction."
      ),
      s(
        "gate",
        "to-kernel",
        "The CPU raises an exception. This jumps into the kernel's exception handler and switches to kernel mode."
      ),
      s(
        "kernel",
        "kernel",
        "The kernel sees that the program broke the rules and stops (kills) it. The rest of the system is safe."
      ),
      s(
        "app",
        "user",
        "The program is gone. On Linux you usually see 'Segmentation fault'. Other programs keep running."
      )
    ]
  }
];

export function SyscallFlow() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [step, setStep] = useState(0);

  const scenario = SCENARIOS[scenarioIdx];
  const current = scenario.steps[step];
  const isLast = step === scenario.steps.length - 1;

  function pickScenario(i: number) {
    setScenarioIdx(i);
    setStep(0);
  }

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {SCENARIOS.map((sc, i) => (
          <Button
            key={sc.name}
            role="tab"
            aria-selected={i === scenarioIdx}
            size="sm"
            variant={i === scenarioIdx ? "default" : "outline"}
            onClick={() => pickScenario(i)}>
            {sc.name}
          </Button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {STAGES.map((stage, index) => {
          const active = stage.id === current.stage;
          const Icon = stage.icon;
          return (
            <div key={stage.id}>
              {stage.zone && (
                <p
                  className={cn(
                    "text-muted-foreground mb-1.5 text-xs font-medium",
                    index > 0 && "mt-2"
                  )}>
                  {stage.zone}
                </p>
              )}
              <div
                className={cn(
                  "flex items-center gap-3 rounded-lg border-2 p-3 transition-colors",
                  stage.gate && "border-dashed",
                  active
                    ? "border-primary bg-primary/10"
                    : "border-border bg-muted/30"
                )}>
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-md",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}>
                  <Icon size={22} stroke={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="leading-tight font-semibold">{stage.title}</p>
                  <p className="text-muted-foreground text-sm">
                    {stage.detail}
                  </p>
                </div>
                <span
                  className={cn(
                    "size-3 shrink-0 rounded-full",
                    active
                      ? "bg-primary shadow-primary/25 shadow-[0_0_0_4px]"
                      : "bg-transparent"
                  )}
                  aria-hidden="true"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="bg-muted/50 mt-5 rounded-lg border p-4"
        aria-live="polite">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="text-muted-foreground text-sm">
            Step {step + 1} of {scenario.steps.length}
          </span>
          <span
            className={cn(
              "rounded-full px-3 py-0.5 text-xs font-semibold",
              MODE_STYLE[current.mode]
            )}>
            {MODE_LABEL[current.mode]}
          </span>
        </div>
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
