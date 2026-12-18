"use client";

import { useState } from "react";
import {
  IconBinaryTree,
  IconCpu,
  IconPower,
  IconRocket,
  IconServer,
  IconShieldCheck,
  IconTerminal2
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Power on",
    runner: "Hardware",
    icon: IconPower,
    text: "You press the power button. The CPU starts and runs code from a fixed address in firmware (stored on a chip on the motherboard)."
  },
  {
    title: "Firmware and POST",
    runner: "BIOS or UEFI",
    icon: IconCpu,
    text: "The firmware runs POST (Power-On Self Test). It checks the CPU, RAM, and devices to make sure they work."
  },
  {
    title: "Find the boot device",
    runner: "BIOS or UEFI",
    icon: IconServer,
    text: "The firmware looks at the boot order (SSD, USB, network) and loads a small first program from the chosen device."
  },
  {
    title: "Bootloader",
    runner: "Bootloader (GRUB)",
    icon: IconRocket,
    text: "The bootloader may show a menu. It then loads the kernel (and a small starter file system called initramfs) into RAM and starts it."
  },
  {
    title: "Kernel starts",
    runner: "Kernel",
    icon: IconShieldCheck,
    text: "The kernel sets up memory and the CPU, starts the drivers, and mounts the root file system."
  },
  {
    title: "First process",
    runner: "Kernel to user space",
    icon: IconBinaryTree,
    text: "The kernel starts the very first user process, called init or systemd. It always has PID 1. Every other process comes from it."
  },
  {
    title: "Services and login",
    runner: "User space",
    icon: IconTerminal2,
    text: "PID 1 starts the services (network, SSH, display). You then see the login screen or a shell. The system is up."
  }
];

export function BootProcess() {
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <div className="not-typeset bg-card text-card-foreground my-8 rounded-xl border p-4 sm:p-6">
      <div className="flex flex-col gap-2">
        {STEPS.map((st, i) => {
          const active = i === step;
          const done = i < step;
          const Icon = st.icon;
          return (
            <div
              key={st.title}
              className={cn(
                "flex items-center gap-3 rounded-lg border-2 p-3 transition-colors",
                active
                  ? "border-primary bg-primary/10"
                  : "border-border bg-muted/30",
                !active && !done && "opacity-60"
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
                <p className="leading-tight font-semibold">
                  {i + 1}. {st.title}
                </p>
                <p className="text-muted-foreground text-sm">{st.runner}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="bg-muted/50 mt-5 rounded-lg border p-4"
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
