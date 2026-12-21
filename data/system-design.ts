import { IModule } from "@/types/app.types";
import { createModules } from "@/utils/networking";
import {
  IconLayoutGrid,
  IconNetwork,
  IconApi,
  IconDatabase,
  IconBolt,
  IconServer,
  IconMessage,
  IconScale,
  IconShieldCheck,
  IconCloud,
  IconTrendingUp,
  IconListSearch,
  IconSitemap,
  IconStack2,
  IconFlask,
  IconTargetArrow
} from "@tabler/icons-react";

export const SYSTEM_DESIGN_DATA: IModule[] = createModules([
  {
    slug: "module-01",
    title: "Module 01 - System Design Fundamentals",
    description:
      "Learn how to turn requirements into system boundaries, guarantees, and trade-offs.",
    docs: "/docs/system-design/module-01",
    icon: IconLayoutGrid,
    isCore: true,
    topics: [
      {
        slug: "what-is-system-design",
        title: "What System Design Actually Is",
        docs: "/what-is-system-design",
        description:
          "Turn a fuzzy business need into a system with clear boundaries, guarantees, and trade-offs."
      },
      {
        slug: "magic-of-dns",
        title: "The Magic of DNS - How Does The Internet Work?",
        docs: "/magic-of-dns",
        description:
          "How DNS works and how a request travels across the internet.",
        locked: true
      },
      {
        slug: "functional-vs-nonfunctional-requirements",
        title: "Functional vs Non-Functional Requirements",
        docs: "/functional-vs-nonfunctional-requirements",
        description:
          "Separate what a system must do from how well it must do it.",
        locked: true
      },
      {
        slug: "capacity-estimation",
        title: "Capacity Estimation & Back-of-Envelope Math",
        docs: "/capacity-estimation",
        description: "Estimate QPS, storage, and bandwidth from user numbers.",
        locked: true
      },
      {
        slug: "latency-budgeting",
        title: "Latency Budgeting",
        docs: "/latency-budgeting",
        description:
          "Split a total latency target across network, cache, and database using p50, p95, and p99.",
        locked: true
      },
      {
        slug: "load-balancing",
        title: "Load Balancing - Distributing Traffic the Right Way",
        docs: "/load-balancing",
        description:
          "Algorithms, L4 vs L7, health checks, and sticky sessions.",
        locked: true
      },
      {
        slug: "client-server-model",
        title: "Client-Server Model",
        docs: "/client-server-model",
        description:
          "The request-response relationship behind almost every system.",
        locked: true
      },
      {
        slug: "trade-off-driven-design",
        title: "Trade-off Driven Decision-Making",
        docs: "/trade-off-driven-design",
        description:
          "Why every choice gives something up, and how to explain it.",
        locked: true
      },
      {
        slug: "module-01-interview-questions",
        title: "Fundamentals Interview Questions",
        docs: "/module-01-interview-questions",
        description: "Mixed questions and comparisons for Module 01.",
        locked: true
      }
    ]
  },

  {
    slug: "module-02",
    title: "Module 02 - Networking & Internet Basics",
    description:
      "Learn how data travels between machines and how the edge makes it faster.",
    docs: "/docs/system-design/module-02",
    icon: IconNetwork,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "osi-tcp-ip-model",
        title: "OSI & TCP/IP Layers",
        docs: "/osi-tcp-ip-model",
        description:
          "How data is layered from the application down to the wire.",
        locked: true
      },
      {
        slug: "tcp-vs-udp",
        title: "TCP vs UDP",
        docs: "/tcp-vs-udp",
        description:
          "Reliable ordered delivery vs fast connectionless delivery, and when to pick each.",
        locked: true
      },
      {
        slug: "http-1-2-3",
        title: "HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC)",
        docs: "/http-1-2-3",
        description: "How each HTTP version changed connections and latency.",
        locked: true
      },
      {
        slug: "tls-handshake-and-pki",
        title: "HTTPS, TLS Handshake & Certificates",
        docs: "/tls-handshake-and-pki",
        description:
          "How encryption and identity checks work over an open network.",
        locked: true
      },
      {
        slug: "cdn-architecture",
        title: "CDN & Edge Basics",
        docs: "/cdn-architecture",
        description:
          "How edge locations cut latency and protect the origin server.",
        locked: true
      },
      {
        slug: "module-02-interview-questions",
        title: "Networking Interview Questions",
        docs: "/module-02-interview-questions",
        description: "Mixed questions and comparisons for Module 02.",
        locked: true
      }
    ]
  },

  {
    slug: "module-03",
    title: "Module 03 - API Design, Rate Limiting & Resilience",
    description:
      "Learn how to design stable APIs, limit traffic, and keep calls between services safe.",
    docs: "/docs/system-design/module-03",
    icon: IconApi,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "api-design-paradigms",
        title: "REST vs RPC (gRPC) vs GraphQL",
        docs: "/api-design-paradigms",
        description:
          "Compare API styles and pick the right one for the consumer.",
        locked: true
      },
      {
        slug: "api-versioning",
        title: "API Versioning, Pagination & Backward Compatibility",
        docs: "/api-versioning",
        description:
          "Change an API without breaking clients, and page through big results safely.",
        locked: true
      },
      {
        slug: "idempotency",
        title: "Idempotency & Safe Retries",
        docs: "/idempotency",
        description:
          "Design operations that are safe to repeat, using idempotency keys.",
        locked: true
      },
      {
        slug: "retries-and-circuit-breakers",
        title: "Timeouts, Retries, Backoff & Circuit Breakers",
        docs: "/retries-and-circuit-breakers",
        description:
          "Call other services safely and stop failures from spreading.",
        locked: true
      },
      {
        slug: "api-gateways",
        title: "Reverse Proxy, API Gateway & BFF",
        docs: "/api-gateways",
        description:
          "Forward vs reverse proxy, central auth and routing, and Backend-for-Frontend.",
        locked: true
      },
      {
        slug: "rate-limiting-algorithms",
        title:
          "Rate Limiting Algorithms: Fixed Window, Sliding Window, Token Bucket & Leaky Bucket",
        docs: "/rate-limiting-algorithms",
        description:
          "How each algorithm works, its memory cost, its burst behavior, and when to pick it.",
        locked: true
      },
      {
        slug: "distributed-rate-limiting",
        title: "Distributed Rate Limiting with Redis",
        docs: "/distributed-rate-limiting",
        description:
          "Limit traffic across many servers with atomic Redis scripts, 429 responses, and per-user, per-IP, and per-key rules.",
        locked: true
      },
      {
        slug: "lab-rate-limiter",
        title: "Lab: Design and Build a Rate Limiter",
        docs: "/lab-rate-limiter",
        description:
          "Design a rate limiter end to end, then build a Redis token bucket in WSL and load test it.",
        isLab: true,
        locked: true
      },
      {
        slug: "module-03-interview-questions",
        title: "API Design and Rate Limiting Interview Questions",
        docs: "/module-03-interview-questions",
        description: "Mixed questions and comparisons for Module 03.",
        locked: true
      }
    ]
  },

  {
    slug: "module-04",
    title: "Module 04 - Database Engineering I: Modeling & Storage Engines",
    description:
      "Learn how data is modeled and how databases store it on disk.",
    docs: "/docs/system-design/module-04",
    icon: IconDatabase,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "database-landscape",
        title: "The Database Landscape: OLTP, OLAP & Choosing a Type",
        docs: "/database-landscape",
        description:
          "Map the database families and learn how to choose one from the workload.",
        locked: true
      },
      {
        slug: "relational-modeling-and-normalization",
        title: "Relational Modeling & Normalization (1NF to BCNF)",
        docs: "/relational-modeling-and-normalization",
        description: "Keys, relationships, ER diagrams, and normal forms.",
        locked: true
      },
      {
        slug: "denormalization-and-access-patterns",
        title: "Denormalization & Access-Pattern-First Modeling",
        docs: "/denormalization-and-access-patterns",
        description:
          "Design the schema from the queries, and know when to break normal forms.",
        locked: true
      },
      {
        slug: "sql-query-essentials",
        title: "SQL for System Design: Joins, Aggregates & Window Functions",
        docs: "/sql-query-essentials",
        description:
          "The SQL you need to reason about query cost and data shape.",
        locked: true
      },
      {
        slug: "how-databases-store-data",
        title:
          "How Databases Store Data: Pages, Rows, Columns & the Buffer Pool",
        docs: "/how-databases-store-data",
        description:
          "Disk pages, heap files, row vs column layout, and memory caching inside a database.",
        locked: true
      },
      {
        slug: "btree-storage-engines",
        title: "B-Trees and B+Trees",
        docs: "/btree-storage-engines",
        description:
          "The read-optimized structure behind most relational databases.",
        locked: true
      },
      {
        slug: "lsm-tree-storage-engines",
        title: "LSM-Trees, SSTables & Compaction",
        docs: "/lsm-tree-storage-engines",
        description:
          "The write-optimized structure behind Cassandra, RocksDB, and LevelDB.",
        locked: true
      },
      {
        slug: "write-ahead-log-and-recovery",
        title: "Write-Ahead Log & Crash Recovery",
        docs: "/write-ahead-log-and-recovery",
        description:
          "How databases stay durable and recover cleanly after a crash.",
        locked: true
      },
      {
        slug: "module-04-interview-questions",
        title: "Database Modeling and Storage Interview Questions",
        docs: "/module-04-interview-questions",
        description: "Mixed questions and comparisons for Module 04.",
        locked: true
      }
    ]
  },

  {
    slug: "module-05",
    title:
      "Module 05 - Database Engineering II: Indexing, Queries & Transactions",
    description:
      "Learn how queries run fast and how concurrent writes stay correct.",
    docs: "/docs/system-design/module-05",
    icon: IconListSearch,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "indexing-fundamentals",
        title:
          "Indexing Fundamentals: Primary, Secondary, Composite & Covering",
        docs: "/indexing-fundamentals",
        description:
          "How indexes speed up reads, what they cost on writes, and the leftmost-prefix rule.",
        locked: true
      },
      {
        slug: "advanced-index-types",
        title: "Advanced Indexes: Hash, Partial, Full-Text, Spatial & Bitmap",
        docs: "/advanced-index-types",
        description: "Specialised index types and when each one fits.",
        locked: true
      },
      {
        slug: "query-execution-and-optimizer",
        title: "Query Execution & the Cost-Based Optimizer",
        docs: "/query-execution-and-optimizer",
        description:
          "How a query is parsed, planned, and run, including join algorithms.",
        locked: true
      },
      {
        slug: "query-optimization-practice",
        title:
          "Query Optimization in Practice: EXPLAIN, N+1 & Keyset Pagination",
        docs: "/query-optimization-practice",
        description:
          "Find and fix slow queries hands-on with real execution plans.",
        locked: true
      },
      {
        slug: "transactions-and-acid",
        title: "Transactions & ACID",
        docs: "/transactions-and-acid",
        description:
          "What atomicity, consistency, isolation, and durability really promise.",
        locked: true
      },
      {
        slug: "isolation-levels-and-anomalies",
        title: "Isolation Levels & Anomalies",
        docs: "/isolation-levels-and-anomalies",
        description:
          "Dirty reads, phantoms, write skew, and which isolation level prevents each.",
        locked: true
      },
      {
        slug: "mvcc-and-snapshot-isolation",
        title: "MVCC & Snapshot Isolation",
        docs: "/mvcc-and-snapshot-isolation",
        description:
          "How databases let readers and writers work together without blocking.",
        locked: true
      },
      {
        slug: "locking-and-concurrency-control",
        title: "Locking, Deadlocks & Optimistic vs Pessimistic Control",
        docs: "/locking-and-concurrency-control",
        description:
          "Two-phase locking, row locks, deadlock handling, and version-based updates.",
        locked: true
      },
      {
        slug: "module-05-interview-questions",
        title: "Indexing and Transactions Interview Questions",
        docs: "/module-05-interview-questions",
        description: "Mixed questions and comparisons for Module 05.",
        locked: true
      }
    ]
  },

  {
    slug: "module-06",
    title:
      "Module 06 - Database Engineering III: Replication, Sharding & NoSQL",
    description:
      "Learn how to scale a database across machines and when to use NoSQL.",
    docs: "/docs/system-design/module-06",
    icon: IconSitemap,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "replication-fundamentals",
        title: "Replication: Leader-Follower, Lag & Failover",
        docs: "/replication-fundamentals",
        description:
          "Sync vs async replication, replication lag, and how failover works.",
        locked: true
      },
      {
        slug: "multi-leader-and-leaderless-replication",
        title: "Multi-Leader & Leaderless Replication",
        docs: "/multi-leader-and-leaderless-replication",
        description:
          "Write conflicts, conflict resolution, and Dynamo-style replication.",
        locked: true
      },
      {
        slug: "partitioning-and-sharding",
        title: "Partitioning & Sharding",
        docs: "/partitioning-and-sharding",
        description:
          "Range, hash, and directory partitioning, and secondary indexes across shards.",
        locked: true
      },
      {
        slug: "consistent-hashing",
        title: "Consistent Hashing",
        docs: "/consistent-hashing",
        description:
          "Add or remove nodes while moving only a small part of the data.",
        locked: true
      },
      {
        slug: "hot-partitions-and-resharding",
        title: "Hot Partitions & Resharding",
        docs: "/hot-partitions-and-resharding",
        description:
          "Why keys become uneven and how to rebalance without downtime.",
        locked: true
      },
      {
        slug: "nosql-databases-deep-dive",
        title:
          "NoSQL Deep Dive: Key-Value, Document, Wide-Column, Graph & Time-Series",
        docs: "/nosql-databases-deep-dive",
        description:
          "How each NoSQL family works inside and which workload suits it.",
        locked: true
      },
      {
        slug: "schema-migration",
        title: "Zero-Downtime Schema Migration (Expand-Contract)",
        docs: "/schema-migration",
        description: "Change schema and storage in a live system safely.",
        locked: true
      },
      {
        slug: "module-06-interview-questions",
        title: "Replication, Sharding and NoSQL Interview Questions",
        docs: "/module-06-interview-questions",
        description: "Mixed questions and comparisons for Module 06.",
        locked: true
      }
    ]
  },

  {
    slug: "module-07",
    title: "Module 07 - Caching & Object Storage",
    description:
      "Learn how caching trades freshness for speed, and where to keep large files cheaply.",
    docs: "/docs/system-design/module-07",
    icon: IconBolt,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "caching-fundamentals",
        title: "Caching Fundamentals",
        docs: "/caching-fundamentals",
        description:
          "Cache-aside, write-through, and write-back, and what each trades away.",
        locked: true
      },
      {
        slug: "cache-eviction-policies",
        title: "Cache Eviction Policies (LRU, LFU, ARC)",
        docs: "/cache-eviction-policies",
        description:
          "How a full cache decides what to drop and how that affects hit rate.",
        locked: true
      },
      {
        slug: "cache-invalidation-and-consistency",
        title: "Cache Invalidation & Consistency",
        docs: "/cache-invalidation-and-consistency",
        description:
          "Keep a cache and its source of truth close using invalidation and TTLs.",
        locked: true
      },
      {
        slug: "cache-stampede",
        title: "Cache Stampede & Thundering Herd",
        docs: "/cache-stampede",
        description:
          "Why many misses at once can crush a database, and how to prevent it.",
        locked: true
      },
      {
        slug: "distributed-caching-and-redis",
        title: "Distributed Caching with Redis & Memcached",
        docs: "/distributed-caching-and-redis",
        description:
          "Scale caching across machines and see the ideas in a real system.",
        locked: true
      },
      {
        slug: "lab-redis-cache",
        title: "Lab: Redis Cache-Aside and a Cache Stampede Demo",
        docs: "/lab-redis-cache",
        description:
          "Build cache-aside with Redis, then reproduce a cache stampede and fix it.",
        isLab: true,
        locked: true
      },
      {
        slug: "object-block-file-storage",
        title: "Object, Block & File Storage",
        docs: "/object-block-file-storage",
        description:
          "Compare storage types, and learn how large files like images and videos are stored.",
        locked: true
      },
      {
        slug: "module-07-interview-questions",
        title: "Caching and Storage Interview Questions",
        docs: "/module-07-interview-questions",
        description: "Mixed questions and comparisons for Module 07.",
        locked: true
      }
    ]
  },

  {
    slug: "module-08",
    title: "Module 08 - Distributed Systems Essentials",
    description:
      "Learn the core rules of distributed data and how multi-node writes stay correct.",
    docs: "/docs/system-design/module-08",
    icon: IconScale,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "why-distributed-systems-are-hard",
        title: "Why Distributed Systems Are Hard",
        docs: "/why-distributed-systems-are-hard",
        description:
          "Partial failure, unreliable networks, and no shared clock or memory.",
        locked: true
      },
      {
        slug: "cap-theorem-and-pacelc",
        title: "CAP Theorem & PACELC",
        docs: "/cap-theorem-and-pacelc",
        description:
          "The partition trade-off, common mistakes, and the latency trade-off without a partition.",
        locked: true
      },
      {
        slug: "consistency-models",
        title: "Consistency Models",
        docs: "/consistency-models",
        description:
          "From strong to eventual, including causal and read-your-writes.",
        locked: true
      },
      {
        slug: "quorum-reads-writes",
        title: "Quorum Reads & Writes",
        docs: "/quorum-reads-writes",
        description:
          "Tune N, W, and R to trade consistency against availability.",
        locked: true
      },
      {
        slug: "consensus-and-leader-election",
        title: "Consensus & Leader Election (Raft, ZooKeeper, etcd)",
        docs: "/consensus-and-leader-election",
        description: "How nodes agree on one value and pick one leader.",
        locked: true
      },
      {
        slug: "two-phase-commit",
        title: "Two-Phase Commit",
        docs: "/two-phase-commit",
        description:
          "Atomic commits across nodes and why the protocol can block.",
        locked: true
      },
      {
        slug: "saga-pattern",
        title: "Saga Pattern",
        docs: "/saga-pattern",
        description:
          "Local transactions plus compensations instead of global locks.",
        locked: true
      },
      {
        slug: "distributed-locks",
        title: "Distributed Locks",
        docs: "/distributed-locks",
        description:
          "Mutual exclusion across nodes using leases and fencing tokens.",
        locked: true
      },
      {
        slug: "module-08-interview-questions",
        title: "Distributed Systems Interview Questions",
        docs: "/module-08-interview-questions",
        description: "Mixed questions and comparisons for Module 08.",
        locked: true
      }
    ]
  },

  {
    slug: "module-09",
    title: "Module 09 - Messaging & Real-Time Systems",
    description:
      "Learn how to decouple services with events and push live updates to users.",
    docs: "/docs/system-design/module-09",
    icon: IconMessage,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "messaging-fundamentals",
        title: "Messaging Fundamentals",
        docs: "/messaging-fundamentals",
        description:
          "Queues and pub/sub topics, and how they let producers and consumers scale on their own.",
        locked: true
      },
      {
        slug: "delivery-semantics",
        title: "Delivery Semantics, Retries & Dead-Letter Queues",
        docs: "/delivery-semantics",
        description:
          "At-least-once vs exactly-once, and how to isolate poison messages.",
        locked: true
      },
      {
        slug: "message-ordering",
        title: "Message Ordering, Partitioning & Consumer Groups",
        docs: "/message-ordering",
        description:
          "What order you can promise and how consumer groups scale processing.",
        locked: true
      },
      {
        slug: "kafka-internals",
        title: "Kafka Internals",
        docs: "/kafka-internals",
        description:
          "Partitions, offsets, replication, and in-sync replicas in a log-based broker.",
        locked: true
      },
      {
        slug: "change-data-capture",
        title: "CDC & the Transactional Outbox",
        docs: "/change-data-capture",
        description:
          "Turn database changes into events without losing or duplicating them.",
        locked: true
      },
      {
        slug: "lab-message-queue",
        title:
          "Lab: Build a Message Queue Pipeline with Retries and a Dead-Letter Queue",
        docs: "/lab-message-queue",
        description:
          "Build a producer and consumer in WSL, then watch retries, backoff, and a dead-letter queue at work.",
        isLab: true,
        locked: true
      },
      {
        slug: "real-time-delivery-models",
        title: "Real-Time Delivery: Polling, WebSockets, SSE & Presence",
        docs: "/real-time-delivery-models",
        description:
          "Ways to push updates and how to track who is online at scale.",
        locked: true
      },
      {
        slug: "fan-out-strategies",
        title: "Fan-Out on Write vs Fan-Out on Read",
        docs: "/fan-out-strategies",
        description:
          "Push updates to followers now or build the view when they ask.",
        locked: true
      },
      {
        slug: "module-09-interview-questions",
        title: "Messaging and Real-Time Interview Questions",
        docs: "/module-09-interview-questions",
        description: "Mixed questions and comparisons for Module 09.",
        locked: true
      }
    ]
  },

  {
    slug: "module-10",
    title: "Module 10 - Scalability, Reliability & Observability",
    description:
      "Learn how to scale a system, keep it up, and see what it is doing.",
    docs: "/docs/system-design/module-10",
    icon: IconTrendingUp,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "scaling-fundamentals",
        title: "Horizontal vs Vertical Scaling & Autoscaling",
        docs: "/scaling-fundamentals",
        description:
          "The two axes of scaling, why stateless services scale out, and how autoscaling reacts.",
        locked: true
      },
      {
        slug: "scaling-reads-vs-writes",
        title: "Scaling Reads vs Writes",
        docs: "/scaling-reads-vs-writes",
        description: "Why reads and writes need different toolkits.",
        locked: true
      },
      {
        slug: "latency-throughput-and-concurrency",
        title: "Bottlenecks, Latency vs Throughput & Connection Pooling",
        docs: "/latency-throughput-and-concurrency",
        description:
          "Find the real limit, then tune with batching, pools, and async I/O.",
        locked: true
      },
      {
        slug: "failure-modes-and-redundancy",
        title: "Failure Modes, Redundancy & Failover",
        docs: "/failure-modes-and-redundancy",
        description:
          "SPOF, cascading failure, and active-active vs active-passive designs.",
        locked: true
      },
      {
        slug: "slo-sli-sla",
        title: "SLI, SLO, SLA & Error Budgets",
        docs: "/slo-sli-sla",
        description:
          "Measure reliability and balance it against release speed.",
        locked: true
      },
      {
        slug: "disaster-recovery",
        title: "Backups & Disaster Recovery (RPO/RTO)",
        docs: "/disaster-recovery",
        description:
          "Backups, point-in-time recovery, and surviving the loss of a region.",
        locked: true
      },
      {
        slug: "observability",
        title: "Observability: Metrics, Logs & Distributed Tracing",
        docs: "/observability",
        description:
          "See what a running system is doing and find root causes fast.",
        locked: true
      },
      {
        slug: "module-10-interview-questions",
        title: "Scalability and Reliability Interview Questions",
        docs: "/module-10-interview-questions",
        description: "Mixed questions and comparisons for Module 10.",
        locked: true
      }
    ]
  },

  {
    slug: "module-11",
    title: "Module 11 - Microservices, Deployment & Security Essentials",
    description:
      "Learn how to split services, ship changes safely, and handle login and access.",
    docs: "/docs/system-design/module-11",
    icon: IconCloud,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "service-decomposition",
        title: "Monolith vs Microservices & Service Decomposition",
        docs: "/service-decomposition",
        description:
          "When to split, bounded contexts, and who owns which data.",
        locked: true
      },
      {
        slug: "service-discovery",
        title: "Service Discovery",
        docs: "/service-discovery",
        description:
          "How services find and call each other as instances come and go.",
        locked: true
      },
      {
        slug: "compute-models",
        title: "VMs vs Containers vs Serverless",
        docs: "/compute-models",
        description: "Compare cost, cold starts, and operational effort.",
        locked: true
      },
      {
        slug: "deployment-strategies",
        title: "Blue-Green, Canary & Zero-Downtime Deployments",
        docs: "/deployment-strategies",
        description: "Roll out changes safely, with feature flags.",
        locked: true
      },
      {
        slug: "authentication-and-authorization",
        title: "Authentication & Authorization (Sessions, Tokens, RBAC)",
        docs: "/authentication-and-authorization",
        description: "Verify who a user is, then decide what they may do.",
        locked: true
      },
      {
        slug: "oauth2-oidc",
        title: "OAuth2, OIDC & JWT",
        docs: "/oauth2-oidc",
        description:
          "Delegated access and login flows, and common JWT mistakes.",
        locked: true
      },
      {
        slug: "module-11-interview-questions",
        title: "Microservices and Security Interview Questions",
        docs: "/module-11-interview-questions",
        description: "Mixed questions and comparisons for Module 11.",
        locked: true
      }
    ]
  },

  {
    slug: "module-12",
    title: "Module 12 - Design Labs",
    description:
      "Practice full designs step by step, with estimates, diagrams, and trade-offs.",
    docs: "/docs/system-design/module-12",
    icon: IconFlask,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "design-lab-method",
        title: "The Design Lab Method: Steps for Any System Design",
        docs: "/design-lab-method",
        description:
          "The repeatable steps we use in every lab, from requirements to trade-offs.",
        locked: true
      },
      {
        slug: "lab-url-shortener",
        title: "Lab: Design Bitly (URL Shortener)",
        docs: "/lab-url-shortener",
        description:
          "Key generation, storage, caching, and redirects for a read-heavy service.",
        isLab: true,
        locked: true
      },
      {
        slug: "lab-news-feed",
        title: "Lab: Design a News Feed",
        docs: "/lab-news-feed",
        description:
          "Choose between fan-out on write and fan-out on read, and handle celebrity accounts.",
        isLab: true,
        locked: true
      },
      {
        slug: "lab-whatsapp-chat",
        title: "Lab: Design WhatsApp (Chat System)",
        docs: "/lab-whatsapp-chat",
        description:
          "WebSocket connections, message delivery and ordering, and online status.",
        isLab: true,
        locked: true
      },
      {
        slug: "lab-uber-dispatch",
        title: "Lab: Design Uber (Ride Matching)",
        docs: "/lab-uber-dispatch",
        description:
          "Location tracking, geospatial indexing, and real-time driver matching.",
        isLab: true,
        locked: true
      },
      {
        slug: "lab-youtube",
        title: "Lab: Design YouTube",
        docs: "/lab-youtube",
        description:
          "Video upload, processing pipeline, storage, CDN delivery, and adaptive streaming.",
        isLab: true,
        locked: true
      },
      {
        slug: "case-study-netflix-streaming",
        title: "Case Study: Netflix's Streaming Architecture",
        docs: "/case-study-netflix-streaming",
        description:
          "Video storage, CDN, and multi-region design for streaming.",
        locked: true
      },
      {
        slug: "lab-udemy",
        title: "Lab: Design Udemy (Online Learning Platform)",
        docs: "/lab-udemy",
        description:
          "Courses, video delivery, payments, search, and progress tracking in one design.",
        isLab: true,
        locked: true
      },
      {
        slug: "case-study-amazon-dynamo",
        title: "Case Study: Amazon Dynamo",
        docs: "/case-study-amazon-dynamo",
        description:
          "Quorums, consistent hashing, and vector clocks in leaderless replication.",
        locked: true
      },
      {
        slug: "module-12-interview-questions",
        title: "Design Labs Interview Questions",
        docs: "/module-12-interview-questions",
        description: "Follow-up questions interviewers ask on each design.",
        locked: true
      }
    ]
  },

  {
    slug: "module-13",
    title: "Module 13 - Interview Preparation",
    description:
      "Learn to manage time, think aloud, and practice with timed mock interviews.",
    docs: "/docs/system-design/module-13",
    icon: IconTargetArrow,
    isCore: true,
    locked: true,
    topics: [
      {
        slug: "interview-strategy",
        title: "Interview Strategy: Time, Communication & Common Mistakes",
        docs: "/interview-strategy",
        description:
          "Manage 45 minutes, think aloud, use hints, and avoid red flags.",
        locked: true
      },
      {
        slug: "estimation-drills",
        title: "Estimation Drills: Rapid Back-of-Envelope Practice",
        docs: "/estimation-drills",
        description:
          "Practice QPS, storage, and bandwidth math until it takes two minutes.",
        locked: true
      },
      {
        slug: "trade-off-cheat-sheet",
        title: "Trade-off Cheat Sheet: Choosing Between Common Options",
        docs: "/trade-off-cheat-sheet",
        description:
          "Quick decision tables for SQL vs NoSQL, cache strategies, queue vs stream, and more.",
        locked: true
      },
      {
        slug: "mock-interviews",
        title: "Mock Interviews: Timed Problems and a Self-Grading Rubric",
        docs: "/mock-interviews",
        description:
          "Solve unseen problems against the clock and grade yourself.",
        locked: true
      },
      {
        slug: "module-13-interview-questions",
        title: "Final Mixed Interview Questions",
        docs: "/module-13-interview-questions",
        description: "Questions that connect topics from every module.",
        locked: true
      }
    ]
  },

  {
    slug: "module-14",
    title: "Module 14 - Advanced Distributed Systems",
    description:
      "Time, gossip, replica repair, and Google Spanner, for senior-level depth.",
    docs: "/docs/system-design/module-14",
    icon: IconServer,
    isCore: false,
    locked: true,
    topics: [
      {
        slug: "logical-clocks-and-time",
        title: "Logical, Vector & Hybrid Clocks (TrueTime)",
        docs: "/logical-clocks-and-time",
        description: "Order events across machines without one perfect clock.",
        locked: true
      },
      {
        slug: "gossip-protocols",
        title: "Gossip Protocols & Failure Detection",
        docs: "/gossip-protocols",
        description:
          "Spread state and health across a cluster with no central coordinator.",
        locked: true
      },
      {
        slug: "anti-entropy-and-merkle-trees",
        title: "Read Repair, Anti-Entropy & Merkle Trees",
        docs: "/anti-entropy-and-merkle-trees",
        description: "How replicas find and fix differences in the background.",
        locked: true
      },
      {
        slug: "case-study-google-spanner",
        title: "Case Study: Google Spanner",
        docs: "/case-study-google-spanner",
        description:
          "How TrueTime and consensus give global strong consistency.",
        locked: true
      },
      {
        slug: "module-14-interview-questions",
        title: "Advanced Distributed Systems Interview Questions",
        docs: "/module-14-interview-questions",
        description: "Mixed questions and comparisons for Module 14.",
        locked: true
      }
    ]
  },

  {
    slug: "module-15",
    title: "Module 15 - Advanced Architecture, Resilience & Security",
    description:
      "Global traffic, overload control, event sourcing, multi-region design, and deeper security.",
    docs: "/docs/system-design/module-15",
    icon: IconShieldCheck,
    isCore: false,
    locked: true,
    topics: [
      {
        slug: "global-traffic-management",
        title: "Global Traffic Management (GeoDNS, Anycast)",
        docs: "/global-traffic-management",
        description:
          "Route users to the nearest healthy region and fail over across regions.",
        locked: true
      },
      {
        slug: "backpressure-and-load-shedding",
        title: "Backpressure, Load Shedding & Graceful Degradation",
        docs: "/backpressure-and-load-shedding",
        description:
          "Protect a system under pressure by slowing producers, dropping load, or serving less.",
        locked: true
      },
      {
        slug: "event-sourcing-cqrs",
        title: "Event Sourcing & CQRS",
        docs: "/event-sourcing-cqrs",
        description: "Store state as events and split reads from writes.",
        locked: true
      },
      {
        slug: "multi-region-architecture",
        title: "Multi-Region Architecture",
        docs: "/multi-region-architecture",
        description:
          "Design for low latency and high availability across regions.",
        locked: true
      },
      {
        slug: "chaos-engineering",
        title: "Chaos Engineering",
        docs: "/chaos-engineering",
        description: "Test resilience by injecting failures on purpose.",
        locked: true
      },
      {
        slug: "encryption-and-key-management",
        title: "Encryption at Rest, in Transit & Key Management",
        docs: "/encryption-and-key-management",
        description:
          "Protect data on disk and on the wire, and keep keys safe.",
        locked: true
      },
      {
        slug: "ddos-mitigation",
        title: "DDoS Mitigation & Abuse Prevention",
        docs: "/ddos-mitigation",
        description:
          "Defend the edge and the API layer against floods and abuse.",
        locked: true
      },
      {
        slug: "module-15-interview-questions",
        title: "Advanced Architecture Interview Questions",
        docs: "/module-15-interview-questions",
        description: "Mixed questions and comparisons for Module 15.",
        locked: true
      }
    ]
  },

  {
    slug: "module-16",
    title: "Module 16 - Advanced Data Systems & Search",
    description:
      "Data warehouses, distributed file systems, search engines, and probabilistic structures.",
    docs: "/docs/system-design/module-16",
    icon: IconStack2,
    isCore: false,
    locked: true,
    topics: [
      {
        slug: "olap-and-data-warehousing",
        title: "OLAP, Data Warehouses & Data Lakes",
        docs: "/olap-and-data-warehousing",
        description: "Columnar storage, ETL vs ELT, and analytics at scale.",
        locked: true
      },
      {
        slug: "distributed-file-systems-and-erasure-coding",
        title: "Distributed File Systems & Erasure Coding",
        docs: "/distributed-file-systems-and-erasure-coding",
        description:
          "HDFS and GFS style storage, and durability with less overhead than replication.",
        locked: true
      },
      {
        slug: "inverted-index-and-ranking",
        title: "Inverted Index & Ranking (TF-IDF, BM25)",
        docs: "/inverted-index-and-ranking",
        description: "How text becomes searchable and how results are ranked.",
        locked: true
      },
      {
        slug: "distributed-search-architecture",
        title: "Distributed Search & Near Real-Time Indexing",
        docs: "/distributed-search-architecture",
        description:
          "Sharded search indexes, scatter-gather queries, and fresh data in seconds.",
        locked: true
      },
      {
        slug: "vector-and-semantic-search",
        title: "Vector & Semantic Search",
        docs: "/vector-and-semantic-search",
        description: "Embeddings and approximate nearest neighbor search.",
        locked: true
      },
      {
        slug: "probabilistic-data-structures",
        title: "Bloom Filters, HyperLogLog & Count-Min Sketch",
        docs: "/probabilistic-data-structures",
        description:
          "Trade a little accuracy for huge memory savings at billion scale.",
        locked: true
      },
      {
        slug: "lab-search-typeahead",
        title: "Lab: Design Search Autocomplete (Typeahead)",
        docs: "/lab-search-typeahead",
        description: "Tries, ranking, caching, and keeping suggestions fresh.",
        isLab: true,
        locked: true
      },
      {
        slug: "module-16-interview-questions",
        title: "Advanced Data Systems Interview Questions",
        docs: "/module-16-interview-questions",
        description: "Mixed questions and comparisons for Module 16.",
        locked: true
      }
    ]
  }
]);

export const CORE_MODULES = SYSTEM_DESIGN_DATA.filter(module => module.isCore);
export const LATER_MODULES = SYSTEM_DESIGN_DATA.filter(
  module => !module.isCore
);
