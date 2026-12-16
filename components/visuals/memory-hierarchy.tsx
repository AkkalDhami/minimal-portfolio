"use client";

import { useState } from "react";
import {
  IconBolt,
  IconCpu,
  IconDatabase,
  IconMemory,
  IconServer
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LEVELS = [
  {
    name: "Registers",
    icon: IconCpu,
    width: 62,
    real: "~1 ns",
    human: "1 second",
    size: "A few bytes each, under 1 KB in total",
    keepsData: false,
    managedBy: "The compiler and the CPU",
    note: "Live inside the CPU. The CPU can only calculate on data that is already in registers."
  },
  {
    name: "Cache (L1, L2, L3)",
    icon: IconBolt,
    width: 72,
    real: "~1 to 30 ns",
    human: "10 seconds",
    size: "KB to a few MB",
    keepsData: false,
    managedBy: "Hardware, automatically",
    note: "A small, very fast copy of data the CPU used recently or will probably use soon."
  },
  {
    name: "RAM (main memory)",
    icon: IconMemory,
    width: 82,
    real: "~100 ns",
    human: "About 2 minutes",
    size: "Several GB",
    keepsData: false,
    managedBy: "The operating system",
    note: "Where running programs and their data live. Much bigger than cache, but slower."
  },
  {
    name: "SSD",
    icon: IconServer,
    width: 91,
    real: "~100 microseconds",
    human: "About 1 day",
    size: "Hundreds of GB",
    keepsData: true,
    managedBy: "The OS (file system)",
    note: "Permanent storage with no moving parts. Fast for storage, but far slower than RAM."
  },
  {
    name: "HDD",
    icon: IconDatabase,
    width: 100,
    real: "~10 milliseconds",
    human: "About 4 months",
    size: "Terabytes",
    keepsData: true,
    managedBy: "The OS (file system)",
    note: "Permanent storage with a spinning disk. Cheapest per GB, and the slowest."
  }
];

export function MemoryHierarchy() {
  const [selected, setSelected] = useState(2);
  const [humanScale, setHumanScale] = useState(false);
  const level = LEVELS[selected];

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-muted-foreground text-sm">
          Tap a level to see its details.
        </p>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={humanScale ? "outline" : "default"}
            aria-pressed={!humanScale}
            onClick={() => setHumanScale(false)}>
            Real time
          </Button>
          <Button
            size="sm"
            variant={humanScale ? "default" : "outline"}
            aria-pressed={humanScale}
            onClick={() => setHumanScale(true)}>
            Human scale
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        {LEVELS.map((l, i) => {
          const active = i === selected;
          const Icon = l.icon;
          return (
            <button
              key={l.name}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(i)}
              style={{ width: `${l.width}%` }}
              className={cn(
                "flex items-center gap-3 rounded-lg border-2 px-3 py-3 text-left transition-colors",
                active
                  ? "border-primary bg-primary/10"
                  : "border-border bg-muted/30 hover:bg-muted/60"
              )}>
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-md",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}>
                <Icon size={20} stroke={1.75} />
              </span>
              <span className="flex-1 text-sm font-medium sm:text-base">
                {l.name}
              </span>
              <span className="text-muted-foreground text-xs tabular-nums sm:text-sm">
                {humanScale ? l.human : l.real}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-muted-foreground mt-3 text-center text-xs">
        Going down: slower, bigger, and cheaper per GB.
      </p>

      <div
        className="bg-muted/50 mt-4 rounded-lg border p-4"
        aria-live="polite">
        <p className="mb-3 font-semibold">{level.name}</p>
        <p className="mb-4 text-sm">{level.note}</p>
        <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Access time</dt>
            <dd className="font-medium">
              {humanScale ? level.human : level.real}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Typical size</dt>
            <dd className="font-medium">{level.size}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">
              Keeps data when power is off?
            </dt>
            <dd className="font-medium">{level.keepsData ? "Yes" : "No"}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Managed by</dt>
            <dd className="font-medium">{level.managedBy}</dd>
          </div>
        </dl>
        {humanScale && (
          <p className="text-muted-foreground mt-4 text-xs">
            Imagine 1 ns felt like 1 second. This is how long the CPU would wait
            for one access.
          </p>
        )}
      </div>
    </div>
  );
}
