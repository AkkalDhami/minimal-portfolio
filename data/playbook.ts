import { IPlaybook } from "@/types/app.types";

export const PLAYBOOK_DATA = [
  {
    slug: "rest-api-basic",
    title: "01. REST API Design Principles",
    description:
      "REST API design principles are guidelines used to build scalable, maintainable, and predictable APIs.",
    docs: "/docs/playbook/rest-api-basic"
  },
  {
    slug: "http-status-codes",
    title: "02. HTTP Methods and Status Codes",
    description:
      "HTTP methods define what action the client wants to perform on a resource, while HTTP status codes indicate the result of that action.",
    docs: "/docs/playbook/http-status-codes"
  },
  {
    slug: "backend-fundamentals-01",
    title: "03. Backend Fundamentals: 01",
    description:
      "Backend fundamentals encompass the core concepts and technologies that form the foundation of backend development, including server architecture, databases, APIs, and security.",
    docs: "/docs/playbook/backend-fundamentals-01"
  },
  {
    slug: "backend-fundamentals-02",
    title: "04. Backend Fundamentals: 02",
    description:
      "Backend fundamentals encompass the core concepts and technologies that form the foundation of backend development, including server architecture, databases, APIs, and security.",
    docs: "/docs/playbook/backend-fundamentals-02"
  },
  {
    slug: "github-oauth",
    title: "05. GitHub OAuth in Node.js Application",
    description:
      "Learn to implement a full GitHub OAuth flow in Node.js, covering request, callback, token exchange, and user data retrieval.",
    docs: "/docs/playbook/github-oauth"
  },
  {
    slug: "google-oauth",
    title: "06. Google OAuth in Node.js Application",
    description:
      "Learn to implement Google OAuth flow in Node.js, covering request, callback, token exchange, and user data retrieval.",
    docs: "/docs/playbook/google-oauth"
  },
  {
    slug: "mongodb-aggregation",
    title: "07. MongoDB Aggregation",
    description:
      "Master MongoDB aggregation using pipelines, $group, $lookup, $match, and complex data processing with real-world examples.",
    docs: "/docs/playbook/mongodb-aggregation"
  },
  {
    slug: "yaml",
    title: "08. Introduction to YAML",
    description:
      "Learn YAML fundamentals including syntax, objects, arrays, nesting, and real-world configuration examples.",
    docs: "/docs/playbook/yaml"
  },
  {
    slug: "normalization",
    title: "09. Basics Concepts of Normalization",
    description:
      "Learn database normalization concepts including 1NF, 2NF, 3NF, BCNF, and common use cases.",
    docs: "/docs/playbook/normalization"
  },
  {
    slug: "nodejs-tooling-setup",
    title:
      "10. Setting Up  ESLint, Commitlint, Lint-Staged, Husky, and Prettier in a Node.js Application",
    description:
      "Learn to set up essential development tools in a Node.js application, including ESLint, Commitlint, Lint-Staged, Husky, and Prettier.",
    docs: "/docs/playbook/nodejs-tooling-setup"
  },
  {
    slug: "replication-and-sharding",
    title: "11. Replication and Sharding",
    description: "Learn about replication and sharding",
    docs: "/docs/playbook/replication-and-sharding"
  },
  {
    slug: "redis",
    title: "12. Introduction to Redis",
    description:
      "Learn the basics of Redis, an in-memory key-value database, and how to use it effectively in your applications.",
    docs: "/docs/playbook/redis"
  },
  {
    slug: "kafka",
    title: "13. Introduction to Kafka",
    description:
      "Understand Kafka fundamentals and how it enables scalable, fault-tolerant asynchronous communication between services.",
    docs: "/docs/playbook/kafka"
  }
] satisfies IPlaybook[];
