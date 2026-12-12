"use client";

import { Heading } from "@/components/ui/heading";
import { SubHeading } from "@/components/ui/sub-heading";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { NetworkingModule } from "@/components/networking/networking-module";
import { OS_DATA } from "@/data/os";

export function OsSection({ home = false }: { home?: boolean }) {
  return (
    <Section
      id="os"
      className={cn("not-typeset px-0", home && "screen-line-before")}>
      <div className={cn("mb-6 px-4", home && "mb-4")}>
        <Heading>Operating Systems</Heading>

        <SubHeading className="text-muted-foreground mx-0 max-w-2xl text-lg">
          A comprehensive guide to operating systems, covering foundational
          concepts, processes, memory management, file systems, and real-world
          applications.
        </SubHeading>
      </div>

      <div
        className={cn(
          "screen-line-after screen-line-before",
          "divide-edge divide-y"
        )}>
        {OS_DATA.map(module => (
          <NetworkingModule key={module.slug} module={module} />
        ))}
      </div>
    </Section>
  );
}
