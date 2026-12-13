"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Check, LinkIcon } from "lucide-react";
import type { Tech } from "@/components/projects/tech-badge";
import type { Project } from "@/data/projects";
import { TechBadge } from "@/components/projects/tech-badge";
import { DetailSwapCard } from "@/components/projects/card";
import type { Route } from "next";

import { motion } from "motion/react";

import Image from "next/image";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useSound } from "@/hooks/use-sound";
import { cardSlide5Sound } from "@/sounds/card-slide-5";
import { getIconForLanguageExtension } from "@/components/docs/icon";
import { IconGitHub } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";

export function ProjectCard({
  project,
  details = false
}: {
  project: Project;
  details?: boolean;
}) {
  if (!details) {
    return (
      <motion.div className="group animate-fade-in-blur screen-line-before relative flex h-full flex-col p-4 transition-all">
        <motion.div className="flex h-full flex-col gap-5">
          {/* Thumbnail: full image, never cropped */}
          <Link
            href={`/projects/${project.slug}`}
            aria-label={project.title}
            className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-black/5 dark:ring-white/10">
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top grayscale-100 transition-all duration-300 group-hover:grayscale-0"
            />

            {project.status === "ongoing" && (
              <motion.div
                style={{ filter: "blur(0px)" }}
                className="absolute top-2 right-2 z-10 flex items-center justify-center rounded-full border border-amber-400 bg-amber-50 px-2 py-1 text-xs font-medium text-amber-600 uppercase">
                Ongoing
              </motion.div>
            )}
          </Link>

          {/* Content */}
          <div className="flex flex-1 flex-col gap-3">
            <motion.h3
              style={{
                filter: project.status === "ongoing" ? "blur(1px)" : "blur(0px)"
              }}
              className="text-xl font-medium transition-colors">
              {project.title}
            </motion.h3>

            <motion.p
              style={{
                filter: project.status === "ongoing" ? "blur(1px)" : "blur(0px)"
              }}
              className="text-muted-foreground line-clamp-3">
              {project.description}
            </motion.p>

            <div className="mt-1 flex flex-wrap gap-3">
              {project.technologies.map((tech, idx) => {
                const Icon = getIconForLanguageExtension({
                  name: tech.name,
                  className: "size-5"
                });
                return (
                  <TooltipProvider key={idx}>
                    <Tooltip>
                      <TooltipTrigger
                        render={
                          <div className="from-background to-muted primary-ring rounded-primary relative bg-linear-to-b p-1.5 grayscale-100 group-hover:grayscale-0">
                            {Icon}
                            <div className="corner-squircle rounded-primary supports-corner-shape:rounded-primary pointer-events-none absolute inset-0 ring-1 ring-black/10 ring-inset dark:ring-white/15" />
                          </div>
                        }
                      />
                      <TooltipContent>
                        <p className="text-sm">{tech.name}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                );
              })}
            </div>

            {/* Links always pinned to the bottom, aligned across cards */}
            <div className="mt-auto flex justify-end pt-4">
              <ProjectLinks project={project} />
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="h-full">
      <Card className="animate-fade-in-blur h-full gap-0 overflow-hidden border-transparent py-2 dark:bg-transparent">
        <div className="relative aspect-video">
          <DetailSwapCard
            data={{
              images: project.images
            }}
            imageHeight={480}
            imageFit="cover"
            showThumbnailNavigator
            showDotIndicator
            showImageCounter={false}
          />
          {project.status === "ongoing" && (
            <motion.div
              style={{
                filter: "blur(0px)"
              }}
              className="absolute top-6 right-6 z-10 flex items-center justify-center rounded-full border border-amber-400 bg-amber-50 px-2 py-1 text-xs font-medium text-amber-600 uppercase">
              {"Ongoing"}
            </motion.div>
          )}
        </div>

        <CardContent className="space-y-4 border-0 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex items-start justify-between">
            <h3 className="text-xl font-medium md:text-2xl">{project.title}</h3>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="text-muted-primary text-[15px] leading-relaxed">
            {project.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="space-y-3">
            <motion.h4
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="text-muted-primary text-base font-medium">
              Key Features:
            </motion.h4>
            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex list-inside list-disc flex-col space-y-2 pl-2">
              {project.features.map((feature: string, idx: number) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="text-muted-foreground flex items-start text-base font-medium">
                  <Check className="mt-[calc(1lh-1.2rem)] mr-2 size-4 shrink-0" />
                  {feature}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="space-y-3">
            <motion.h4
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="text-muted-primary text-base font-medium">
              Technologies:
            </motion.h4>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex flex-wrap gap-3">
              {project.technologies.map((tech: Tech, idx: number) => {
                const Icon = getIconForLanguageExtension({
                  name: tech.name,
                  className: "size-5"
                });
                return (
                  <TechBadge
                    key={idx}
                    className="bg-gradient-t rounded-lg text-base">
                    <div className="flex items-center gap-2">
                      {Icon}
                      {tech.name}
                    </div>
                  </TechBadge>
                );
              })}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="space-y-3">
            <motion.h4
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="text-muted-primary text-base font-medium">
              Links:
            </motion.h4>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group flex flex-wrap gap-6">
              <ProjectLinks project={project} details />
            </motion.div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function ProjectLinks({
  details = false,
  project
}: {
  details?: boolean;
  project: Project;
}) {
  const [play] = useSound(cardSlide5Sound);

  if (!details) {
    const baseClassName =
      "border border-neutral-500/40 rounded-primary bg-transparent flex items-center justify-center";
    const linkClassName =
      "text-muted-foreground relative primary-ring rounded-primary bg-muted px-2.25 py-2 transition-colors hover:text-foreground hover:bg-muted duration-300 from-background to-muted bg-linear-to-br";
    return (
      <div className="flex items-center gap-4">
        {project.liveUrl && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger
                className={baseClassName}
                render={
                  <Link
                    href={project.liveUrl as Route}
                    onClick={() => play()}
                    target="_blank"
                    aria-label={`View ${project.title}`}
                    className={cn("primary-ring", linkClassName)}>
                    <LinkIcon className="size-3.5" />
                  </Link>
                }
              />
              <TooltipContent>
                <p>Live Demo</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
        {project.githubUrl && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger
                className={baseClassName}
                render={
                  <Link
                    href={project.githubUrl as Route}
                    target="_blank"
                    onClick={() => play()}
                    aria-label={`View ${project.title} github repo`}
                    className={linkClassName}>
                    <IconGitHub className="size-3.5" />
                    <div className="corner-squircle rounded-primary supports-corner-shape:rounded-primary ring-muted pointer-events-none absolute inset-0 ring-1 ring-inset dark:ring-white/15"></div>
                  </Link>
                }
              />
              <TooltipContent>
                <p>Source Code</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger
              className={baseClassName}
              render={
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`View ${project.title} details`}
                  onClick={() => play()}
                  className={linkClassName}>
                  <ArrowUpRight className="size-3.5" />
                </Link>
              }
            />
            <TooltipContent>
              <p>Project Details</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group flex flex-wrap gap-6">
      {project.liveUrl && (
        <Link
          href={project.liveUrl as Route}
          onClick={() => play()}
          target="_blank"
          aria-label={`View ${project.title}`}
          className={cn(
            buttonVariants({
              variant: "default"
            })
          )}>
          Live Demo
        </Link>
      )}

      {project.githubUrl && (
        <Link
          href={project.githubUrl as Route}
          target="_blank"
          onClick={() => play()}
          aria-label={`View ${project.title} github repo`}
          className={cn(
            buttonVariants({
              variant: "outline"
            })
          )}>
          Source Code
        </Link>
      )}
    </motion.div>
  );
}
