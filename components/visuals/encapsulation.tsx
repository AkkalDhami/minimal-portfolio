"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// wraps: how many headers surround the data at this step
const STEPS = [
  { wraps: 0, caption: "The app creates data." },
  { wraps: 1, caption: "Transport adds ports. This is a segment (TCP)." },
  { wraps: 2, caption: "Network adds IP addresses. This is a packet." },
  { wraps: 3, caption: "Data Link adds MAC addresses. This is a frame." },
  { wraps: 3, caption: "Physical sends the frame as bits." },
  { wraps: 2, caption: "The receiver removes the MAC header." },
  { wraps: 1, caption: "Then it removes the IP header." },
  { wraps: 0, caption: "Then the TCP header. The app gets the data." }
];

const HEADERS = ["TCP: ports", "IP: addresses", "Ethernet: MAC"];

export function Encapsulation() {
  const [step, setStep] = useState(0);
  const { wraps, caption } = STEPS[step];
  const last = step === STEPS.length - 1;

  let box = (
    <div className="bg-primary text-primary-foreground rounded-md p-3 text-center font-medium">
      Data
    </div>
  );
  HEADERS.slice(0, wraps).forEach((header, i) => {
    box = (
      <div
        className={cn(
          "border-primary rounded-lg border-2 p-2",
          i === wraps - 1 && "bg-primary/10"
        )}>
        <p className="mb-2 font-mono text-xs">{header}</p>
        {box}
      </div>
    );
  });

  return (
    <div className="not-typeset bg-card my-8 rounded-xl border p-4 sm:p-6">
      <div className="flex min-h-48 flex-col justify-center">{box}</div>
      <p className="my-4 font-medium" aria-live="polite">
        {step + 1}/{STEPS.length}: {caption}
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}>
          Back
        </Button>
        <Button onClick={() => setStep(last ? 0 : step + 1)}>
          {last ? "Replay" : "Next step"}
        </Button>
      </div>
    </div>
  );
}
