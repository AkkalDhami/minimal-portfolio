import type { MDXComponents } from "mdx/types";
import { Pre } from "./pre";

import PackageManagerTabs from "./package-manager-tabs";
import Code from "./custom-code";
import Note, { StickyNote } from "./note";
import Output from "./output";
import { cn } from "@/lib/utils";
import { Table, THead, TBody, TR, TH, TD, Highlight } from "./table";
import { SortingVisualizer as SortingVisualizerComponent } from "./sorting-visualizer";
import { getIconForLanguageExtension } from "@/components/docs/icon";
import { HeadingWithCopy } from "./heading";
import { NetworkingModule } from "./networking-module";
import { ClientServerDiagram } from "./client-server-diagram";
import { HowBrowserLoadsWebsite } from "./how-browser-loads-website";
import { NetworkingCard } from "@/components/networking/networking-card";
import { SqlPlayground } from "@/components/sql-playground/sql-playground";

import { OSLayers } from "@/components/visuals/os-layers";
import { MemoryHierarchy } from "@/components/visuals/memory-hierarchy";
import { InstructionCycle } from "@/components/visuals/instruction-cycle";
import { SyscallFlow } from "@/components/visuals/syscall-flow";
import { BootProcess } from "@/components/visuals/boot-process";
import { KernelStructures } from "@/components/visuals/kernel-structures";
import { ProcessStates } from "@/components/visuals/process-states";
import { ForkExecWait } from "@/components/visuals/fork-exec-wait";
import { TimeSliceTradeoff } from "@/components/visuals/time-slice-tradeoff";
import { ContextSwitch } from "@/components/visuals/context-switch";
import { ThreadsVsProcesses } from "@/components/visuals/threads-vs-processes";
import { ThreadPool } from "@/components/visuals/thread-pool";
import { IpcModels } from "@/components/visuals/ipc-models";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import Link from "next/link";
import { ZoomableImage } from "./zoomable-image";
import { JoinVisualizer } from "./join-visualizer";
import {
  InterviewQ,
  InterviewAnswer,
  InterviewQuestion,
  InterviewQItem
} from "./interview-q";
import { HLink } from "./link";
import React, { ComponentPropsWithoutRef } from "react";
import { Route } from "next";
import { DocsTopics } from "./docs-topics";

import { SecurityQuiz } from "@/components/quizzes/security-quiz";
import { SecurityControlsQuiz } from "@/components/quizzes/control-quiz";
import { SecurityPrinciplesQuiz } from "@/components/quizzes/principles-quiz";
import { AuthenticationQuiz } from "@/components/quizzes/authentication-quiz";
import { AuthRequestFlow } from "@/components/visuals/auth-request-flow";
import { LoginSessionFlow } from "@/components/visuals/login-session-flow";
import { PreemptionDemo } from "@/components/visuals/preemption-demo";
import { SchedulingMetrics } from "@/components/visuals/scheduling-metrics";
import { CryptoFlow } from "@/components/visuals/crypto-flow";
import { HashDemo } from "@/components/visuals/hash-demo";
import { CryptographyQuiz } from "@/components/quizzes/cryptography-quiz";
import { AlgorithmCompare } from "@/components/visuals/algorithm-compare";
import { AgingDemo } from "@/components/visuals/aging-demo";
import { ThreatsQuiz } from "@/components/quizzes/threats-quiz";
import { AttackFlow } from "@/components/visuals/attack-flow";
import { RoundRobinSim } from "@/components/visuals/round-robin-sim";
import { MlfqDemo } from "@/components/visuals/mlfq-demo";
import { CfsSim } from "@/components/visuals/cfs-sim";
import { NiceShare } from "@/components/visuals/nice-share";
import { SchedulingPractice } from "@/components/visuals/scheduling-practice";
import { NetworkingBasicsQuiz } from "@/components/quizzes/networking-basics-quiz";
import { NetworkFlow } from "@/components/visuals/network-flow";
import { OsiQuiz } from "@/components/quizzes/osi-quiz";
import { Encapsulation } from "@/components/visuals/encapsulation";
import { OsiStack } from "@/components/visuals/osi-stack";
import { RaceStepper } from "@/components/visuals/race-stepper";
import { RaceSimulator } from "@/components/visuals/race-simulator";

type AnchorProps = ComponentPropsWithoutRef<"a">;

function CustomLink(props: AnchorProps) {
  const href = props.href;

  if (!href) {
    return <a {...props} />;
  }

  if (href.startsWith("/")) {
    // Next's Link requires href: string, which we've narrowed above
    return (
      <Link {...props} href={href as Route}>
        {props.children}
      </Link>
    );
  }

  if (href.startsWith("#")) {
    return <a {...props} />;
  }

  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

export const mdxComponents: MDXComponents = {
  Table,
  THead,
  TBody,
  TR,
  TH,
  TD,
  ZoomableImage,
  JoinVisualizer,
  Accordion,
  AccordionContent: props => (
    <AccordionContent
      {...props}
      className={"[&_strong]:text-foreground text-base"}
    />
  ),
  AccordionItem,
  AccordionTrigger: props => (
    <AccordionTrigger {...props} className={"text-lg"} />
  ),
  StickyNote,
  InterviewQ,
  InterviewQItem,
  InterviewQuestion,
  InterviewAnswer,

  SortingVisualizer: props => <SortingVisualizerComponent {...props} />,
  Output,
  Highlight,

  OSLayers,
  InstructionCycle,
  MemoryHierarchy,
  SyscallFlow,
  BootProcess,
  KernelStructures,
  ProcessStates,
  ForkExecWait,
  DocsTopics,
  ContextSwitch,
  TimeSliceTradeoff,
  ThreadsVsProcesses,
  ThreadPool,
  IpcModels,

  SecurityQuiz,
  SecurityControlsQuiz,
  SecurityPrinciplesQuiz,
  AuthenticationQuiz,
  AuthRequestFlow,
  LoginSessionFlow,
  PreemptionDemo,
  SchedulingMetrics,
  CryptoFlow,
  HashDemo,
  CryptographyQuiz,
  AlgorithmCompare,
  AgingDemo,
  ThreatsQuiz,
  AttackFlow,
  RoundRobinSim,
  MlfqDemo,
  CfsSim,
  NiceShare,
  SchedulingPractice,
  NetworkingBasicsQuiz,
  NetworkFlow,
  OsiQuiz,
  Encapsulation,
  OsiStack,
  RaceStepper,
  RaceSimulator,

  pre: Pre,
  PackageManagerTabs,
  Code,
  Note,
  NetworkingCard,
  NetworkingModule,
  ClientServerDiagram,
  HowBrowserLoadsWebsite,
  SqlPlayground: props => <SqlPlayground docs={true} {...props} />,

  HR: props => <hr className="my-6" {...props} />,
  HLink: props => <HLink {...props} />,
  table: ({ className, ...props }: React.ComponentProps<"table">) => (
    <div className="typeset-scroll w-full min-w-0 overflow-x-auto">
      <table className={cn("min-w-full", className)} {...props} />
    </div>
  ),
  h1: props => (
    <HeadingWithCopy
      tag="h1"
      baseClassName="animate-fade-in-blur text-2xl font-medium "
      {...props}
    />
  ),
  h2: props => (
    <HeadingWithCopy
      tag="h2"
      baseClassName="animate-fade-in-blur "
      {...props}
    />
  ),
  h3: props => <h3 className="this-page-link" {...props} />,
  h5: props => (
    <h5
      className="animate-fade-in-blur text-accent-foreground text-[18px] font-normal tracking-tight"
      {...props}
    />
  ),
  p: props => (
    <p className="text-muted-primary animate-fade-in-blur" {...props} />
  ),
  code: ({ className, children, ...props }) => {
    if (typeof children === "string") {
      return (
        <Code className={className} {...props}>
          {children}
        </Code>
      );
    }

    return (
      <code
        className={cn(
          "thin-scrollbar animate-fade-in-blur scroll-fade max-h-120 overflow-x-auto rounded-none py-2.5 pl-4 font-mono text-base leading-relaxed sm:text-base",
          className
        )}
        {...props}>
        {children}
      </code>
    );
  },
  a: CustomLink,
  // a: props => (
  //   <Link
  //     target="_blank"
  //     className="text-muted-primary not-typeset animate-fade-in-blur hover:text-foreground underline underline-offset-2"
  //     {...props}
  //   />
  // ),
  figcaption: props => {
    const iconExtension =
      "data-language" in props && typeof props["data-language"] === "string"
        ? getIconForLanguageExtension({ extension: props["data-language"] })
        : null;

    return (
      <figcaption
        className={cn(
          "font-code animate-fade-in-blur not-typeset text-muted-foreground flex items-center gap-2 rounded-t-lg border-b px-4 py-2 text-base"
        )}
        {...props}>
        {iconExtension}
        {props.children}
      </figcaption>
    );
  },

  strong: props => (
    <strong className="animate-fade-in-blur font-semibold" {...props} />
  ),

  // blockquote: ({ className, ...props }: React.ComponentProps<"blockquote">) => (
  //   <blockquote
  //     className={cn(
  //       "text-foreground animate-fade-in-blur mt-2 border-l-2 border-neutral-500 pl-3 font-mono",
  //       className
  //     )}
  //     {...props}
  //   />
  // ),
  Step: ({ className, ...props }: React.ComponentProps<"h3">) => (
    <h3
      className={cn(
        "text-foreground animate-fade-in-blur mt-8 mb-3 scroll-m-32 text-xl font-medium tracking-tight",
        className
      )}
      {...props}
    />
  ),
  Steps: ({ className, ...props }: React.ComponentProps<"div">) => (
    <div
      className={cn(
        "[&>h3]:step animate-fade-in-blur steps mb-12 [counter-reset:step] md:ml-4 md:border-l md:pl-8",
        className
      )}
      {...props}
    />
  )
};
