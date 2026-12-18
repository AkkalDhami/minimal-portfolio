"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Item {
  name: string;
  driver?: boolean;
}

interface Structure {
  name: string;
  summary: string;
  examples: string;
  good: string;
  bad: string;
  userItems: Item[];
  kernelItems: Item[];
  kernelStack?: boolean;
  crashAll: boolean;
  crashResult: string;
}

const STRUCTURES: Structure[] = [
  {
    name: "Monolithic",
    summary:
      "Everything (scheduler, memory, file system, network, drivers) runs together in one big kernel.",
    examples: "Linux, traditional Unix, BSD",
    good: "Fast. Parts call each other directly with normal function calls.",
    bad: "Big. One bug in any part can crash the whole system.",
    userItems: [{ name: "App 1" }, { name: "App 2" }, { name: "App 3" }],
    kernelItems: [
      { name: "Scheduler" },
      { name: "Memory manager" },
      { name: "File system" },
      { name: "Network stack" },
      { name: "Disk driver", driver: true },
      { name: "Other drivers" }
    ],
    crashAll: true,
    crashResult:
      "The driver runs inside the kernel with full power. One bug can damage the kernel, so the whole system can crash (a kernel panic)."
  },
  {
    name: "Layered",
    summary:
      "The OS is built as layers. Each layer only uses the layer directly below it.",
    examples:
      "THE operating system (a classic design), network protocol stacks",
    good: "Easy to build and debug one layer at a time.",
    bad: "Hard to decide the layers. Requests pass through many layers, so it is slower.",
    userItems: [{ name: "App 1" }, { name: "App 2" }],
    kernelItems: [
      { name: "Layer 3: File system" },
      { name: "Layer 2: I/O and drivers", driver: true },
      { name: "Layer 1: Memory management" },
      { name: "Layer 0: CPU scheduling" }
    ],
    kernelStack: true,
    crashAll: true,
    crashResult:
      "Every layer still runs in kernel mode. A bug in the I/O layer breaks the layers above it, and it can crash the whole system."
  },
  {
    name: "Microkernel",
    summary:
      "The kernel is tiny. File system, drivers, and network run as normal programs in user space.",
    examples: "Minix 3, QNX, L4, seL4",
    good: "Safe and easy to extend. A failing service does not take down the kernel.",
    bad: "Slower. Services talk by passing messages, which means more mode switches.",
    userItems: [
      { name: "App 1" },
      { name: "App 2" },
      { name: "File server" },
      { name: "Disk driver", driver: true },
      { name: "Network server" }
    ],
    kernelItems: [{ name: "Microkernel: scheduling, memory, IPC" }],
    crashAll: false,
    crashResult:
      "The driver is only a normal program in user space. It crashes alone, the OS restarts it, and the rest of the system keeps running."
  },
  {
    name: "Hybrid",
    summary:
      "A mix. It starts from a microkernel design, but moves important services back into the kernel for speed.",
    examples: "Windows NT family, macOS (XNU)",
    good: "A good balance of speed and structure.",
    bad: "Many services still run in the kernel, so it has some of the monolithic risks.",
    userItems: [
      { name: "App 1" },
      { name: "App 2" },
      { name: "Some services" }
    ],
    kernelItems: [
      { name: "Core: scheduling, memory, IPC" },
      { name: "File system" },
      { name: "Network stack" },
      { name: "Disk driver", driver: true }
    ],
    crashAll: true,
    crashResult:
      "Many drivers run in kernel space for speed, so a driver bug can still crash the system (like a blue screen on Windows). Services kept in user space can restart safely."
  }
];

function Chip({ item, crashed }: { item: Item; crashed: boolean }) {
  const bad = crashed && item.driver;
  return (
    <div
      className={cn(
        "bg-muted rounded-md border px-3 py-1.5 text-sm",
        bad &&
          "border-destructive bg-destructive/10 text-destructive font-medium"
      )}>
      {item.name}
      {bad && " (crashed)"}
    </div>
  );
}

export function KernelStructures() {
  const [idx, setIdx] = useState(0);
  const [crashed, setCrashed] = useState(false);
  const s = STRUCTURES[idx];
  const kernelDown = crashed && s.crashAll;

  function pick(i: number) {
    setIdx(i);
    setCrashed(false);
  }

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {STRUCTURES.map((st, i) => (
          <Button
            key={st.name}
            role="tab"
            aria-selected={i === idx}
            size="sm"
            variant={i === idx ? "default" : "outline"}
            onClick={() => pick(i)}>
            {st.name}
          </Button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <div className="rounded-lg border border-sky-500/30 bg-sky-500/5 p-3">
          <p className="text-muted-foreground mb-2 text-xs font-medium">
            User space
          </p>
          <div className="flex flex-wrap gap-2">
            {s.userItems.map(item => (
              <Chip key={item.name} item={item} crashed={crashed} />
            ))}
          </div>
        </div>

        <div
          className={cn(
            "rounded-lg border p-3",
            kernelDown
              ? "border-destructive bg-destructive/10"
              : "border-rose-500/30 bg-rose-500/5"
          )}>
          <p className="text-muted-foreground mb-2 text-xs font-medium">
            Kernel space{kernelDown && " - system down"}
          </p>
          <div
            className={cn(
              s.kernelStack ? "flex flex-col gap-1.5" : "flex flex-wrap gap-2"
            )}>
            {s.kernelItems.map(item => (
              <Chip key={item.name} item={item} crashed={crashed} />
            ))}
          </div>
        </div>

        <div className="bg-muted/30 text-muted-foreground rounded-lg border-2 px-3 py-2 text-center text-sm">
          Hardware
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        {crashed ? (
          <Button size="sm" variant="outline" onClick={() => setCrashed(false)}>
            Reset
          </Button>
        ) : (
          <Button
            size="sm"
            variant="destructive"
            onClick={() => setCrashed(true)}>
            Crash the disk driver
          </Button>
        )}
      </div>

      <div
        className="bg-muted/50 mt-4 rounded-lg border p-4"
        aria-live="polite">
        <p className="mb-1 font-semibold">{s.name} kernel</p>
        <p className="text-sm">{s.summary}</p>
        {crashed && <p className="mt-3 text-sm font-medium">{s.crashResult}</p>}
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-muted-foreground">Examples</dt>
            <dd className="font-medium">{s.examples}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Good</dt>
            <dd className="font-medium">{s.good}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Bad</dt>
            <dd className="font-medium">{s.bad}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
