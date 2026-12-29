import { IModule } from "@/types/app.types";
import { createModules } from "@/utils/networking";
import {
  IconNetwork,
  IconTerminal2,
  IconBrandPython,
  IconLock,
  IconSearch,
  IconWorldWww,
  IconApi,
  IconCode,
  IconGitBranch,
  IconCloud,
  IconBug,
  IconSitemap,
  IconFlask,
  IconBriefcase
} from "@tabler/icons-react";

export const CYBERSECURITY_DATA: IModule[] = createModules([
  {
    slug: "module-01",
    title: "Module 01 - Cybersecurity Fundamentals",
    description:
      "Learn the foundational security concepts, common threats, vulnerabilities, risks, and security controls.",
    docs: "/docs/cybersecurity/module-01",
    icon: IconLock,
    topics: [
      {
        slug: "cybersecurity-basics",
        title: "Cybersecurity Basics",
        docs: "/cybersecurity-basics",
        description:
          "Understand assets, threats, vulnerabilities, exploits, risks, attacks, and security controls."
      },
      {
        slug: "cia-triad",
        title: "CIA Triad",
        docs: "/cia-triad",
        description:
          "Confidentiality, Integrity, and Availability with practical real-world security examples."
      },
      {
        slug: "security-principles",
        title: "Security Principles",
        docs: "/security-principles",
        description:
          "Least privilege, defense in depth, zero trust, separation of duties, and fail-safe defaults."
      },
      {
        slug: "security-controls",
        title: "Security Controls",
        docs: "/security-controls",
        description:
          "Understand Preventive, detective, and corrective controls with technical, administrative, and physical examples."
      },
      {
        slug: "authentication-and-authorization",
        title: "Authentication and Authorization",
        docs: "/authentication-and-authorization",
        description:
          "Understand identity verification, access permissions, access control, and the principle of least privilege."
      },
      {
        slug: "cryptography-fundamentals",
        title: "Cryptography Fundamentals",
        docs: "/cryptography-fundamentals",
        description:
          "Hashing, encryption, decryption, digital signatures, symmetric encryption, and asymmetric encryption."
      },
      {
        slug: "security-threats-and-attacks",
        title: "Common Security Threats and Attacks",
        docs: "/security-threats-and-attacks",
        description:
          "Malware, phishing, brute force, social engineering, insider threats, and denial-of-service concepts."
      },
      {
        slug: "quick-recap",
        title: "Quick Recap",
        docs: "/quick-recap",
        description:
          "Revise every core concept from Cybersecurity Fundamentals."
      }
    ]
  },
  {
    slug: "module-02",
    title: "Module 02 - Networking Fundamentals",
    description:
      "Understand how computers communicate, how networks operate, and how network protocols affect security.",
    docs: "/docs/cybersecurity/module-02",
    icon: IconNetwork,
    locked: true,
    topics: [
      {
        slug: "networking-basics",
        title: "Networking Basics",
        docs: "/networking-basics",
        description:
          "What computer networks are, network types, network devices, and basic communication concepts.",
        locked: true
      },
      {
        slug: "osi-model",
        title: "OSI Model",
        docs: "/osi-model",
        description:
          "Understand all seven OSI layers, their responsibilities, protocols, and security relevance.",
        locked: true
      },
      {
        slug: "tcp-ip-model",
        title: "TCP/IP Model",
        docs: "/tcp-ip-model",
        description:
          "TCP/IP architecture, its layers, encapsulation, and comparison with the OSI model.",
        locked: true
      },
      {
        slug: "ip-addressing",
        title: "IP Addressing",
        docs: "/ip-addressing",
        description:
          "IPv4, IPv6, public and private IP addresses, static and dynamic addressing.",
        locked: true
      },
      {
        slug: "subnetting",
        title: "Subnetting and CIDR",
        docs: "/subnetting",
        description:
          "Subnet masks, CIDR notation, network addresses, broadcast addresses, and subnet calculations.",
        locked: true
      },
      {
        slug: "ports-and-protocols",
        title: "Ports and Protocols",
        docs: "/ports-and-protocols",
        description:
          "TCP, UDP, common port numbers, SSH, FTP, DNS, HTTP, HTTPS, SMTP, and other protocols.",
        locked: true
      },
      {
        slug: "dns",
        title: "Domain Name System (DNS)",
        docs: "/dns",
        description:
          "DNS resolution, record types, DNS hierarchy, caching, and DNS-related security threats.",
        locked: true
      },
      {
        slug: "http-and-https",
        title: "HTTP and HTTPS",
        docs: "/http-and-https",
        description:
          "HTTP methods, status codes, headers, cookies, requests, responses, and HTTPS communication.",
        locked: true
      },
      {
        slug: "tls-and-ssl",
        title: "TLS and SSL",
        docs: "/tls-and-ssl",
        description:
          "TLS handshake, certificates, public key infrastructure, encryption, and secure communication.",
        locked: true
      },
      {
        slug: "firewalls-and-proxies",
        title: "Firewalls, Proxies and VPNs",
        docs: "/firewalls-and-proxies",
        description:
          "Network filtering, forward proxies, reverse proxies, VPNs, and network security boundaries.",
        locked: true
      },
      {
        slug: "networking-practical-labs",
        title: "Networking Practical Labs",
        docs: "/networking-practical-labs",
        description:
          "Practice network inspection, packet analysis, DNS lookups, and protocol troubleshooting.",
        locked: true
      }
    ]
  },
  {
    slug: "module-03",
    title: "Module 03 - Linux Fundamentals",
    description:
      "Learn Linux command-line operations, system administration, permissions, processes, and security fundamentals.",
    docs: "/docs/cybersecurity/module-03",
    icon: IconTerminal2,
    locked: true,
    topics: [
      {
        slug: "introduction-to-linux",
        title: "Introduction to Linux",
        docs: "/introduction-to-linux",
        description:
          "Linux distributions, kernel, shell, terminal, filesystem, and the role of Linux in cybersecurity.",
        locked: true
      },
      {
        slug: "linux-file-system",
        title: "Linux File System",
        docs: "/linux-file-system",
        description:
          "Linux directory structure, important system directories, absolute paths, and relative paths.",
        locked: true
      },
      {
        slug: "essential-linux-commands",
        title: "Essential Linux Commands",
        docs: "/essential-linux-commands",
        description:
          "Navigate directories, manage files, search content, inspect system information, and work with command-line utilities.",
        locked: true
      },
      {
        slug: "linux-users-and-groups",
        title: "Linux Users and Groups",
        docs: "/linux-users-and-groups",
        description:
          "User accounts, groups, root privileges, sudo, and user management.",
        locked: true
      },
      {
        slug: "linux-permissions",
        title: "Linux Permissions",
        docs: "/linux-permissions",
        description:
          "Read, write, execute permissions, chmod, chown, special permissions, and access control.",
        locked: true
      },
      {
        slug: "linux-processes",
        title: "Linux Processes and Services",
        docs: "/linux-processes",
        description:
          "Process management, system services, signals, background jobs, and process inspection.",
        locked: true
      },
      {
        slug: "linux-networking-commands",
        title: "Linux Networking Commands",
        docs: "/linux-networking-commands",
        description:
          "Use ip, ss, ping, curl, dig, traceroute, and other tools to inspect network activity.",
        locked: true
      },
      {
        slug: "linux-logs-and-monitoring",
        title: "Linux Logs and Monitoring",
        docs: "/linux-logs-and-monitoring",
        description:
          "System logs, authentication logs, journalctl, log analysis, and basic monitoring.",
        locked: true
      },
      {
        slug: "bash-scripting-basics",
        title: "Bash Scripting Basics",
        docs: "/bash-scripting-basics",
        description:
          "Variables, conditions, loops, functions, command pipelines, and automation with Bash.",
        locked: true
      },
      {
        slug: "linux-practical-labs",
        title: "Linux Practical Labs",
        docs: "/linux-practical-labs",
        description:
          "Hands-on Linux exercises covering users, permissions, processes, logs, and networking.",
        locked: true
      }
    ]
  },
  {
    slug: "module-04",
    title: "Module 04 - Python for Cybersecurity",
    description:
      "Learn Python programming and build small automation tools for security analysis and testing.",
    docs: "/docs/cybersecurity/module-04",
    icon: IconBrandPython,
    locked: true,
    topics: [
      {
        slug: "python-fundamentals",
        title: "Python Fundamentals",
        docs: "/python-fundamentals",
        description:
          "Variables, data types, operators, conditions, loops, and basic Python programming.",
        locked: true
      },
      {
        slug: "python-data-structures",
        title: "Python Data Structures",
        docs: "/python-data-structures",
        description:
          "Lists, tuples, dictionaries, sets, strings, and practical data manipulation.",
        locked: true
      },
      {
        slug: "python-functions-and-modules",
        title: "Functions, Modules and Packages",
        docs: "/python-functions-and-modules",
        description:
          "Functions, imports, modules, packages, exception handling, and reusable code.",
        locked: true
      },
      {
        slug: "python-file-handling",
        title: "File Handling and Log Parsing",
        docs: "/python-file-handling",
        description:
          "Read and write files, process logs, search patterns, and extract useful security information.",
        locked: true
      },
      {
        slug: "python-networking",
        title: "Python Networking",
        docs: "/python-networking",
        description:
          "Sockets, HTTP requests, network communication, and basic client-server programming.",
        locked: true
      },
      {
        slug: "python-automation",
        title: "Python Automation",
        docs: "/python-automation",
        description:
          "Automate repetitive tasks, process command output, and create small security utilities.",
        locked: true
      },
      {
        slug: "python-security-projects",
        title: "Python Security Projects",
        docs: "/python-security-projects",
        description:
          "Build a log analyzer, HTTP header checker, and simple network information tool.",
        locked: true
      }
    ]
  },
  {
    slug: "module-05",
    title: "Module 05 - Ethical Hacking Methodology",
    description:
      "Understand authorized penetration testing, reconnaissance, enumeration, vulnerability assessment, and professional reporting.",
    docs: "/docs/cybersecurity/module-05",
    icon: IconSearch,
    locked: true,
    topics: [
      {
        slug: "introduction-to-ethical-hacking",
        title: "Introduction to Ethical Hacking",
        docs: "/introduction-to-ethical-hacking",
        description:
          "Ethical hacking, penetration testing, security assessments, authorization, and rules of engagement.",
        locked: true
      },
      {
        slug: "penetration-testing-methodology",
        title: "Penetration Testing Methodology",
        docs: "/penetration-testing-methodology",
        description:
          "Planning, scoping, reconnaissance, enumeration, vulnerability analysis, validation, and reporting.",
        locked: true
      },
      {
        slug: "reconnaissance",
        title: "Reconnaissance",
        docs: "/reconnaissance",
        description:
          "Passive and active reconnaissance, information gathering, and attack surface discovery within authorized scope.",
        locked: true
      },
      {
        slug: "footprinting-and-enumeration",
        title: "Footprinting and Enumeration",
        docs: "/footprinting-and-enumeration",
        description:
          "Discover hosts, services, technologies, DNS information, and exposed assets in authorized environments.",
        locked: true
      },
      {
        slug: "nmap",
        title: "Network Scanning with Nmap",
        docs: "/nmap",
        description:
          "Host discovery, port scanning, service detection, version detection, and scan interpretation.",
        locked: true
      },
      {
        slug: "vulnerability-assessment",
        title: "Vulnerability Assessment",
        docs: "/vulnerability-assessment",
        description:
          "Identify, validate, prioritize, and document security weaknesses using CVE and CVSS.",
        locked: true
      },
      {
        slug: "burp-suite-basics",
        title: "Introduction to Burp Suite",
        docs: "/burp-suite-basics",
        description:
          "Configure the proxy, intercept requests, inspect responses, and understand the Burp Suite workflow.",
        locked: true
      },
      {
        slug: "penetration-testing-reporting",
        title: "Penetration Testing Reporting",
        docs: "/penetration-testing-reporting",
        description:
          "Document findings, evidence, severity, impact, reproduction steps, and remediation recommendations.",
        locked: true
      }
    ]
  },
  {
    slug: "module-06",
    title: "Module 06 - Web Application Security",
    description:
      "Understand how web applications work, discover common vulnerabilities, and learn practical web security testing.",
    docs: "/docs/cybersecurity/module-06",
    icon: IconWorldWww,
    locked: true,
    topics: [
      {
        slug: "web-application-architecture",
        title: "Web Application Architecture",
        docs: "/web-application-architecture",
        description:
          "Frontend, backend, databases, APIs, browsers, servers, requests, responses, and application architecture.",
        locked: true
      },
      {
        slug: "owasp-top-10",
        title: "OWASP Top 10",
        docs: "/owasp-top-10",
        description:
          "Understand the major web application security risk categories and how they affect applications.",
        locked: true
      },
      {
        slug: "sql-injection",
        title: "SQL Injection",
        docs: "/sql-injection",
        description:
          "Understand SQL injection, its root causes, safe testing, parameterized queries, and prevention.",
        locked: true
      },
      {
        slug: "nosql-injection",
        title: "NoSQL Injection",
        docs: "/nosql-injection",
        description:
          "Understand injection risks in document databases and how to validate queries and user input safely.",
        locked: true
      },
      {
        slug: "cross-site-scripting",
        title: "Cross-Site Scripting (XSS)",
        docs: "/cross-site-scripting",
        description:
          "Reflected, stored, and DOM-based XSS, impact, safe validation, and prevention.",
        locked: true
      },
      {
        slug: "cross-site-request-forgery",
        title: "Cross-Site Request Forgery (CSRF)",
        docs: "/cross-site-request-forgery",
        description:
          "Understand CSRF attacks, cookies, SameSite attributes, CSRF tokens, and origin validation.",
        locked: true
      },
      {
        slug: "broken-access-control",
        title: "Broken Access Control and IDOR",
        docs: "/broken-access-control",
        description:
          "Understand insecure direct object references, authorization failures, and access control testing.",
        locked: true
      },
      {
        slug: "authentication-vulnerabilities",
        title: "Authentication Vulnerabilities",
        docs: "/authentication-vulnerabilities",
        description:
          "Password security, account recovery, authentication bypass, brute force, and session management weaknesses.",
        locked: true
      },
      {
        slug: "session-management",
        title: "Session Management Security",
        docs: "/session-management",
        description:
          "Session fixation, session hijacking, cookie security, expiration, and secure session lifecycle management.",
        locked: true
      },
      {
        slug: "server-side-request-forgery",
        title: "Server-Side Request Forgery (SSRF)",
        docs: "/server-side-request-forgery",
        description:
          "Understand SSRF, server-side request risks, validation, network boundaries, and mitigations.",
        locked: true
      },
      {
        slug: "file-upload-security",
        title: "File Upload Security",
        docs: "/file-upload-security",
        description:
          "File validation, MIME types, extension checks, storage isolation, and malicious upload risks.",
        locked: true
      },
      {
        slug: "path-traversal",
        title: "Path Traversal",
        docs: "/path-traversal",
        description:
          "Understand directory traversal, unsafe file paths, impact, and secure file access.",
        locked: true
      },
      {
        slug: "security-headers",
        title: "Web Security Headers",
        docs: "/security-headers",
        description:
          "Content Security Policy, HSTS, X-Content-Type-Options, frame protections, and secure browser policies.",
        locked: true
      },
      {
        slug: "web-security-practical-labs",
        title: "Web Security Practical Labs",
        docs: "/web-security-practical-labs",
        description:
          "Practice web vulnerability discovery and remediation using intentionally vulnerable applications and authorized labs.",
        locked: true
      }
    ]
  },
  {
    slug: "module-07",
    title: "Module 07 - API Security",
    description:
      "Learn how to identify and prevent API vulnerabilities in REST, GraphQL, and real-world backend applications.",
    docs: "/docs/cybersecurity/module-07",
    icon: IconApi,
    locked: true,
    topics: [
      {
        slug: "api-security-fundamentals",
        title: "API Security Fundamentals",
        docs: "/api-security-fundamentals",
        description:
          "API architecture, endpoints, methods, authentication, authorization, and common API security risks.",
        locked: true
      },
      {
        slug: "owasp-api-top-10",
        title: "OWASP API Security Top 10",
        docs: "/owasp-api-top-10",
        description:
          "Understand API security risks including BOLA, broken authentication, excessive data exposure, and SSRF.",
        locked: true
      },
      {
        slug: "bola-and-bfla",
        title: "BOLA and BFLA",
        docs: "/bola-and-bfla",
        description:
          "Understand Broken Object Level Authorization and Broken Function Level Authorization with practical API examples.",
        locked: true
      },
      {
        slug: "api-authentication",
        title: "API Authentication Security",
        docs: "/api-authentication",
        description:
          "API keys, JWT, OAuth 2.0, OpenID Connect, token validation, and authentication weaknesses.",
        locked: true
      },
      {
        slug: "api-authorization",
        title: "API Authorization Testing",
        docs: "/api-authorization",
        description:
          "Test role-based permissions, tenant isolation, object ownership, and function-level access controls.",
        locked: true
      },
      {
        slug: "mass-assignment",
        title: "Mass Assignment",
        docs: "/mass-assignment",
        description:
          "Understand unsafe object binding, unexpected field modification, and secure input handling.",
        locked: true
      },
      {
        slug: "rate-limiting",
        title: "Rate Limiting and Resource Consumption",
        docs: "/rate-limiting",
        description:
          "API abuse, brute-force protection, request throttling, quotas, and resource consumption controls.",
        locked: true
      },
      {
        slug: "graphql-security",
        title: "GraphQL Security",
        docs: "/graphql-security",
        description:
          "GraphQL authorization, introspection, query complexity, depth limits, and input validation.",
        locked: true
      },
      {
        slug: "websocket-security",
        title: "WebSocket Security",
        docs: "/websocket-security",
        description:
          "WebSocket authentication, authorization, origin validation, message validation, and connection security.",
        locked: true
      },
      {
        slug: "api-business-logic",
        title: "API Business Logic Vulnerabilities",
        docs: "/api-business-logic",
        description:
          "Understand workflow abuse, race conditions, replay attacks, and business logic security failures.",
        locked: true
      },
      {
        slug: "api-security-testing",
        title: "API Security Testing Labs",
        docs: "/api-security-testing",
        description:
          "Test APIs using Burp Suite, Postman, curl, and intentionally vulnerable applications.",
        locked: true
      }
    ]
  },
  {
    slug: "module-08",
    title: "Module 08 - Secure Coding and Application Security",
    description:
      "Apply security engineering principles to backend development, code reviews, authentication, and application architecture.",
    docs: "/docs/cybersecurity/module-08",
    icon: IconCode,
    locked: true,
    topics: [
      {
        slug: "secure-coding-fundamentals",
        title: "Secure Coding Fundamentals",
        docs: "/secure-coding-fundamentals",
        description:
          "Security-first development, input validation, output encoding, safe defaults, and secure error handling.",
        locked: true
      },
      {
        slug: "secure-database-queries",
        title: "Secure Database Queries",
        docs: "/secure-database-queries",
        description:
          "Parameterized queries, ORM security, database permissions, and SQL and NoSQL injection prevention.",
        locked: true
      },
      {
        slug: "password-security",
        title: "Password Storage and Security",
        docs: "/password-security",
        description:
          "Password hashing, Argon2id, bcrypt, salts, password policies, and secure password reset flows.",
        locked: true
      },
      {
        slug: "jwt-security",
        title: "JWT Security",
        docs: "/jwt-security",
        description:
          "JWT structure, signing, verification, expiration, refresh tokens, token rotation, and common implementation mistakes.",
        locked: true
      },
      {
        slug: "oauth-and-oidc-security",
        title: "OAuth 2.0 and OpenID Connect Security",
        docs: "/oauth-and-oidc-security",
        description:
          "OAuth flows, authorization code with PKCE, scopes, redirect URI validation, and identity security.",
        locked: true
      },
      {
        slug: "secure-session-implementation",
        title: "Secure Session Implementation",
        docs: "/secure-session-implementation",
        description:
          "HttpOnly, Secure, SameSite cookies, CSRF protection, session expiration, and session invalidation.",
        locked: true
      },
      {
        slug: "secure-file-handling",
        title: "Secure File Handling",
        docs: "/secure-file-handling",
        description:
          "Secure file uploads, storage, access permissions, file validation, and download authorization.",
        locked: true
      },
      {
        slug: "secrets-management",
        title: "Secrets Management",
        docs: "/secrets-management",
        description:
          "Environment variables, secret stores, credential rotation, API key security, and avoiding exposed secrets.",
        locked: true
      },
      {
        slug: "secure-code-review",
        title: "Secure Code Review",
        docs: "/secure-code-review",
        description:
          "Review backend code for injection, authorization issues, insecure configurations, and unsafe data handling.",
        locked: true
      },
      {
        slug: "threat-aware-backend-development",
        title: "Threat-Aware Backend Development",
        docs: "/threat-aware-backend-development",
        description:
          "Apply security principles to Node.js, Express, databases, authentication, and multi-tenant applications.",
        locked: true
      }
    ]
  },
  {
    slug: "module-09",
    title: "Module 09 - DevSecOps",
    description:
      "Integrate security into development workflows, CI/CD pipelines, dependency management, and software delivery.",
    docs: "/docs/cybersecurity/module-09",
    icon: IconGitBranch,
    locked: true,
    topics: [
      {
        slug: "devsecops-fundamentals",
        title: "DevSecOps Fundamentals",
        docs: "/devsecops-fundamentals",
        description:
          "Understand DevSecOps, shift-left security, security automation, and shared security responsibility.",
        locked: true
      },
      {
        slug: "sast",
        title: "Static Application Security Testing (SAST)",
        docs: "/sast",
        description:
          "Analyze source code for security vulnerabilities using static analysis tools such as Semgrep and CodeQL.",
        locked: true
      },
      {
        slug: "dast",
        title: "Dynamic Application Security Testing (DAST)",
        docs: "/dast",
        description:
          "Test running applications for vulnerabilities using tools such as OWASP ZAP.",
        locked: true
      },
      {
        slug: "dependency-security",
        title: "Dependency and Supply Chain Security",
        docs: "/dependency-security",
        description:
          "Dependency scanning, vulnerable packages, lockfiles, SBOMs, and software supply chain risks.",
        locked: true
      },
      {
        slug: "container-security",
        title: "Container Security",
        docs: "/container-security",
        description:
          "Docker image scanning, secure container configuration, least privilege, and runtime security basics.",
        locked: true
      },
      {
        slug: "ci-cd-security",
        title: "CI/CD Pipeline Security",
        docs: "/ci-cd-security",
        description:
          "Secure GitHub Actions workflows, protect secrets, manage permissions, and integrate security checks.",
        locked: true
      },
      {
        slug: "infrastructure-as-code-security",
        title: "Infrastructure as Code Security",
        docs: "/infrastructure-as-code-security",
        description:
          "Terraform security, configuration scanning, cloud misconfiguration detection, and policy enforcement.",
        locked: true
      },
      {
        slug: "devsecops-practical-project",
        title: "DevSecOps Practical Project",
        docs: "/devsecops-practical-project",
        description:
          "Build a CI/CD pipeline with source scanning, dependency scanning, secret detection, and container scanning.",
        locked: true
      }
    ]
  },
  {
    slug: "module-10",
    title: "Module 10 - Cloud Security",
    description:
      "Understand cloud infrastructure, identity management, network security, storage security, and cloud monitoring.",
    docs: "/docs/cybersecurity/module-10",
    icon: IconCloud,
    locked: true,
    topics: [
      {
        slug: "cloud-security-fundamentals",
        title: "Cloud Security Fundamentals",
        docs: "/cloud-security-fundamentals",
        description:
          "Cloud computing models, shared responsibility, cloud threats, and cloud security principles.",
        locked: true
      },
      {
        slug: "aws-fundamentals",
        title: "AWS Fundamentals",
        docs: "/aws-fundamentals",
        description:
          "Understand AWS global infrastructure, regions, availability zones, core services, and security boundaries.",
        locked: true
      },
      {
        slug: "aws-iam",
        title: "AWS IAM and Access Management",
        docs: "/aws-iam",
        description:
          "Users, groups, roles, policies, permission boundaries, and least-privilege access.",
        locked: true
      },
      {
        slug: "aws-network-security",
        title: "AWS Network Security",
        docs: "/aws-network-security",
        description:
          "VPCs, subnets, route tables, security groups, network ACLs, and network isolation.",
        locked: true
      },
      {
        slug: "aws-storage-security",
        title: "AWS Storage Security",
        docs: "/aws-storage-security",
        description:
          "S3 bucket permissions, encryption, access policies, KMS, and secure storage configuration.",
        locked: true
      },
      {
        slug: "cloud-secrets-and-encryption",
        title: "Cloud Secrets and Encryption",
        docs: "/cloud-secrets-and-encryption",
        description:
          "KMS, Secrets Manager, key management, encryption at rest, and encryption in transit.",
        locked: true
      },
      {
        slug: "cloud-logging-and-monitoring",
        title: "Cloud Logging and Monitoring",
        docs: "/cloud-logging-and-monitoring",
        description:
          "CloudTrail, CloudWatch, security logs, alerting, and cloud activity monitoring.",
        locked: true
      },
      {
        slug: "cloud-security-practical-project",
        title: "Cloud Security Practical Project",
        docs: "/cloud-security-practical-project",
        description:
          "Deploy and assess a secure cloud application with IAM, network controls, logging, and storage protections.",
        locked: true
      }
    ]
  },
  {
    slug: "module-11",
    title: "Module 11 - Advanced Penetration Testing",
    description:
      "Develop deeper vulnerability analysis skills, practice complex web security testing, and understand vulnerability chaining.",
    docs: "/docs/cybersecurity/module-11",
    icon: IconBug,
    locked: true,
    topics: [
      {
        slug: "advanced-web-testing",
        title: "Advanced Web Application Testing",
        docs: "/advanced-web-testing",
        description:
          "Explore complex application vulnerabilities, trust boundaries, and advanced testing methodologies.",
        locked: true
      },
      {
        slug: "business-logic-testing",
        title: "Business Logic Testing",
        docs: "/business-logic-testing",
        description:
          "Identify workflow manipulation, authorization mistakes, transaction abuse, and business logic flaws.",
        locked: true
      },
      {
        slug: "race-condition-vulnerabilities",
        title: "Race Condition Vulnerabilities",
        docs: "/race-condition-vulnerabilities",
        description:
          "Understand time-of-check to time-of-use issues, concurrent requests, and race condition testing.",
        locked: true
      },
      {
        slug: "vulnerability-chaining",
        title: "Vulnerability Chaining",
        docs: "/vulnerability-chaining",
        description:
          "Understand how multiple weaknesses can combine to create a larger security impact.",
        locked: true
      },
      {
        slug: "advanced-api-testing",
        title: "Advanced API Security Testing",
        docs: "/advanced-api-testing",
        description:
          "Assess complex authorization models, multi-tenant APIs, token handling, and business workflows.",
        locked: true
      },
      {
        slug: "security-research",
        title: "Security Research and CVE Analysis",
        docs: "/security-research",
        description:
          "Read vulnerability advisories, understand CVEs, analyze patches, and study publicly documented vulnerabilities.",
        locked: true
      },
      {
        slug: "advanced-pentest-labs",
        title: "Advanced Penetration Testing Labs",
        docs: "/advanced-pentest-labs",
        description:
          "Practice advanced techniques using authorized environments and intentionally vulnerable applications.",
        locked: true
      }
    ]
  },
  {
    slug: "module-12",
    title: "Module 12 - Threat Modeling and Security Architecture",
    description:
      "Learn to identify threats early, analyze application architecture, and design secure software systems.",
    docs: "/docs/cybersecurity/module-12",
    icon: IconSitemap,
    locked: true,
    topics: [
      {
        slug: "threat-modeling-fundamentals",
        title: "Threat Modeling Fundamentals",
        docs: "/threat-modeling-fundamentals",
        description:
          "Understand threat modeling, assets, trust boundaries, attack surfaces, and security requirements.",
        locked: true
      },
      {
        slug: "stride",
        title: "STRIDE Threat Modeling",
        docs: "/stride",
        description:
          "Analyze Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege.",
        locked: true
      },
      {
        slug: "data-flow-diagrams",
        title: "Data Flow Diagrams",
        docs: "/data-flow-diagrams",
        description:
          "Model processes, data stores, external entities, data flows, and trust boundaries.",
        locked: true
      },
      {
        slug: "attack-trees",
        title: "Attack Trees and Attack Surface Analysis",
        docs: "/attack-trees",
        description:
          "Model attacker objectives, attack paths, entry points, and application exposure.",
        locked: true
      },
      {
        slug: "secure-system-design",
        title: "Secure System Design",
        docs: "/secure-system-design",
        description:
          "Design secure APIs, authentication systems, databases, tenant isolation, and service boundaries.",
        locked: true
      },
      {
        slug: "security-architecture-review",
        title: "Security Architecture Review",
        docs: "/security-architecture-review",
        description:
          "Evaluate architecture decisions, identify risks, and recommend security controls.",
        locked: true
      }
    ]
  },
  {
    slug: "module-13",
    title: "Module 13 - Practical Security Projects",
    description:
      "Build real-world security projects that demonstrate application security, penetration testing, and DevSecOps skills.",
    docs: "/docs/cybersecurity/module-13",
    icon: IconFlask,
    locked: true,
    topics: [
      {
        slug: "vulnerable-api-lab",
        title: "Project 01 - Vulnerable API Lab",
        docs: "/vulnerable-api-lab",
        description:
          "Build an intentionally vulnerable Node.js and Express API, test its weaknesses, and implement secure fixes.",
        locked: true
      },
      {
        slug: "appsec-ci-pipeline",
        title: "Project 02 - AppSec CI/CD Pipeline",
        docs: "/appsec-ci-pipeline",
        description:
          "Build an automated security pipeline using GitHub Actions, Semgrep, dependency scanning, and Trivy.",
        locked: true
      },
      {
        slug: "api-security-toolkit",
        title: "Project 03 - API Security Toolkit",
        docs: "/api-security-toolkit",
        description:
          "Build a Python-based toolkit for authorized API inspection, security checks, and structured vulnerability reporting.",
        locked: true
      },
      {
        slug: "application-security-assessment",
        title: "Project 04 - Application Security Assessment",
        docs: "/application-security-assessment",
        description:
          "Perform an end-to-end security assessment of a personal application, document findings, and implement remediations.",
        locked: true
      },
      {
        slug: "security-documentation",
        title: "Security Documentation and Reports",
        docs: "/security-documentation",
        description:
          "Create professional security reports, threat models, remediation plans, and technical documentation.",
        locked: true
      },
      {
        slug: "security-portfolio",
        title: "Build Your Security Portfolio",
        docs: "/security-portfolio",
        description:
          "Organize GitHub repositories, project demonstrations, lab write-ups, and security research into a professional portfolio.",
        locked: true
      }
    ]
  },
  {
    slug: "module-14",
    title: "Module 14 - Career and Interview Preparation",
    description:
      "Prepare for cybersecurity internships and junior roles through interview practice, professional communication, and job applications.",
    docs: "/docs/cybersecurity/module-14",
    icon: IconBriefcase,
    locked: true,
    topics: [
      {
        slug: "cybersecurity-resume",
        title: "Cybersecurity Resume",
        docs: "/cybersecurity-resume",
        description:
          "Create a security-focused resume highlighting software engineering experience, security skills, labs, and projects.",
        locked: true
      },
      {
        slug: "cybersecurity-interview-fundamentals",
        title: "Cybersecurity Interview Fundamentals",
        docs: "/cybersecurity-interview-fundamentals",
        description:
          "Prepare for networking, Linux, security fundamentals, and ethical hacking interview questions.",
        locked: true
      },
      {
        slug: "appsec-interview-questions",
        title: "Application Security Interview Questions",
        docs: "/appsec-interview-questions",
        description:
          "Practice OWASP, secure coding, authentication, authorization, API security, and vulnerability analysis questions.",
        locked: true
      },
      {
        slug: "penetration-testing-interview-questions",
        title: "Penetration Testing Interview Questions",
        docs: "/penetration-testing-interview-questions",
        description:
          "Prepare for reconnaissance, scanning, vulnerability validation, reporting, and penetration testing methodology questions.",
        locked: true
      },
      {
        slug: "technical-communication",
        title: "Technical Communication and English",
        docs: "/technical-communication",
        description:
          "Improve technical explanations, interview answers, professional writing, and communication with engineering teams.",
        locked: true
      },
      {
        slug: "job-search-and-applications",
        title: "Job Search and Applications",
        docs: "/job-search-and-applications",
        description:
          "Find cybersecurity internships and junior roles, prepare applications, and build a consistent job search strategy.",
        locked: true
      },
      {
        slug: "mock-interviews",
        title: "Mock Interviews and Final Revision",
        docs: "/mock-interviews",
        description:
          "Practice technical interviews, explain security findings, revise core concepts, and prepare for real interviews.",
        locked: true
      }
    ]
  }
]);
