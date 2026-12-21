"use client";

import { cn } from "@/lib/utils";
import { cardSlide5Sound } from "@/sounds/card-slide-5";
import { useSound } from "@/hooks/use-sound";
import { IDocument } from "@/types/app.types";
import Link from "next/link";
import { Route } from "next";
import { IconLock } from "@tabler/icons-react";

export function NetworkingCard({
  data,
  className,
  docs,
  moduleOrder = 1
}: {
  data: IDocument;
  className?: string;
  docs: string;
  moduleOrder?: number;
}) {
  const [play] = useSound(cardSlide5Sound);

  return (
    <Link
      href={`${docs}/${data?.slug}` as Route}
      onClick={() => play()}
      className={cn(
        "group hover:bg-card-hover not-typeset p-4",
        "animate-fade-in-blur",
        data?.locked && "pointer-events-none",
        className
      )}>
      <div className="flex w-full items-center justify-between">
        <h2
          className={cn(
            "text-muted-primary mb-2 line-clamp-1 w-full text-lg underline-offset-4",
            !data?.locked && "group-hover:text-primary group-hover:underline"
          )}>
          {`${moduleOrder}.${data?.order}`} &nbsp; {data?.title}
        </h2>
        {data?.locked && <IconLock className="text-muted-foreground size-4" />}
      </div>
      {data?.description && (
        <p className="text-muted-secondary line-clamp-2">
          {data?.description || ""}
        </p>
      )}
    </Link>
  );
}
