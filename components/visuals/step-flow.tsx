"use client";

import type { Icon } from "@tabler/icons-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type Part = { id: string; name: string; role: string; icon: Icon };
export type Scenario = {
  label: string;
  steps: readonly (readonly [part: string, caption: string])[];
};

export function StepFlow({
  parts,
  scenarios
}: {
  parts: readonly Part[];
  scenarios: readonly Scenario[];
}) {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const steps = scenarios[index].steps;
  const [active, caption] = steps[step];
  const last = step === steps.length - 1;

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div role="tablist" className="mb-4 flex flex-wrap gap-2">
        {scenarios.map((scenario, i) => (
          <Button
            key={scenario.label}
            size="sm"
            role="tab"
            aria-selected={i === index}
            variant={i === index ? "default" : "outline"}
            onClick={() => {
              setIndex(i);
              setStep(0);
            }}>
            {scenario.label}
          </Button>
        ))}
      </div>

      <div className="space-y-2">
        {parts.map(part => (
          <div
            key={part.id}
            className={cn(
              "flex items-center gap-3 rounded-lg border-2 p-3",
              part.id === active
                ? "border-primary bg-primary/10"
                : "border-border bg-muted/30"
            )}>
            <part.icon
              aria-hidden
              size={24}
              stroke={1.5}
              className="shrink-0"
            />
            <div>
              <p className="font-medium">{part.name}</p>
              <p className="text-muted-foreground text-sm">{part.role}</p>
            </div>
          </div>
        ))}
      </div>

      <div
        className="bg-muted/50 mt-5 rounded-lg border p-4"
        aria-live="polite">
        <p className="text-muted-foreground text-sm">
          Step {step + 1} of {steps.length}
        </p>
        <p className="font-medium">{caption}</p>
      </div>

      <div className="mt-4 flex gap-2">
        <Button
          variant="outline"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}>
          Back
        </Button>
        <Button
          variant={last ? "outline" : "default"}
          onClick={() => setStep(last ? 0 : step + 1)}>
          {last ? "Replay" : "Next step"}
        </Button>
      </div>
    </div>
  );
}
