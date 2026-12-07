/**
 * ============================================================================
 * PROJECT & SOFTWARE RELEASE REGISTRY
 * ============================================================================
 * When you ship a new major software project:
 * 1. Add it to the top of `projects` below.
 * 2. Set `isLatestRelease: true` (and remove `isLatestRelease` from the old one).
 * 3. Populate the `release` object (version, codename, metrics, architecture, codePreview).
 *
 * The Hero release ticker, Flagship Software Launchpad, Projects Archive spotlight,
 * Release Dossier (/projects/[slug]), and Command Palette (⌘K) update automatically.
 * ============================================================================
 */

export type ProjectCategory = "Frontend" | "Backend" | "Full-Stack" | "DevOps" | "Games";

export interface ArchitectureNode {
  id: string;
  stage: string;
  label: string;
  role: string;
  tech: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectRelease {
  version: string;
  releasedAt: string;
  codename: string;
  status: "Production" | "Core Service" | "Active Infrastructure" | "Client Production";
  headline: string;
  metrics: ProjectMetric[];
  architecture: ArchitectureNode[];
  codePreview: {
    filename: string;
    language: string;
    snippet: string;
  };
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  isLatestRelease?: boolean;
  highlights: string[];
  release?: ProjectRelease;
}

export const projects: Project[] = [
  {
    slug: "vader-sender",
    title: "VADER-Sender",
    year: "2026",
    isLatestRelease: true,
    featured: true,
    description:
      "Self-hosted form ingestion & lead dispatch microservice replacing SaaS tools like Formspree on zero-cost Oracle Cloud IaC.",
    longDescription:
      "A production-grade form submission microservice built to replace third-party SaaS dependencies like Formspree and Formbricks. VADER-Sender ingests form payloads from client landing pages, enforces Redis-backed rate limiting and idempotency keys, persists structured leads in PostgreSQL via Prisma ORM, and dispatches transactional notifications through Brevo. Provisioned via Terraform on Oracle Cloud Always Free Tier with full Grafana Cloud + Alloy Prometheus telemetry.",
    category: "Backend",
    techStack: [
      "Node.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Terraform",
      "Vitest",
      "Grafana",
    ],
    githubUrl: "https://github.com/Diogo-Santoro/VADER-Sender",
    highlights: [
      "98%+ automated test coverage across unit and HTTP integration suites with Vitest and Supertest",
      "Redis-backed sliding-window rate limiting and cryptographic idempotency protection",
      "End-to-end observability pipeline streaming metrics via prom-client and Grafana Alloy",
      "Declarative Infrastructure as Code with Terraform targeting Oracle Cloud Always Free Tier",
    ],
    release: {
      version: "v2.1.0",
      releasedAt: "2026.11",
      codename: "Sovereign Dispatch",
      status: "Production",
      headline:
        "Zero-cost, self-hosted form ingestion engine with Redis idempotency, PostgreSQL lead durability, and Grafana telemetry.",
      metrics: [
        { label: "Test Coverage", value: "98.4%" },
        { label: "Idempotency Check", value: "<12ms" },
        { label: "Infra Burn", value: "$0/mo" },
        { label: "Telemetry", value: "Alloy + Prom" },
      ],
      architecture: [
        {
          id: "edge-intake",
          stage: "01",
          label: "Edge HTTP Intake",
          role: "Origin Validation & Helmet Hardening",
          tech: "Express · TypeScript · Helmet",
          detail:
            "Validates strict per-tenant CORS allowlists, strips malformed payloads via schema guards, and attaches correlation request IDs.",
        },
        {
          id: "redis-guard",
          stage: "02",
          label: "Redis Guard",
          role: "Rate Limit & Idempotency Lock",
          tech: "Redis · Atomic Lua / TTL",
          detail:
            "Blocks burst abuse and deduplicates retried client submissions using deterministic payload hashes before touching relational storage.",
        },
        {
          id: "postgres-ledger",
          stage: "03",
          label: "Lead Ledger",
          role: "ACID Persistence & Audit Trail",
          tech: "PostgreSQL · Prisma ORM",
          detail:
            "Persists every lead prior to outbound email dispatch so zero submissions are lost even if downstream SMTP providers degrade.",
        },
        {
          id: "dispatch-telemetry",
          stage: "04",
          label: "Dispatch & Telemetry",
          role: "Transactional Mail + Metrics Export",
          tech: "Brevo API · Grafana Alloy",
          detail:
            "Delivers formatted notifications via Brevo REST API while exporting latency histograms and delivery counters to Grafana Cloud.",
        },
      ],
      codePreview: {
        filename: "src/pipeline/ingestLead.ts",
        language: "typescript",
        snippet: `export async function ingestLead(req: VerifiedLeadRequest) {
  const lockKey = \`idem:\${req.tenantId}:\${req.idempotencyKey}\`;
  const acquired = await redis.set(lockKey, "1", "EX", 3600, "NX");
  if (!acquired) return { status: "DEDUPLICATED" as const };

  const lead = await prisma.leadSubmission.create({
    data: { tenantId: req.tenantId, payload: req.body, ipHash: req.ipHash },
  });

  await brevoGateway.dispatch({ leadId: lead.id, to: req.destination });
  leadCounter.inc({ tenant: req.tenantId, outcome: "dispatched" });
  return { status: "DISPATCHED" as const, id: lead.id };
}`,
      },
    },
  },
  {
    slug: "nucleus",
    title: "Nucleus",
    year: "2026",
    featured: true,
    description:
      "Stateless Spring Boot AI & RAG Gateway centralizing LLM orchestration, PDF ingestion, and semantic caching.",
    longDescription:
      "Nucleus is the core AI Gateway for the Organella microservice ecosystem. Architected as a stateless Java Spring Boot backend, it centralizes access to Google Gemini models and local Retrieval-Augmented Generation (RAG) pipelines for independent downstream services. By decoupling prompt templates, PDF document parsing, tool execution, and semantic caching behind an API-key-authenticated REST contract, downstream microservices stay completely free of vendor AI SDKs.",
    category: "Backend",
    techStack: ["Java", "Spring Boot", "Google Gemini", "RAG", "REST API"],
    githubUrl: "https://github.com/Diogo-Santoro/Nucleus",
    highlights: [
      "Centralized AI gateway fully decoupled from domain business logic",
      "Semantic vector caching cutting redundant LLM token invocations",
      "Built-in PDF parsing and chunked RAG context assembly",
      "Strict API-key authentication and versioned REST contract",
    ],
    release: {
      version: "v1.4.0",
      releasedAt: "2026.09",
      codename: "Organella Core",
      status: "Core Service",
      headline:
        "Vendor-agnostic Java Spring Boot AI gateway powering RAG retrieval, PDF ingestion, and semantic response caching.",
      metrics: [
        { label: "Architecture", value: "Stateless" },
        { label: "Cache Layer", value: "Semantic" },
        { label: "Runtime", value: "Java / Spring" },
        { label: "Downstream SDKs", value: "Zero" },
      ],
      architecture: [
        {
          id: "api-auth",
          stage: "01",
          label: "Auth Filter",
          role: "Service-to-Service API Key Guard",
          tech: "Spring Security · FilterChain",
          detail:
            "Authenticates internal Organella microservices with scoped API keys and enforces per-service quota boundaries.",
        },
        {
          id: "semantic-cache",
          stage: "02",
          label: "Semantic Cache",
          role: "Embedding Similarity Lookup",
          tech: "Vector Similarity · In-Memory/Store",
          detail:
            "Intercepts semantically equivalent prompts before external model execution, slashing latency and token consumption.",
        },
        {
          id: "rag-assembler",
          stage: "03",
          label: "RAG & PDF Engine",
          role: "Document Extraction & Prompt Assembly",
          tech: "Java PDF Parser · Chunking",
          detail:
            "Extracts structured text from PDFs, retrieves top-k context chunks, and compiles deterministic system prompts.",
        },
        {
          id: "gemini-adapter",
          stage: "04",
          label: "LLM Provider Adapter",
          role: "Model Execution & Schema Output",
          tech: "Google Gemini · Structured JSON",
          detail:
            "Executes model calls with retry resilience and normalizes responses into strict typed DTOs for downstream consumers.",
        },
      ],
      codePreview: {
        filename: "GatewayOrchestrator.java",
        language: "java",
        snippet: `@PostMapping("/v1/inference")
public ResponseEntity<InferenceResponse> execute(
    @RequestHeader("X-Organella-Key") String serviceKey,
    @Valid @RequestBody InferenceRequest request
) {
    return semanticCache.lookup(request.fingerprint())
        .map(ResponseEntity::ok)
        .orElseGet(() -> {
            var context = ragService.retrieveContext(request.query());
            var result = geminiClient.generate(request.withContext(context));
            semanticCache.store(request.fingerprint(), result);
            return ResponseEntity.ok(result);
        });
}`,
      },
    },
  },
  {
    slug: "homelab",
    title: "Project Sovereign",
    year: "2026",
    featured: true,
    description:
      "Zero-trust self-hosting infrastructure orchestrated via GitOps, Terraform, and encrypted WireGuard/Tailscale tunnels.",
    longDescription:
      "Project Sovereign is the declarative control plane for a complete self-hosted cloud infrastructure. Managed strictly through GitOps, it provisions and documents workloads spanning private cloud storage, media pipelines, local AI inference, and home automation. External traffic ingresses exclusively through a hardened VPS edge proxy over encrypted WireGuard/Tailscale mesh tunnels — keeping local LAN workloads completely dark to the public internet while ensuring server state always mirrors the main branch.",
    category: "DevOps",
    techStack: ["GitOps", "WireGuard", "Tailscale", "Terraform", "Docker", "Linux"],
    githubUrl: "https://github.com/Diogo-Santoro/homelab",
    highlights: [
      "GitOps reconciliation where live cluster state strictly mirrors main branch",
      "Split-horizon encrypted mesh using WireGuard and Tailscale tunnels",
      "Zero public LAN exposure — external traffic terminates on hardened VPS proxy",
      "Reproducible Terraform & Docker Compose declarative service definitions",
    ],
    release: {
      version: "v3.0.0",
      releasedAt: "2026.08",
      codename: "Zero-Trust Mesh",
      status: "Active Infrastructure",
      headline:
        "GitOps-reconciled private cloud mesh bridging a hardened VPS ingress proxy to isolated local compute over WireGuard.",
      metrics: [
        { label: "Open LAN Ports", value: "0" },
        { label: "Transport", value: "WireGuard" },
        { label: "Provisioning", value: "100% IaC" },
        { label: "Control Plane", value: "GitOps" },
      ],
      architecture: [
        {
          id: "gitops-source",
          stage: "01",
          label: "GitOps Manifests",
          role: "Single Source of Infrastructure Truth",
          tech: "Git · Terraform · Compose",
          detail:
            "Every firewall rule, tunnel peer, and container stack is versioned in Git; manual SSH drift is prohibited by design.",
        },
        {
          id: "vps-ingress",
          stage: "02",
          label: "VPS Edge Proxy",
          role: "TLS Termination & Public Shield",
          tech: "Cloud VPS · Reverse Proxy",
          detail:
            "Absorbs public traffic at the edge, terminates TLS certificates, and forwards verified requests into the encrypted tunnel.",
        },
        {
          id: "wireguard-mesh",
          stage: "03",
          label: "Encrypted Mesh",
          role: "Point-to-Point Kernel Tunnel",
          tech: "WireGuard · Tailscale ACLs",
          detail:
            "Authenticates inter-node traffic with cryptographic peer keys and strict subnet ACLs without opening residential NAT ports.",
        },
        {
          id: "sovereign-nodes",
          stage: "04",
          label: "Sovereign Workloads",
          role: "Storage, AI Inference & Automation",
          tech: "Linux · Docker Engine",
          detail:
            "Runs isolated service networks for private cloud storage, local LLM models, media streaming, and home telemetry.",
        },
      ],
      codePreview: {
        filename: "infra/edge-tunnel.tf",
        language: "hcl",
        snippet: `resource "oci_core_security_list" "sovereign_edge" {
  compartment_id = var.compartment_ocid
  display_name   = "sovereign-zero-trust-ingress"

  ingress_security_rules {
    protocol = "17" # UDP — WireGuard Kernel Tunnel
    source   = var.homelab_egress_cidr
    udp_options { min = 51820 max = 51820 }
  }
}`,
      },
    },
  },
  {
    slug: "santoro-servicos",
    title: "Santoro Serviços",
    year: "2026",
    featured: true,
    description:
      "High-conversion clinical landing platform built with React 19, centralized content dictionaries, and Lighthouse CI budgets.",
    longDescription:
      "A production web platform engineered for Santoro Serviços, an occupational physiotherapy practice. Built on React 19 and Tailwind CSS v4 with strict separation between presentation components and typed content dictionaries. Every pull request runs Playwright end-to-end verification and automated Lighthouse CI audits in GitHub Actions to guarantee sub-second rendering and accessibility compliance.",
    category: "Frontend",
    techStack: [
      "React 19",
      "Vite",
      "TypeScript",
      "Tailwind CSS v4",
      "Playwright",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/Diogo-Santoro/SantoroServicos",
    highlights: [
      "Enterprise component architecture backed by typed content dictionaries",
      "Automated Lighthouse CI quality gates enforcing >= 90 scores on every commit",
      "Cross-browser end-to-end user journey verification with Playwright",
      "Fluid responsive typography and WCAG-compliant semantic landmarks",
    ],
    release: {
      version: "v1.2.0",
      releasedAt: "2026.06",
      codename: "Clinical Edge",
      status: "Client Production",
      headline:
        "Enterprise-tested React 19 client platform with CI-enforced Lighthouse performance budgets and Playwright E2E coverage.",
      metrics: [
        { label: "Lighthouse Gate", value: "90+ Min" },
        { label: "UI Runtime", value: "React 19" },
        { label: "E2E Suite", value: "Playwright" },
        { label: "Pipeline", value: "GH Actions" },
      ],
      architecture: [
        {
          id: "content-dict",
          stage: "01",
          label: "Typed Dictionaries",
          role: "Zero-Hardcoding Content Layer",
          tech: "TypeScript · Const Schemas",
          detail:
            "Decouples clinical copy, service offerings, and metadata from JSX components for instant, type-safe updates.",
        },
        {
          id: "ui-system",
          stage: "02",
          label: "Component System",
          role: "Atomic Responsive Views",
          tech: "React 19 · Tailwind CSS v4",
          detail:
            "Composes accessible semantic sections with fluid clamp() scales and zero runtime CSS-in-JS overhead.",
        },
        {
          id: "e2e-gate",
          stage: "03",
          label: "Playwright Gate",
          role: "Automated Browser Verification",
          tech: "Playwright · Chromium/Firefox",
          detail:
            "Validates navigation, CTA flows, and mobile viewports automatically on every push before deployment.",
        },
        {
          id: "lhci-budget",
          stage: "04",
          label: "Lighthouse CI",
          role: "Performance & A11y Budget Enforcement",
          tech: "LHCI · GitHub Actions",
          detail:
            "Fails builds automatically if performance, accessibility, SEO, or best-practices scores regress below threshold.",
        },
      ],
      codePreview: {
        filename: ".github/workflows/quality-gate.yml",
        language: "yaml",
        snippet: `jobs:
  verify-release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - name: Run Playwright E2E Suite
        run: npx playwright test
      - name: Enforce Lighthouse CI Budgets
        run: npx lhci autorun`,
      },
    },
  },
  {
    slug: "sicd",
    title: "SICD Santoro",
    year: "2026",
    featured: true,
    description:
      "Multi-page institutional platform for a public-policy consulting firm, integrated directly with VADER-Sender.",
    longDescription:
      "Multi-page institutional website for SICD Santoro — Instituto & Consultoria, a firm specializing in public policy, strategic projects, and social impact. Features a bespoke design system, live lead capture wired into the self-hosted VADER-Sender backend microservice, structured SEO metadata, and automated Playwright + Lighthouse CI verification.",
    category: "Frontend",
    techStack: ["React", "Vite", "TypeScript", "Lighthouse CI", "Playwright"],
    githubUrl: "https://github.com/Diogo-Santoro/SICD",
    highlights: [
      "Bespoke institutional design system with consistent tokens and utilities",
      "Production contact pipeline integrated directly with VADER-Sender backend",
      "End-to-end regression suite powered by Playwright",
      "SEO-hardened multi-page routing and structured metadata",
    ],
  },
  {
    slug: "email-triage",
    title: "EmailTriage",
    year: "2026",
    featured: false,
    description:
      "Autonomous microservice integrating n8n workflows with Nucleus Gateway to classify emails and draft contextual replies.",
    longDescription:
      "EmailTriage is an autonomous Organella microservice that pairs with n8n workflow automation to classify inbound emails, score urgency/severity, and draft contextual responses. All LLM reasoning, RAG lookups, and semantic caching are delegated over HTTP to the Nucleus Gateway — keeping EmailTriage lightweight and completely independent of AI vendor SDKs.",
    category: "Backend",
    techStack: ["TypeScript", "n8n", "REST API", "Nucleus Integration"],
    githubUrl: "https://github.com/Diogo-Santoro/EmailTriage",
    highlights: [
      "Autonomous domain microservice within the Organella architecture",
      "Event-driven n8n workflow integration for inbound mail pipelines",
      "Automated severity triage and contextual reply drafting",
      "Zero vendor AI SDK coupling via Nucleus HTTP delegation",
    ],
  },
  {
    slug: "nlw-rocketseat",
    title: "NLW — RocketSeat",
    year: "2025",
    featured: false,
    description:
      "Cross-platform monorepo uniting a React Native Expo app, web client, and Node.js API server.",
    longDescription:
      "A full-stack multi-client application built during RocketSeat's Next Level Week intensive. Spans three coordinated layers — an Expo React Native mobile client, a typed Node.js REST backend, and a responsive web interface — demonstrating rapid cross-platform delivery with shared TypeScript contracts.",
    category: "Full-Stack",
    techStack: ["React Native", "Expo", "Node.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/Diogo-Santoro/NLW-RocketSeat",
    highlights: [
      "Unified web + mobile + server architecture",
      "Cross-platform mobile client built with React Native and Expo",
      "Typed Node.js backend REST API",
      "Delivered end-to-end under strict sprint constraints",
    ],
  },
  {
    slug: "job-project",
    title: "Job Platform",
    year: "2025",
    featured: false,
    description:
      "Recruitment platform pairing an SSR Next.js web application with a companion React Native mobile client.",
    longDescription:
      "A multi-platform recruitment system engineered across web and mobile surfaces. Uses Next.js with TypeScript for SEO-friendly server-rendered job listings alongside a React Native mobile companion app sharing core domain models.",
    category: "Full-Stack",
    techStack: ["Next.js", "TypeScript", "React Native"],
    githubUrl: "https://github.com/Diogo-Santoro/JobProject",
    highlights: [
      "Server-rendered Next.js web frontend optimized for search indexing",
      "Companion React Native mobile application",
      "Shared TypeScript domain interfaces across platforms",
    ],
  },
  {
    slug: "student-management-sys",
    title: "Student Management System",
    year: "2024",
    featured: false,
    description:
      "Server-rendered academic records system built with Java, Spring Boot MVC, Thymeleaf, and MySQL.",
    longDescription:
      "A complete student records management application implementing clean MVC architecture on the JVM. Combines a Spring Boot backend with relational MySQL persistence and server-side Thymeleaf views for fast, dependable CRUD workflows.",
    category: "Backend",
    techStack: ["Java", "Spring Boot", "Thymeleaf", "MySQL"],
    githubUrl: "https://github.com/Diogo-Santoro/StudentManagementSys",
    highlights: [
      "Layered MVC architecture with Java and Spring Boot",
      "Server-side HTML rendering via Thymeleaf templates",
      "Relational MySQL persistence with JPA/Hibernate",
      "Clean RESTful routing conventions",
    ],
  },
  {
    slug: "pyflask-project",
    title: "Flask E-Commerce",
    year: "2024",
    featured: false,
    description:
      "Full-stack Python Flask commerce engine backed by an 8+ table normalized SQL schema.",
    longDescription:
      "An end-to-end e-commerce platform built on Python and Flask blueprints. Models products, categories, customers, carts, orders, payments, reviews, and favorites across a normalized relational SQL schema with clean MVC separation.",
    category: "Full-Stack",
    techStack: ["Python", "Flask", "SQL", "HTML/CSS"],
    githubUrl: "https://github.com/Diogo-Santoro/PyFlaskProject",
    highlights: [
      "Normalized relational commerce schema spanning 8+ core tables",
      "Modular MVC architecture structured with Flask blueprints",
      "Complete cart, checkout, payment, and review lifecycle",
    ],
  },
  {
    slug: "java-crud",
    title: "Java CRUD API",
    year: "2024",
    featured: false,
    description:
      "Foundational RESTful user-management service built on Spring Boot, JPA/Hibernate, and MySQL.",
    longDescription:
      "A clean RESTful backend service implementing user lifecycle CRUD operations with Java, Spring Boot dependency injection, and JPA/Hibernate persistence on MySQL, verified via Postman collections.",
    category: "Backend",
    techStack: ["Java", "Spring Boot", "MySQL", "REST API"],
    githubUrl: "https://github.com/Diogo-Santoro/javaCrud",
    highlights: [
      "Resource-oriented RESTful API design with Spring Boot",
      "MySQL relational persistence via Spring Data JPA / Hibernate",
      "Contract-verified endpoints with Postman test suites",
    ],
  },
  {
    slug: "banking-application",
    title: "Banking Application",
    year: "2023",
    featured: false,
    description:
      "Object-oriented Java core banking ledger modeling deposits, withdrawals, and account invariants.",
    longDescription:
      "A pure Java banking ledger simulation focused on strict encapsulation, transaction invariants, balance consistency, and clean object-oriented domain modeling.",
    category: "Backend",
    techStack: ["Java"],
    githubUrl: "https://github.com/Diogo-Santoro/BankingApplication",
    highlights: [
      "Encapsulated object-oriented financial domain logic",
      "Deterministic deposit, withdrawal, and balance state transitions",
    ],
  },
  {
    slug: "snake-game",
    title: "Snake Game",
    year: "2023",
    featured: false,
    description:
      "Real-time 2D arcade Snake implementation written in Java Swing with deterministic tick physics.",
    longDescription:
      "A classic Snake arcade recreation written in pure Java using Swing and AWT event loops, implementing fixed-timestep movement, boundary/self collision detection, and real-time score rendering.",
    category: "Games",
    techStack: ["Java", "Swing"],
    githubUrl: "https://github.com/Diogo-Santoro/SnakeGame",
    highlights: [
      "Deterministic fixed-tick game loop and 2D Swing canvas rendering",
      "Grid collision detection and live score HUD",
      "Low-latency AWT keyboard input handling",
    ],
  },
  {
    slug: "brick-breaker-game",
    title: "Brick Breaker",
    year: "2023",
    featured: false,
    description:
      "Arcade brick-breaker engine in Java Swing featuring vector deflection physics and multi-level layouts.",
    longDescription:
      "An arcade brick-breaker game built with Java 2D graphics, modeling paddle deflection angles, velocity progression, multi-stage brick matrices, and real-time collision response.",
    category: "Games",
    techStack: ["Java", "Swing"],
    githubUrl: "https://github.com/Diogo-Santoro/BrickBreakerGame",
    highlights: [
      "Vector ball-deflection physics and paddle collision response",
      "Progressive multi-stage level matrices",
      "Custom 2D double-buffered Java Swing rendering",
    ],
  },
];

export const latestReleaseProject: Project = projects.find((p) => p.isLatestRelease) ?? projects[0];

export const flagshipReleases: Project[] = projects.filter((p) => Boolean(p.release));

export const featuredProjects: Project[] = projects.filter((p) => p.featured);

export const projectCategories: ProjectCategory[] = [
  "Frontend",
  "Backend",
  "Full-Stack",
  "DevOps",
  "Games",
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((p) => p.category === category);
}
