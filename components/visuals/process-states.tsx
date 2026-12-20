"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type State = "New" | "Ready" | "Running" | "Waiting" | "Terminated";

const STATES: { name: State; hint: string }[] = [
  { name: "New", hint: "Being created" },
  { name: "Ready", hint: "Waiting for the CPU" },
  { name: "Running", hint: "Using the CPU" },
  { name: "Waiting", hint: "Waiting for I/O" },
  { name: "Terminated", hint: "Finished" }
];

const TRANSITIONS: { from: State; to: State; label: string; text: string }[] = [
  {
    from: "New",
    to: "Ready",
    label: "Admit",
    text: "The OS creates the PCB and gives the process what it needs. It is now ready and waits for the CPU."
  },
  {
    from: "Ready",
    to: "Running",
    label: "Scheduler dispatches",
    text: "The scheduler picks this process and gives it the CPU. Its saved registers and PC are loaded."
  },
  {
    from: "Running",
    to: "Ready",
    label: "Time slice ends",
    text: "A timer interrupt fires. The OS takes the CPU back and puts the process at the back of the ready queue."
  },
  {
    from: "Running",
    to: "Waiting",
    label: "Wait for I/O",
    text: "The process asks for something slow, like reading a file. It cannot continue, so the OS moves it off the CPU and gives the CPU to another process."
  },
  {
    from: "Waiting",
    to: "Ready",
    label: "I/O completes",
    text: "The device sends an interrupt: the data is ready. The process does NOT run yet. It goes to Ready and waits for its turn."
  },
  {
    from: "Running",
    to: "Terminated",
    label: "Exit",
    text: "The process finishes (or is killed). The OS frees its memory and most of its resources."
  }
];

export function ProcessStates() {
  const [state, setState] = useState<State>("New");
  const [history, setHistory] = useState<State[]>(["New"]);
  const [text, setText] = useState(
    "A process has just been created. Press a button to move it to the next state."
  );

  const options = TRANSITIONS.filter(t => t.from === state);

  function go(t: (typeof TRANSITIONS)[number]) {
    setState(t.to);
    setHistory(h => [...h, t.to]);
    setText(t.text);
  }

  function reset() {
    setState("New");
    setHistory(["New"]);
    setText(
      "A process has just been created. Press a button to move it to the next state."
    );
  }

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {STATES.map(s => {
          const active = s.name === state;
          return (
            <div
              key={s.name}
              className={cn(
                "rounded-lg border-2 p-3 text-center transition-colors",
                active
                  ? "border-primary bg-primary/10"
                  : "border-border bg-muted/30"
              )}>
              <p className="leading-tight font-semibold">{s.name}</p>
              <p className="text-muted-foreground mt-1 text-xs">{s.hint}</p>
            </div>
          );
        })}
      </div>

      <p className="text-muted-foreground mt-4 text-sm">
        CPU:{" "}
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-semibold",
            state === "Running"
              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
              : "bg-muted text-muted-foreground"
          )}>
          {state === "Running"
            ? "Used by this process"
            : "Not used by this process"}
        </span>
      </p>

      <div
        className="bg-muted/50 mt-4 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-muted-foreground mb-1 text-sm">
          {history.join(" → ")}
        </p>
        <p className="font-medium">{text}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {options.length > 0 ? (
          options.map(t => (
            <Button key={t.label} size="sm" onClick={() => go(t)}>
              {t.label}
            </Button>
          ))
        ) : (
          <p className="text-muted-foreground text-sm">
            No more moves. This process is finished.
          </p>
        )}
        <Button
          size="sm"
          variant="outline"
          disabled={history.length === 1}
          onClick={reset}>
          Reset
        </Button>
      </div>
    </div>
  );
}
