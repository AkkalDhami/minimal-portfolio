import { IModule } from "@/types/app.types";
import { createModules } from "@/utils/networking";
import {
  IconBrandDocker,
  IconClockHour4,
  IconCpu,
  IconDeviceSdCard,
  IconFolders,
  IconLock,
  IconLockOff,
  IconPlugConnected,
  IconServer,
  IconStack2
} from "@tabler/icons-react";

export const OS_DATA: IModule[] = createModules([
  {
    slug: "module-01",
    title: "Module 01 - OS Fundamentals",
    description:
      "What an OS is, how it talks to hardware, and the basics you need before going deeper.",
    docs: "/docs/os/module-01",
    icon: IconCpu,
    topics: [
      {
        slug: "intro",
        title: "Introduction to Operating Systems",
        docs: "/intro",
        description:
          "What an OS does, its goals, and the role it plays between hardware and applications."
      },
      {
        slug: "computer-architecture-basics",
        title: "Computer Architecture Basics",
        docs: "/computer-architecture-basics",
        description:
          "CPU, registers, cache, memory hierarchy, stack vs heap, and how an instruction executes."
      },
      {
        slug: "kernel-and-system-calls",
        title: "Kernel, User Space and System Calls",
        docs: "/kernel-and-system-calls",
        description:
          "User mode vs kernel mode, system calls, interrupts, and traps."
      },
      {
        slug: "os-structures",
        title: "OS Structures",
        docs: "/os-structures",
        description:
          "Monolithic, layered, microkernel, and hybrid kernels, plus the boot process."
      },
      {
        slug: "os-fundamentals-interview-questions",
        title: "OS Fundamentals Interview Questions",
        docs: "/os-fundamentals-interview-questions",
        description:
          "Commonly asked OS basics questions with simple, clear answers."
      }
    ]
  },

  {
    slug: "module-02",
    title: "Module 02 - Processes and Threads",
    description:
      "How programs run, how processes are managed, and how they communicate.",
    docs: "/docs/os/module-02",
    icon: IconStack2,
    topics: [
      {
        slug: "processes",
        title: "Processes",
        docs: "/processes",
        description:
          "Process vs program, memory layout, process states, and the PCB."
      },
      {
        slug: "process-creation",
        title: "Process Creation: fork, exec, wait",
        docs: "/process-creation",
        description:
          "How processes are created and terminated, plus zombie and orphan processes."
      },
      {
        slug: "context-switching",
        title: "Context Switching",
        docs: "/context-switching",
        description:
          "What gets saved and restored, and why a context switch is expensive."
      },
      {
        slug: "threads",
        title: "Threads",
        docs: "/threads",
        description:
          "User vs kernel threads, multithreading models, thread vs process, and thread pools."
      },
      {
        slug: "ipc",
        title: "Inter-Process Communication",
        docs: "/ipc",
        description:
          "Pipes, message queues, shared memory, sockets, and signals."
      },
      {
        slug: "process-thread-interview-questions",
        title: "Process and Thread Interview Questions",
        docs: "/process-thread-interview-questions",
        description:
          "Process vs thread, context switching, IPC, and zombie process questions answered."
      }
    ]
  },

  {
    slug: "module-03",
    title: "Module 03 - CPU Scheduling",
    description:
      "How the OS decides which process gets the CPU and for how long.",
    docs: "/docs/os/module-03",
    icon: IconClockHour4,
    topics: [
      {
        slug: "scheduling-basics",
        title: "Scheduling Basics",
        docs: "/scheduling-basics",
        description:
          "Preemptive vs non-preemptive, scheduler types, and metrics like turnaround and waiting time."
      },
      {
        slug: "basic-scheduling-algorithms",
        title: "FCFS, SJF and Priority Scheduling",
        docs: "/basic-scheduling-algorithms",
        description:
          "Classic algorithms with worked examples, convoy effect, and starvation."
      },
      {
        slug: "round-robin-and-mlfq",
        title: "Round Robin and MLFQ",
        docs: "/round-robin-and-mlfq",
        description:
          "Time quantum trade-offs and how multi-level feedback queues adapt to workloads."
      },
      {
        slug: "linux-cfs",
        title: "Linux Scheduler (CFS)",
        docs: "/linux-cfs",
        description:
          "How the Completely Fair Scheduler works and how priorities and nice values affect it."
      },
      {
        slug: "scheduling-practice",
        title: "Practice - Scheduling Algorithms",
        docs: "/scheduling-practice",
        description:
          "Numerical problems: Gantt charts, average waiting time, and turnaround time."
      },
      {
        slug: "scheduling-interview-questions",
        title: "Scheduling Interview Questions",
        docs: "/scheduling-interview-questions",
        description:
          "Common scheduling theory questions and trade-offs explained simply."
      }
    ]
  },

  {
    slug: "module-04",
    title: "Module 04 - Concurrency and Synchronization",
    description:
      "Race conditions, locks, and the classic synchronization problems. Heavily asked in interviews.",
    docs: "/docs/os/module-04",
    icon: IconLock,
    topics: [
      {
        slug: "race-conditions",
        title: "Race Conditions and Critical Sections",
        docs: "/race-conditions",
        description:
          "Why shared data breaks, the critical section problem, and its three requirements."
      },
      {
        slug: "mutex-and-spinlocks",
        title: "Mutex and Spinlocks",
        docs: "/mutex-and-spinlocks",
        description:
          "How locks work, busy waiting vs blocking, and atomic hardware instructions."
      },
      {
        slug: "semaphores",
        title: "Semaphores",
        docs: "/semaphores",
        description:
          "Binary and counting semaphores, wait/signal, and mutex vs semaphore."
      },
      {
        slug: "monitors-and-condition-variables",
        title: "Monitors and Condition Variables",
        docs: "/monitors-and-condition-variables",
        description:
          "Higher-level synchronization and how threads wait and signal safely."
      },
      {
        slug: "classic-sync-problems",
        title: "Classic Synchronization Problems",
        docs: "/classic-sync-problems",
        description:
          "Producer-Consumer, Readers-Writers, and Dining Philosophers with solutions."
      },
      {
        slug: "concurrency-issues",
        title: "Starvation, Livelock and Priority Inversion",
        docs: "/concurrency-issues",
        description:
          "Subtle concurrency problems beyond deadlock and how they are handled."
      },
      {
        slug: "concurrency-interview-questions",
        title: "Concurrency Interview Questions",
        docs: "/concurrency-interview-questions",
        description:
          "Mutex vs semaphore, race conditions, and synchronization questions answered."
      }
    ]
  },

  {
    slug: "module-05",
    title: "Module 05 - Deadlocks",
    description:
      "When processes wait forever, and how systems prevent, avoid, and recover from it.",
    docs: "/docs/os/module-05",
    icon: IconLockOff,
    topics: [
      {
        slug: "deadlock-basics",
        title: "Deadlock and Its Four Conditions",
        docs: "/deadlock-basics",
        description:
          "Mutual exclusion, hold and wait, no preemption, circular wait, and resource allocation graphs."
      },
      {
        slug: "deadlock-prevention-and-avoidance",
        title: "Prevention and Avoidance",
        docs: "/deadlock-prevention-and-avoidance",
        description:
          "Breaking the conditions, safe states, and the Banker's algorithm."
      },
      {
        slug: "deadlock-detection-and-recovery",
        title: "Detection and Recovery",
        docs: "/deadlock-detection-and-recovery",
        description:
          "Wait-for graphs, detection algorithms, and recovery strategies."
      },
      {
        slug: "deadlock-practice",
        title: "Practice - Banker's Algorithm",
        docs: "/deadlock-practice",
        description:
          "Numerical problems on safe sequences and resource requests."
      },
      {
        slug: "deadlock-interview-questions",
        title: "Deadlock Interview Questions",
        docs: "/deadlock-interview-questions",
        description:
          "Deadlock conditions, prevention vs avoidance, and real-world examples answered."
      }
    ]
  },

  {
    slug: "module-06",
    title: "Module 06 - Memory Management",
    description:
      "How the OS allocates, tracks, and protects memory for processes.",
    docs: "/docs/os/module-06",
    icon: IconDeviceSdCard,
    topics: [
      {
        slug: "memory-basics",
        title: "Memory Management Basics",
        docs: "/memory-basics",
        description:
          "Logical vs physical addresses, address binding, and the MMU."
      },
      {
        slug: "contiguous-allocation",
        title: "Contiguous Allocation and Fragmentation",
        docs: "/contiguous-allocation",
        description:
          "First fit, best fit, worst fit, and internal vs external fragmentation."
      },
      {
        slug: "paging",
        title: "Paging",
        docs: "/paging",
        description:
          "Pages and frames, page tables, address translation, and multi-level page tables."
      },
      {
        slug: "tlb",
        title: "TLB and Effective Access Time",
        docs: "/tlb",
        description:
          "How the translation lookaside buffer speeds up paging, with calculations."
      },
      {
        slug: "segmentation",
        title: "Segmentation",
        docs: "/segmentation",
        description:
          "Segment tables, comparison with paging, and segmented paging."
      },
      {
        slug: "memory-allocators",
        title: "Memory Allocators",
        docs: "/memory-allocators",
        description:
          "How malloc and free work, brk/sbrk, mmap, and the slab allocator."
      },
      {
        slug: "memory-management-interview-questions",
        title: "Memory Management Interview Questions",
        docs: "/memory-management-interview-questions",
        description:
          "Paging vs segmentation, fragmentation, TLB, and address translation questions answered."
      }
    ]
  },

  {
    slug: "module-07",
    title: "Module 07 - Virtual Memory",
    description:
      "How processes use more memory than physically exists, and what happens on a page fault.",
    docs: "/docs/os/module-07",
    icon: IconServer,
    topics: [
      {
        slug: "virtual-memory-basics",
        title: "Virtual Memory Basics",
        docs: "/virtual-memory-basics",
        description:
          "Why virtual memory exists, demand paging, and the valid/invalid bit."
      },
      {
        slug: "page-faults",
        title: "Page Faults",
        docs: "/page-faults",
        description:
          "What happens step by step when a page fault occurs, and its cost."
      },
      {
        slug: "copy-on-write",
        title: "Copy-on-Write",
        docs: "/copy-on-write",
        description:
          "How fork stays cheap by sharing pages until a write happens."
      },
      {
        slug: "page-replacement",
        title: "Page Replacement Algorithms",
        docs: "/page-replacement",
        description: "FIFO, LRU, Optimal, Clock, and Belady's anomaly."
      },
      {
        slug: "page-replacement-practice",
        title: "Practice - Page Replacement",
        docs: "/page-replacement-practice",
        description:
          "Numerical problems: count page faults for different reference strings."
      },
      {
        slug: "thrashing",
        title: "Thrashing and Working Set",
        docs: "/thrashing",
        description:
          "Why systems thrash, the working set model, and how to prevent it."
      },
      {
        slug: "virtual-memory-interview-questions",
        title: "Virtual Memory Interview Questions",
        docs: "/virtual-memory-interview-questions",
        description:
          "Page faults, TLB, thrashing, and LRU implementation questions answered."
      }
    ]
  },

  {
    slug: "module-08",
    title: "Module 08 - File Systems and Storage",
    description: "How data is organized, stored, and kept safe on disk.",
    docs: "/docs/os/module-08",
    icon: IconFolders,
    topics: [
      {
        slug: "file-system-basics",
        title: "File System Basics",
        docs: "/file-system-basics",
        description:
          "Files, directories, file descriptors, and common operations."
      },
      {
        slug: "file-allocation-methods",
        title: "File Allocation Methods",
        docs: "/file-allocation-methods",
        description:
          "Contiguous, linked, and indexed allocation, plus free space management."
      },
      {
        slug: "inodes-and-links",
        title: "Inodes and Links",
        docs: "/inodes-and-links",
        description:
          "How Unix file systems store metadata, and hard links vs symbolic links."
      },
      {
        slug: "journaling-and-crash-consistency",
        title: "Journaling and Crash Consistency",
        docs: "/journaling-and-crash-consistency",
        description: "How ext4 and similar file systems survive crashes."
      },
      {
        slug: "disk-scheduling",
        title: "Disk Scheduling and RAID",
        docs: "/disk-scheduling",
        description: "FCFS, SSTF, SCAN, C-SCAN, HDD vs SSD, and RAID levels."
      },
      {
        slug: "file-system-interview-questions",
        title: "File System Interview Questions",
        docs: "/file-system-interview-questions",
        description:
          "Inodes, hard vs soft links, journaling, and RAID questions answered."
      }
    ]
  },

  {
    slug: "module-09",
    title: "Module 09 - I/O and Linux Internals",
    description:
      "How the OS handles devices and I/O, and how to observe it on a real Linux system.",
    docs: "/docs/os/module-09",
    icon: IconPlugConnected,
    topics: [
      {
        slug: "io-basics",
        title: "I/O Basics",
        docs: "/io-basics",
        description:
          "Interrupts, polling, DMA, buffering, caching, and device drivers."
      },
      {
        slug: "io-models",
        title: "Blocking, Non-blocking and Async I/O",
        docs: "/io-models",
        description: "The different I/O models and when each one is used."
      },
      {
        slug: "select-poll-epoll",
        title: "select, poll and epoll",
        docs: "/select-poll-epoll",
        description: "How event-driven servers handle thousands of connections."
      },
      {
        slug: "linux-tools",
        title: "Linux Tools for OS Concepts",
        docs: "/linux-tools",
        description:
          "Using strace, ps, top, /proc, lsof, and vmstat to see concepts live."
      },
      {
        slug: "what-happens-when-you-run-a-program",
        title: "What Happens When You Run a Program",
        docs: "/what-happens-when-you-run-a-program",
        description:
          "End-to-end walkthrough from the shell to fork, exec, syscalls, and exit."
      },
      {
        slug: "io-interview-questions",
        title: "I/O Interview Questions",
        docs: "/io-interview-questions",
        description:
          "Blocking vs non-blocking I/O, epoll, DMA, and interrupts questions answered."
      }
    ]
  },

  {
    slug: "module-10",
    title: "Module 10 - Security, Virtualization and Containers",
    description:
      "Protection mechanisms and the technology behind VMs and Docker.",
    docs: "/docs/os/module-10",
    icon: IconBrandDocker,
    topics: [
      {
        slug: "protection-and-security",
        title: "Protection and Security",
        docs: "/protection-and-security",
        description:
          "Permissions, ACLs, capabilities, buffer overflows, and ASLR."
      },
      {
        slug: "virtualization",
        title: "Virtualization and Hypervisors",
        docs: "/virtualization",
        description:
          "Type 1 vs Type 2 hypervisors and how virtual machines work."
      },
      {
        slug: "containers",
        title: "Containers: Namespaces and cgroups",
        docs: "/containers",
        description:
          "What really makes Docker work, and containers vs virtual machines."
      },
      {
        slug: "os-final-interview-questions",
        title: "Final OS Interview Questions",
        docs: "/os-final-interview-questions",
        description: "Mixed revision questions covering the whole OS roadmap."
      }
    ]
  }
]);
