"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";

// Adjust these imports to match your project
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "@/components/ui/tooltip";
import { Project } from "@/data/projects";
import { ProjectLinks } from "./project-card";
import { getIconForLanguageExtension } from "../docs/icon";

// Description is optional in your Project type, so fall back to the first feature
function getSummary(project: Project) {
  return project.description ?? project.features[0];
}

/* -------------------------------------------------------------------------- */
/*  Shared pieces                                                             */
/* -------------------------------------------------------------------------- */

function Thumb({
  project,
  className = ""
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-video w-full overflow-hidden bg-white ${className}`}>
      <Image
        src={project.thumbnail}
        alt={project.title}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover object-top grayscale transition-all duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
      />
      {project.status === "ongoing" && <OngoingBadge />}
    </div>
  );
}

function OngoingBadge() {
  return (
    <span className="absolute top-2 right-2 z-10 rounded-full border border-amber-400 bg-amber-50 px-2 py-1 text-xs font-medium text-amber-600">
      Ongoing
    </span>
  );
}

function TechIcons({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {project.technologies.map(tech => (
        <TooltipProvider key={tech.name}>
          <Tooltip>
            <TooltipTrigger
              render={
                <div className="from-background to-muted relative rounded-lg bg-linear-to-b p-1.5 ring-1 ring-black/10 grayscale transition group-hover:grayscale-0 dark:ring-white/15">
                  {getIconForLanguageExtension({
                    name: tech.name,
                    className: "size-5"
                  })}
                </div>
              }
            />
            <TooltipContent>
              <p className="text-sm">{tech.name}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Design 1: Gallery card                                                    */
/*  Image on top, text below, links pinned to the bottom. Safe and tidy.      */
/* -------------------------------------------------------------------------- */

export function GalleryCard({ project }: { project: Project }) {
  return (
    <div className="group flex h-full flex-col gap-5 p-4">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={project.title}
        className="overflow-hidden rounded-xl ring-1 ring-black/5 dark:ring-white/10">
        <Thumb project={project} />
      </Link>
      <div className="flex flex-1 flex-col gap-3">
        <h3 className="text-xl font-medium">{project.title}</h3>
        {getSummary(project) && (
          <p className="text-muted-foreground line-clamp-3">
            {getSummary(project)}
          </p>
        )}
        <TechIcons project={project} />
        <div className="mt-auto flex justify-end pt-4">
          <ProjectLinks project={project} />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Design 2: Browser frame                                                   */
/*  Screenshot sits inside a fake browser window. Great for website projects. */
/* -------------------------------------------------------------------------- */

export function BrowserFrameCard({ project }: { project: Project }) {
  return (
    <div className="group flex h-full flex-col gap-4">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={project.title}
        className="bg-muted/40 block overflow-hidden rounded-2xl border p-1.5">
        <div className="flex items-center gap-1.5 px-2 pt-1 pb-2">
          <span className="size-2.5 rounded-full bg-red-400/70" />
          <span className="size-2.5 rounded-full bg-amber-400/70" />
          <span className="size-2.5 rounded-full bg-green-400/70" />
          <span className="text-muted-foreground bg-background mx-auto max-w-[60%] flex-1 truncate rounded-md px-3 py-0.5 text-center text-xs">
            {project.slug}
          </span>
        </div>
        <Thumb project={project} className="rounded-lg" />
      </Link>
      <div className="flex items-start justify-between gap-4 px-1">
        <div className="space-y-1">
          <h3 className="text-lg font-medium">{project.title}</h3>
          {getSummary(project) && (
            <p className="text-muted-foreground line-clamp-2 text-sm">
              {getSummary(project)}
            </p>
          )}
        </div>
        <ProjectLinks project={project} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Design 3: Overlay card                                                    */
/*  Image fills the card. Title sits on the image, description slides up on   */
/*  hover. Compact and visual.                                                */
/* -------------------------------------------------------------------------- */

export function OverlayCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={project.title}
      className="group relative block aspect-4/3 overflow-hidden rounded-2xl bg-white">
      <Image
        src={project.thumbnail}
        alt=""
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
      {project.status === "ongoing" && <OngoingBadge />}

      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="text-xl font-medium">{project.title}</h3>
        <div className="grid grid-rows-[0fr] transition-all duration-300 group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="line-clamp-3 pt-2 text-sm text-white/80">
              {getSummary(project)}
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map(t => (
            <span
              key={t.name}
              className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs backdrop-blur">
              {t.name}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*  Design 4: Editorial row                                                   */
/*  One project per row, image and text alternate sides. Good for 4 to 8      */
/*  strong projects that deserve space.                                       */
/* -------------------------------------------------------------------------- */

export function EditorialRow({
  project,
  flip = false
}: {
  project: Project;
  flip?: boolean;
}) {
  return (
    <div className="group grid items-center gap-6 py-8 md:grid-cols-12 md:gap-10">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={project.title}
        className={`overflow-hidden rounded-xl ring-1 ring-black/5 md:col-span-7 dark:ring-white/10 ${
          flip ? "md:order-2" : ""
        }`}>
        <Thumb project={project} />
      </Link>
      <div className="flex flex-col gap-4 md:col-span-5">
        <h3 className="text-2xl font-medium tracking-tight">{project.title}</h3>
        {getSummary(project) && (
          <p className="text-muted-foreground">{getSummary(project)}</p>
        )}
        <TechIcons project={project} />
        <div className="pt-2">
          <ProjectLinks project={project} />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Design 5: Index with live preview                                         */
/*  Text list on the left, hovering a title swaps the sticky preview on the   */
/*  right. Scales to many projects without a wall of images.                  */
/* -------------------------------------------------------------------------- */

export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(projects[0]);

  return (
    <div className="grid gap-10 md:grid-cols-[1fr_minmax(0,28rem)]">
      <ul className="divide-y border-y">
        {projects.map(p => (
          <li
            key={p.slug}
            onMouseEnter={() => setActive(p)}
            onFocus={() => setActive(p)}>
            <Link
              href={`/projects/${p.slug}`}
              className={`flex items-baseline justify-between gap-6 py-5 transition-opacity ${
                active.slug === p.slug ? "opacity-100" : "opacity-50"
              }`}>
              <span className="text-xl font-medium">{p.title}</span>
              <span className="text-muted-foreground hidden truncate text-sm sm:block">
                {p.technologies
                  .slice(0, 3)
                  .map(t => t.name)
                  .join(", ")}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="sticky top-24 hidden self-start md:block">
        <motion.div
          key={active.slug}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="group space-y-4">
          <div className="overflow-hidden rounded-xl ring-1 ring-black/5 dark:ring-white/10">
            <Thumb project={active} />
          </div>
          {getSummary(active) && (
            <p className="text-muted-foreground text-sm">
              {getSummary(active)}
            </p>
          )}
          <ProjectLinks project={active} />
        </motion.div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Usage                                                                     */
/* -------------------------------------------------------------------------- */

export function ProjectsSection2({
  projects,
  variant = "gallery"
}: {
  projects: Project[];
  variant?: "gallery" | "browser" | "overlay" | "editorial" | "index";
}) {
  if (variant === "index") return <ProjectIndex projects={projects} />;

  if (variant === "editorial") {
    return (
      <div className="divide-y">
        {projects.map((p, i) => (
          <EditorialRow key={p.slug} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    );
  }

  const Card = {
    gallery: GalleryCard,
    browser: BrowserFrameCard,
    overlay: OverlayCard
  }[variant];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map(p => (
        <Card key={p.slug} project={p} />
      ))}
    </div>
  );
}
