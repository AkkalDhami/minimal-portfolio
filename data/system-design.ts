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
  IconBuildingSkyscraper,
  IconListSearch,
  IconSitemap,
  IconStack2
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
          "How DNS works and how a request travels across the internet."
      },
      {
        slug: "functional-vs-nonfunctional-requirements",
        title: "Functional vs Non-Functional Requirements",
        docs: "/functional-vs-nonfunctional-requirements",
        description:
          "Separate what a system must do from how well it must do it."
      },
      {
        slug: "capacity-estimation",
        title: "Capacity Estimation & Back-of-Envelope Math",
        docs: "/capacity-estimation",
        description: "Estimate QPS, storage, and bandwidth from user numbers."
      },
      {
        slug: "latency-budgeting",
        title: "Latency Budgeting",
        docs: "/latency-budgeting",
        description:
          "Split a total latency target across network, cache, and database using p50, p95, and p99."
      },
      {
        slug: "load-balancing",
        title: "Load Balancing - Distributing Traffic the Right Way",
        docs: "/load-balancing",
        description: "Algorithms, L4 vs L7, health checks, and sticky sessions."
      },
      {
        slug: "client-server-model",
        title: "Client-Server Model",
        docs: "/client-server-model",
        description:
          "The request-response relationship behind almost every system."
      },
      {
        slug: "trade-off-driven-design",
        title: "Trade-off Driven Decision-Making",
        docs: "/trade-off-driven-design",
        description:
          "Why every choice gives something up, and how to explain it."
      },
      {
        slug: "module-01-interview-questions",
        title: "Fundamentals Interview Questions",
        docs: "/module-01-interview-questions",
        description: "Mixed questions and comparisons for Module 01."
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
    topics: [
      {
        slug: "osi-tcp-ip-model",
        title: "OSI & TCP/IP Layers",
        docs: "/osi-tcp-ip-model",
        description:
          "How data is layered from the application down to the wire."
      },
      {
        slug: "tcp-vs-udp",
        title: "TCP vs UDP",
        docs: "/tcp-vs-udp",
        description:
          "Reliable ordered delivery vs fast connectionless delivery, and when to pick each."
      },
      {
        slug: "http-1-2-3",
        title: "HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC)",
        docs: "/http-1-2-3",
        description: "How each HTTP version changed connections and latency."
      },
      {
        slug: "tls-handshake-and-pki",
        title: "HTTPS, TLS Handshake & Certificates",
        docs: "/tls-handshake-and-pki",
        description:
          "How encryption and identity checks work over an open network."
      },
      {
        slug: "cdn-architecture",
        title: "CDN & Edge Basics",
        docs: "/cdn-architecture",
        description:
          "How edge locations cut latency and protect the origin server."
      },
      {
        slug: "module-02-interview-questions",
        title: "Networking Interview Questions",
        docs: "/module-02-interview-questions",
        description: "Mixed questions and comparisons for Module 02."
      }
    ]
  },

  {
    slug: "module-03",
    title: "Module 03 - API Design & Service Resilience",
    description:
      "Learn how to design stable APIs and keep calls between services safe.",
    docs: "/docs/system-design/module-03",
    icon: IconApi,
    isCore: true,
    topics: [
      {
        slug: "api-design-paradigms",
        title: "REST vs RPC (gRPC) vs GraphQL",
        docs: "/api-design-paradigms",
        description:
          "Compare API styles and pick the right one for the consumer."
      },
      {
        slug: "api-versioning",
        title: "API Versioning, Pagination & Backward Compatibility",
        docs: "/api-versioning",
        description:
          "Change an API without breaking clients, and page through big results safely."
      },
      {
        slug: "idempotency",
        title: "Idempotency & Safe Retries",
        docs: "/idempotency",
        description:
          "Design operations that are safe to repeat, using idempotency keys."
      },
      {
        slug: "retries-and-circuit-breakers",
        title: "Timeouts, Retries, Backoff & Circuit Breakers",
        docs: "/retries-and-circuit-breakers",
        description:
          "Call other services safely and stop failures from spreading."
      },
      {
        slug: "rate-limiting-algorithms",
        title: "Rate Limiting (Token Bucket, Sliding Window)",
        docs: "/rate-limiting-algorithms",
        description:
          "The main rate-limiting algorithms and how to protect a service."
      },
      {
        slug: "api-gateways",
        title: "Reverse Proxy, API Gateway & BFF",
        docs: "/api-gateways",
        description:
          "Forward vs reverse proxy, central auth and routing, and Backend-for-Frontend."
      },
      {
        slug: "module-03-interview-questions",
        title: "API Design Interview Questions",
        docs: "/module-03-interview-questions",
        description: "Mixed questions and comparisons for Module 03."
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
    topics: [
      {
        slug: "database-landscape",
        title: "The Database Landscape: OLTP, OLAP & Choosing a Type",
        docs: "/database-landscape",
        description:
          "Map the database families and learn how to choose one from the workload."
      },
      {
        slug: "relational-modeling-and-normalization",
        title: "Relational Modeling & Normalization (1NF to BCNF)",
        docs: "/relational-modeling-and-normalization",
        description: "Keys, relationships, ER diagrams, and normal forms."
      },
      {
        slug: "denormalization-and-access-patterns",
        title: "Denormalization & Access-Pattern-First Modeling",
        docs: "/denormalization-and-access-patterns",
        description:
          "Design the schema from the queries, and know when to break normal forms."
      },
      {
        slug: "sql-query-essentials",
        title: "SQL for System Design: Joins, Aggregates & Window Functions",
        docs: "/sql-query-essentials",
        description:
          "The SQL you need to reason about query cost and data shape."
      },
      {
        slug: "how-databases-store-data",
        title:
          "How Databases Store Data: Pages, Rows, Columns & the Buffer Pool",
        docs: "/how-databases-store-data",
        description:
          "Disk pages, heap files, row vs column layout, and memory caching inside a database."
      },
      {
        slug: "btree-storage-engines",
        title: "B-Trees and B+Trees",
        docs: "/btree-storage-engines",
        description:
          "The read-optimized structure behind most relational databases."
      },
      {
        slug: "lsm-tree-storage-engines",
        title: "LSM-Trees, SSTables & Compaction",
        docs: "/lsm-tree-storage-engines",
        description:
          "The write-optimized structure behind Cassandra, RocksDB, and LevelDB."
      },
      {
        slug: "write-ahead-log-and-recovery",
        title: "Write-Ahead Log & Crash Recovery",
        docs: "/write-ahead-log-and-recovery",
        description:
          "How databases stay durable and recover cleanly after a crash."
      },
      {
        slug: "module-04-interview-questions",
        title: "Database Modeling and Storage Interview Questions",
        docs: "/module-04-interview-questions",
        description: "Mixed questions and comparisons for Module 04."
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
    topics: [
      {
        slug: "indexing-fundamentals",
        title:
          "Indexing Fundamentals: Primary, Secondary, Composite & Covering",
        docs: "/indexing-fundamentals",
        description:
          "How indexes speed up reads, what they cost on writes, and the leftmost-prefix rule."
      },
      {
        slug: "advanced-index-types",
        title: "Advanced Indexes: Hash, Partial, Full-Text, Spatial & Bitmap",
        docs: "/advanced-index-types",
        description: "Specialised index types and when each one fits."
      },
      {
        slug: "query-execution-and-optimizer",
        title: "Query Execution & the Cost-Based Optimizer",
        docs: "/query-execution-and-optimizer",
        description:
          "How a query is parsed, planned, and run, including join algorithms."
      },
      {
        slug: "query-optimization-practice",
        title:
          "Query Optimization in Practice: EXPLAIN, N+1 & Keyset Pagination",
        docs: "/query-optimization-practice",
        description:
          "Find and fix slow queries hands-on with real execution plans."
      },
      {
        slug: "transactions-and-acid",
        title: "Transactions & ACID",
        docs: "/transactions-and-acid",
        description:
          "What atomicity, consistency, isolation, and durability really promise."
      },
      {
        slug: "isolation-levels-and-anomalies",
        title: "Isolation Levels & Anomalies",
        docs: "/isolation-levels-and-anomalies",
        description:
          "Dirty reads, phantoms, write skew, and which isolation level prevents each."
      },
      {
        slug: "mvcc-and-snapshot-isolation",
        title: "MVCC & Snapshot Isolation",
        docs: "/mvcc-and-snapshot-isolation",
        description:
          "How databases let readers and writers work together without blocking."
      },
      {
        slug: "locking-and-concurrency-control",
        title: "Locking, Deadlocks & Optimistic vs Pessimistic Control",
        docs: "/locking-and-concurrency-control",
        description:
          "Two-phase locking, row locks, deadlock handling, and version-based updates."
      },
      {
        slug: "module-05-interview-questions",
        title: "Indexing and Transactions Interview Questions",
        docs: "/module-05-interview-questions",
        description: "Mixed questions and comparisons for Module 05."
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
    topics: [
      {
        slug: "replication-fundamentals",
        title: "Replication: Leader-Follower, Lag & Failover",
        docs: "/replication-fundamentals",
        description:
          "Sync vs async replication, replication lag, and how failover works."
      },
      {
        slug: "multi-leader-and-leaderless-replication",
        title: "Multi-Leader & Leaderless Replication",
        docs: "/multi-leader-and-leaderless-replication",
        description:
          "Write conflicts, conflict resolution, and Dynamo-style replication."
      },
      {
        slug: "partitioning-and-sharding",
        title: "Partitioning & Sharding",
        docs: "/partitioning-and-sharding",
        description:
          "Range, hash, and directory partitioning, and secondary indexes across shards."
      },
      {
        slug: "consistent-hashing",
        title: "Consistent Hashing",
        docs: "/consistent-hashing",
        description:
          "Add or remove nodes while moving only a small part of the data."
      },
      {
        slug: "hot-partitions-and-resharding",
        title: "Hot Partitions & Resharding",
        docs: "/hot-partitions-and-resharding",
        description:
          "Why keys become uneven and how to rebalance without downtime."
      },
      {
        slug: "nosql-databases-deep-dive",
        title:
          "NoSQL Deep Dive: Key-Value, Document, Wide-Column, Graph & Time-Series",
        docs: "/nosql-databases-deep-dive",
        description:
          "How each NoSQL family works inside and which workload suits it."
      },
      {
        slug: "schema-migration",
        title: "Zero-Downtime Schema Migration (Expand-Contract)",
        docs: "/schema-migration",
        description: "Change schema and storage in a live system safely."
      },
      {
        slug: "module-06-interview-questions",
        title: "Replication, Sharding and NoSQL Interview Questions",
        docs: "/module-06-interview-questions",
        description: "Mixed questions and comparisons for Module 06."
      }
    ]
  },

  {
    slug: "module-07",
    title: "Module 07 - Caching",
    description:
      "Learn how caching trades freshness for speed, from one node to a cluster.",
    docs: "/docs/system-design/module-07",
    icon: IconBolt,
    isCore: true,
    topics: [
      {
        slug: "caching-fundamentals",
        title: "Caching Fundamentals",
        docs: "/caching-fundamentals",
        description:
          "Cache-aside, write-through, and write-back, and what each trades away."
      },
      {
        slug: "cache-eviction-policies",
        title: "Cache Eviction Policies (LRU, LFU, ARC)",
        docs: "/cache-eviction-policies",
        description:
          "How a full cache decides what to drop and how that affects hit rate."
      },
      {
        slug: "cache-invalidation-and-consistency",
        title: "Cache Invalidation & Consistency",
        docs: "/cache-invalidation-and-consistency",
        description:
          "Keep a cache and its source of truth close using invalidation and TTLs."
      },
      {
        slug: "cache-stampede",
        title: "Cache Stampede & Thundering Herd",
        docs: "/cache-stampede",
        description:
          "Why many misses at once can crush a database, and how to prevent it."
      },
      {
        slug: "distributed-caching-and-redis",
        title: "Distributed Caching with Redis & Memcached",
        docs: "/distributed-caching-and-redis",
        description:
          "Scale caching across machines and see the ideas in a real system."
      },
      {
        slug: "module-07-interview-questions",
        title: "Caching Interview Questions",
        docs: "/module-07-interview-questions",
        description: "Mixed questions and comparisons for Module 07."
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
    topics: [
      {
        slug: "why-distributed-systems-are-hard",
        title: "Why Distributed Systems Are Hard",
        docs: "/why-distributed-systems-are-hard",
        description:
          "Partial failure, unreliable networks, and no shared clock or memory."
      },
      {
        slug: "cap-theorem-and-pacelc",
        title: "CAP Theorem & PACELC",
        docs: "/cap-theorem-and-pacelc",
        description:
          "The partition trade-off, common mistakes, and the latency trade-off without a partition."
      },
      {
        slug: "consistency-models",
        title: "Consistency Models",
        docs: "/consistency-models",
        description:
          "From strong to eventual, including causal and read-your-writes."
      },
      {
        slug: "quorum-reads-writes",
        title: "Quorum Reads & Writes",
        docs: "/quorum-reads-writes",
        description:
          "Tune N, W, and R to trade consistency against availability."
      },
      {
        slug: "consensus-and-leader-election",
        title: "Consensus & Leader Election (Raft, ZooKeeper, etcd)",
        docs: "/consensus-and-leader-election",
        description: "How nodes agree on one value and pick one leader."
      },
      {
        slug: "two-phase-commit",
        title: "Two-Phase Commit",
        docs: "/two-phase-commit",
        description:
          "Atomic commits across nodes and why the protocol can block."
      },
      {
        slug: "saga-pattern",
        title: "Saga Pattern",
        docs: "/saga-pattern",
        description:
          "Local transactions plus compensations instead of global locks."
      },
      {
        slug: "distributed-locks",
        title: "Distributed Locks",
        docs: "/distributed-locks",
        description:
          "Mutual exclusion across nodes using leases and fencing tokens."
      },
      {
        slug: "module-08-interview-questions",
        title: "Distributed Systems Interview Questions",
        docs: "/module-08-interview-questions",
        description: "Mixed questions and comparisons for Module 08."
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
    topics: [
      {
        slug: "messaging-fundamentals",
        title: "Messaging Fundamentals",
        docs: "/messaging-fundamentals",
        description:
          "Queues and pub/sub topics, and how they let producers and consumers scale on their own."
      },
      {
        slug: "delivery-semantics",
        title: "Delivery Semantics, Retries & Dead-Letter Queues",
        docs: "/delivery-semantics",
        description:
          "At-least-once vs exactly-once, and how to isolate poison messages."
      },
      {
        slug: "message-ordering",
        title: "Message Ordering, Partitioning & Consumer Groups",
        docs: "/message-ordering",
        description:
          "What order you can promise and how consumer groups scale processing."
      },
      {
        slug: "kafka-internals",
        title: "Kafka Internals",
        docs: "/kafka-internals",
        description:
          "Partitions, offsets, replication, and in-sync replicas in a log-based broker."
      },
      {
        slug: "change-data-capture",
        title: "CDC & the Transactional Outbox",
        docs: "/change-data-capture",
        description:
          "Turn database changes into events without losing or duplicating them."
      },
      {
        slug: "real-time-delivery-models",
        title: "Real-Time Delivery: Polling, WebSockets, SSE & Presence",
        docs: "/real-time-delivery-models",
        description:
          "Ways to push updates and how to track who is online at scale."
      },
      {
        slug: "fan-out-strategies",
        title: "Fan-Out on Write vs Fan-Out on Read",
        docs: "/fan-out-strategies",
        description:
          "Push updates to followers now or build the view when they ask."
      },
      {
        slug: "module-09-interview-questions",
        title: "Messaging and Real-Time Interview Questions",
        docs: "/module-09-interview-questions",
        description: "Mixed questions and comparisons for Module 09."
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
    topics: [
      {
        slug: "scaling-fundamentals",
        title: "Horizontal vs Vertical Scaling & Autoscaling",
        docs: "/scaling-fundamentals",
        description:
          "The two axes of scaling, why stateless services scale out, and how autoscaling reacts."
      },
      {
        slug: "scaling-reads-vs-writes",
        title: "Scaling Reads vs Writes",
        docs: "/scaling-reads-vs-writes",
        description: "Why reads and writes need different toolkits."
      },
      {
        slug: "latency-throughput-and-concurrency",
        title: "Bottlenecks, Latency vs Throughput & Connection Pooling",
        docs: "/latency-throughput-and-concurrency",
        description:
          "Find the real limit, then tune with batching, pools, and async I/O."
      },
      {
        slug: "failure-modes-and-redundancy",
        title: "Failure Modes, Redundancy & Failover",
        docs: "/failure-modes-and-redundancy",
        description:
          "SPOF, cascading failure, and active-active vs active-passive designs."
      },
      {
        slug: "slo-sli-sla",
        title: "SLI, SLO, SLA & Error Budgets",
        docs: "/slo-sli-sla",
        description: "Measure reliability and balance it against release speed."
      },
      {
        slug: "disaster-recovery",
        title: "Backups & Disaster Recovery (RPO/RTO)",
        docs: "/disaster-recovery",
        description:
          "Backups, point-in-time recovery, and surviving the loss of a region."
      },
      {
        slug: "observability",
        title: "Observability: Metrics, Logs & Distributed Tracing",
        docs: "/observability",
        description:
          "See what a running system is doing and find root causes fast."
      },
      {
        slug: "module-10-interview-questions",
        title: "Scalability and Reliability Interview Questions",
        docs: "/module-10-interview-questions",
        description: "Mixed questions and comparisons for Module 10."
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
    topics: [
      {
        slug: "service-decomposition",
        title: "Monolith vs Microservices & Service Decomposition",
        docs: "/service-decomposition",
        description: "When to split, bounded contexts, and who owns which data."
      },
      {
        slug: "service-discovery",
        title: "Service Discovery",
        docs: "/service-discovery",
        description:
          "How services find and call each other as instances come and go."
      },
      {
        slug: "compute-models",
        title: "VMs vs Containers vs Serverless",
        docs: "/compute-models",
        description: "Compare cost, cold starts, and operational effort."
      },
      {
        slug: "deployment-strategies",
        title: "Blue-Green, Canary & Zero-Downtime Deployments",
        docs: "/deployment-strategies",
        description: "Roll out changes safely, with feature flags."
      },
      {
        slug: "authentication-and-authorization",
        title: "Authentication & Authorization (Sessions, Tokens, RBAC)",
        docs: "/authentication-and-authorization",
        description: "Verify who a user is, then decide what they may do."
      },
      {
        slug: "oauth2-oidc",
        title: "OAuth2, OIDC & JWT",
        docs: "/oauth2-oidc",
        description:
          "Delegated access and login flows, and common JWT mistakes."
      },
      {
        slug: "module-11-interview-questions",
        title: "Microservices and Security Interview Questions",
        docs: "/module-11-interview-questions",
        description: "Mixed questions and comparisons for Module 11."
      }
    ]
  },

  {
    slug: "module-12",
    title: "Module 12 - Case Studies & Interview Practice",
    description:
      "Put every module together on classic designs and real company systems.",
    docs: "/docs/system-design/module-12",
    icon: IconBuildingSkyscraper,
    isCore: true,
    topics: [
      {
        slug: "interview-framework",
        title: "A Framework for Any System Design Interview",
        docs: "/interview-framework",
        description:
          "A repeatable step-by-step approach, from requirements to trade-offs."
      },
      {
        slug: "case-study-url-shortener",
        title: "Case Study: URL Shortener at Scale",
        docs: "/case-study-url-shortener",
        description:
          "Key generation, hashing, and caching for a read-heavy service."
      },
      {
        slug: "case-study-news-feed",
        title: "Case Study: News Feed Generation",
        docs: "/case-study-news-feed",
        description:
          "Fan-out and ranking trade-offs in feeds like Facebook and Twitter."
      },
      {
        slug: "case-study-whatsapp-messaging",
        title: "Case Study: WhatsApp at Billions of Messages",
        docs: "/case-study-whatsapp-messaging",
        description:
          "Connection management and delivery guarantees at huge scale."
      },
      {
        slug: "case-study-netflix-streaming",
        title: "Case Study: Netflix's Streaming Architecture",
        docs: "/case-study-netflix-streaming",
        description:
          "Video storage, CDN, and multi-region design for streaming."
      },
      {
        slug: "case-study-uber-dispatch",
        title: "Case Study: Uber's Dispatch System",
        docs: "/case-study-uber-dispatch",
        description: "Geospatial indexing and real-time rider-driver matching."
      },
      {
        slug: "case-study-amazon-dynamo",
        title: "Case Study: Amazon Dynamo",
        docs: "/case-study-amazon-dynamo",
        description:
          "Quorums, consistent hashing, and vector clocks in leaderless replication."
      },
      {
        slug: "module-12-interview-questions",
        title: "Final Mixed Interview Questions",
        docs: "/module-12-interview-questions",
        description: "Questions that connect topics from every module."
      }
    ]
  },

  {
    slug: "module-13",
    title: "Module 13 - Advanced Distributed Systems",
    description:
      "Time, gossip, replica repair, and Google Spanner, for senior-level depth.",
    docs: "/docs/system-design/module-13",
    icon: IconServer,
    isCore: false,
    topics: [
      {
        slug: "logical-clocks-and-time",
        title: "Logical, Vector & Hybrid Clocks (TrueTime)",
        docs: "/logical-clocks-and-time",
        description: "Order events across machines without one perfect clock."
      },
      {
        slug: "gossip-protocols",
        title: "Gossip Protocols & Failure Detection",
        docs: "/gossip-protocols",
        description:
          "Spread state and health across a cluster with no central coordinator."
      },
      {
        slug: "anti-entropy-and-merkle-trees",
        title: "Read Repair, Anti-Entropy & Merkle Trees",
        docs: "/anti-entropy-and-merkle-trees",
        description: "How replicas find and fix differences in the background."
      },
      {
        slug: "case-study-google-spanner",
        title: "Case Study: Google Spanner",
        docs: "/case-study-google-spanner",
        description:
          "How TrueTime and consensus give global strong consistency."
      },
      {
        slug: "module-13-interview-questions",
        title: "Advanced Distributed Systems Interview Questions",
        docs: "/module-13-interview-questions",
        description: "Mixed questions and comparisons for Module 13."
      }
    ]
  },
  {
    slug: "module-14",
    title: "Module 14 - Advanced Architecture, Resilience & Security",
    description:
      "Global traffic, overload control, event sourcing, multi-region design, and deeper security.",
    docs: "/docs/system-design/module-14",
    icon: IconShieldCheck,
    isCore: false,
    topics: [
      {
        slug: "global-traffic-management",
        title: "Global Traffic Management (GeoDNS, Anycast)",
        docs: "/global-traffic-management",
        description:
          "Route users to the nearest healthy region and fail over across regions."
      },
      {
        slug: "backpressure-and-load-shedding",
        title: "Backpressure, Load Shedding & Graceful Degradation",
        docs: "/backpressure-and-load-shedding",
        description:
          "Protect a system under pressure by slowing producers, dropping load, or serving less."
      },
      {
        slug: "event-sourcing-cqrs",
        title: "Event Sourcing & CQRS",
        docs: "/event-sourcing-cqrs",
        description: "Store state as events and split reads from writes."
      },
      {
        slug: "multi-region-architecture",
        title: "Multi-Region Architecture",
        docs: "/multi-region-architecture",
        description:
          "Design for low latency and high availability across regions."
      },
      {
        slug: "chaos-engineering",
        title: "Chaos Engineering",
        docs: "/chaos-engineering",
        description: "Test resilience by injecting failures on purpose."
      },
      {
        slug: "encryption-and-key-management",
        title: "Encryption at Rest, in Transit & Key Management",
        docs: "/encryption-and-key-management",
        description: "Protect data on disk and on the wire, and keep keys safe."
      },
      {
        slug: "ddos-mitigation",
        title: "DDoS Mitigation & Abuse Prevention",
        docs: "/ddos-mitigation",
        description:
          "Defend the edge and the API layer against floods and abuse."
      },
      {
        slug: "module-14-interview-questions",
        title: "Advanced Architecture Interview Questions",
        docs: "/module-14-interview-questions",
        description: "Mixed questions and comparisons for Module 14."
      }
    ]
  },
  {
    slug: "module-15",
    title: "Module 15 - Advanced Data Systems & Search",
    description:
      "Data warehouses, large-scale storage, search engines, and probabilistic structures.",
    docs: "/docs/system-design/module-15",
    icon: IconStack2,
    isCore: false,
    topics: [
      {
        slug: "olap-and-data-warehousing",
        title: "OLAP, Data Warehouses & Data Lakes",
        docs: "/olap-and-data-warehousing",
        description: "Columnar storage, ETL vs ELT, and analytics at scale."
      },
      {
        slug: "object-block-file-storage",
        title: "Object, Block & File Storage",
        docs: "/object-block-file-storage",
        description:
          "Compare storage types and the access pattern each is built for."
      },
      {
        slug: "distributed-file-systems-and-erasure-coding",
        title: "Distributed File Systems & Erasure Coding",
        docs: "/distributed-file-systems-and-erasure-coding",
        description:
          "HDFS and GFS style storage, and durability with less overhead than replication."
      },
      {
        slug: "inverted-index-and-ranking",
        title: "Inverted Index & Ranking (TF-IDF, BM25)",
        docs: "/inverted-index-and-ranking",
        description: "How text becomes searchable and how results are ranked."
      },
      {
        slug: "distributed-search-architecture",
        title: "Distributed Search & Near Real-Time Indexing",
        docs: "/distributed-search-architecture",
        description:
          "Sharded search indexes, scatter-gather queries, and fresh data in seconds."
      },
      {
        slug: "vector-and-semantic-search",
        title: "Vector & Semantic Search",
        docs: "/vector-and-semantic-search",
        description: "Embeddings and approximate nearest neighbor search."
      },
      {
        slug: "probabilistic-data-structures",
        title: "Bloom Filters, HyperLogLog & Count-Min Sketch",
        docs: "/probabilistic-data-structures",
        description:
          "Trade a little accuracy for huge memory savings at billion scale."
      },
      {
        slug: "module-15-interview-questions",
        title: "Advanced Data Systems Interview Questions",
        docs: "/module-15-interview-questions",
        description: "Mixed questions and comparisons for Module 15."
      }
    ]
  }
]);

export const CORE_MODULES = SYSTEM_DESIGN_DATA.filter(module => module.isCore);
export const LATER_MODULES = SYSTEM_DESIGN_DATA.filter(
  module => !module.isCore
);
