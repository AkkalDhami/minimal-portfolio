"use client";

import { Heading } from "@/components/ui/heading";
import { SubHeading } from "@/components/ui/sub-heading";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { NetworkingModule } from "@/components/networking/networking-module";
import { OS_DATA } from "@/data/os";
import { Stat } from "@/components/shared/stat";
import { IconBook, IconLayoutGrid } from "@tabler/icons-react";

const totalModules = OS_DATA.length;
const totalChapters = OS_DATA.reduce(
  (acc, module) => acc + module.topics.length,
  0
);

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

        <div className="mt-2 flex flex-wrap justify-end gap-4">
          <Stat
            icon={IconLayoutGrid}
            label="Total Modules"
            value={totalModules}
          />

          <Stat icon={IconBook} label="Total Chapters" value={totalChapters} />
        </div>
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
