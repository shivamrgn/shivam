// ============================================================
// data/portfolio.ts — Single source of truth for all content.
// Edit this file to update the portfolio; nothing else changes.
// ============================================================

export const identity = {
  name: "Shivam K.",
  title: "Backend & Systems Software Engineer Intern",
  coreLanguages: ["C++", "Python", "JavaScript"],
  subhead:
    "Backend and systems engineer. I build storage engines, secure APIs, and AI agent pipelines.",
  statusPill: "Open to backend and systems internships",
  location: "Vadodara, India",
  email: "shivamk61381@gmail.com",
  resumeUrl: "x.pdf",
  // TODO: replace empty strings with real URLs; links with empty href are hidden
  github: "",
  linkedin: "",
  leetcode: "",
} as const;

export const about =
  "I'm a computer science student at Parul University (B.Tech, 2023–2027) focused on backend and systems work: storage engines, operating systems, databases, and networking. I also build full-stack products with FastAPI, Node.js, PostgreSQL, and LLM pipelines. Testing is part of how I build: fault-injection harnesses for my storage engine, and automated unit and integration suites for CropsWise.";

export const education = {
  institution: "Parul University",
  degree: "B.Tech in Computer Science & Engineering",
  cgpa: "7.3/10",
  period: "2023–2027 (expected)",
} as const;

export interface Project {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  keyFacts: string[];
  details: string;
  github: string; // TODO: replace with real URL
  demo: string; // TODO: replace with real URL
  screenshotAlt?: string;
}

export const projects: Project[] = [
  {
    slug: "storage-engine",
    name: "Persistent Key-Value Storage Engine",
    summary:
      "A durable key-value database in C++ that survives crashes without losing data.",
    stack: ["C++", "LSM-tree", "WAL", "POSIX I/O"],
    keyFacts: [
      "85,000 writes/sec",
      "120,000 reads/sec",
      "Sub-35 ms recovery after SIGKILL",
      "Zero data loss across 500+ crash cycles",
    ],
    details: `Built a production-style LSM-tree storage engine from scratch in C++. The write path appends to an append-only write-ahead log before touching memory, so every committed write survives a sudden process kill.

**Architecture:** In-memory skip-list MemTable absorbs writes. When the MemTable reaches its size budget it is frozen into an immutable SSTable on disk. Background leveled compaction merges and garbage-collects SSTables to bound read amplification.

**Crash safety:** Automated fault-injection test harnesses simulate OS kernel crashes and partial disk write failures across 5 distinct failure scenarios. Result: zero data loss across 500+ crash-recovery cycles.

**Benchmarks:** Tested against RocksDB and LevelDB under identical sequential and random workloads on the same machine. My engine reached 85,000 writes/sec and 120,000 reads/sec. Recovery from a forced SIGKILL completes in under 35 ms.`,
    github: "", // TODO
    demo: "", // TODO
    screenshotAlt: "Write path diagram: Write → WAL → MemTable → SSTable → Compaction",
  },
  {
    slug: "cropswise",
    name: "CropsWise — Agricultural Intelligence Platform",
    summary:
      "A crop recommendation and yield-prediction platform with an AI plant-disease diagnosis feature.",
    stack: ["Python", "FastAPI", "Node.js", "TypeScript", "PostgreSQL", "Supabase", "Docker", "React"],
    keyFacts: [
      "62 unit and integration tests on the recommendation engine",
      "227,573 validated agricultural records",
      "119 frontend unit tests",
      "10 backend test suites, all passing",
    ],
    details: `CropsWise helps farmers choose the right crops and predict yields using environmental and historical data.

**Recommendation engine:** Rule-driven system evaluating 20 environmental parameters against 5 strict viability gates (soil, season, thermal, moisture, pH). Guarded by 62 automated unit and integration tests.

**Data pipeline:** ML yield-prediction pipeline over 227,573 validated agricultural records, with strict chronological train/validation/test splits (1997–2011 / 2012–2013 / 2014–2015) to prevent temporal data leakage.

**Backend and security:** Decoupled RESTful microservices with Firebase/JWT authentication, role-based authorization, and rate limiting. An asynchronous Gemini Vision plant-disease diagnosis pipeline with retry and timeout backoff handles unreliable upstream models gracefully.

**Test coverage:** 119 frontend unit tests and 10 backend test suites across its two client interfaces, all passing.`,
    github: "", // TODO
    demo: "", // TODO
    screenshotAlt: "CropsWise five viability gates: Soil, Season, Thermal, Moisture, pH",
  },
  {
    slug: "agentos",
    name: "AgentOS — AI Agent Workflow & Observability Platform",
    summary:
      "A visual builder for AI agent workflows, with model routing and per-step cost and latency tracking.",
    stack: ["TypeScript", "Node.js", "Python", "LiteLLM", "React Flow", "PostgreSQL"],
    keyFacts: [
      "Visual node editor compiles to async Python pipelines",
      "LiteLLM routes across multiple LLM providers with automatic fallback",
      "Per-step token, latency, and cost tracking",
      "Recursion limits and timeouts stop runaway executions",
    ],
    details: `AgentOS is a platform for building, running, and observing multi-step AI agent workflows without writing orchestration boilerplate.

**Workflow orchestration:** A node-based visual editor (React Flow) that compiles drag-and-drop workflow graphs into executable, asynchronous Python agent pipelines. Each node is a typed step with its own prompt, model selection, and I/O schema.

**Model routing:** A LiteLLM abstraction layer routes requests across multiple LLM providers with automatic fallback, request retries, and unified error handling. Switching providers requires changing one config field.

**Observability and guardrails:** End-to-end tracking of per-step token use, latency, and cost, stored in PostgreSQL and visualised in the dashboard. Strict recursion limits and timeout safeguards stop runaway executions before they drain budgets.`,
    github: "", // TODO
    demo: "", // TODO
    screenshotAlt: "AgentOS node graph showing agent workflow with model routing",
  },
];

export interface SkillGroup {
  label: string;
  skills: string[];
  size: "large" | "medium" | "small";
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Core systems and CS",
    skills: [
      "Data structures and algorithms",
      "OS — processes, virtual memory, POSIX I/O",
      "DBMS internals",
      "Computer networks",
      "Concurrency",
    ],
    size: "large",
  },
  {
    label: "Languages",
    skills: ["C++", "Python", "TypeScript", "JavaScript", "SQL"],
    size: "medium",
  },
  {
    label: "Backend and storage",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "LSM-tree",
      "WAL",
      "Supabase",
      "Firebase",
    ],
    size: "medium",
  },
  {
    label: "Developer tools and infrastructure",
    skills: [
      "Linux/Unix",
      "Git",
      "Docker",
      "Valgrind / ASan",
      "AWS fundamentals",
      "LiteLLM",
      "Gemini Vision API",
    ],
    size: "small",
  },
  {
    label: "Frontend (familiar)",
    skills: ["React.js", "Next.js", "Tailwind CSS"],
    size: "small",
  },
];

export interface Credential {
  issuer: string;
  title: string;
  level: string;
  year: number;
  summary: string;
}

export const credentials: Credential[] = [
  {
    issuer: "NPTEL",
    title: "Computer Networks",
    level: "Elite",
    year: 2025,
    summary:
      "TCP/IP stack, socket programming, routing protocols, transport-layer flow control.",
  },
  {
    issuer: "NPTEL",
    title: "Introduction to Internet of Things",
    level: "Elite",
    year: 2026,
    summary:
      "Sensor networks, IoT communication protocols, Arduino/Raspberry Pi prototyping, cloud and fog computing.",
  },
  {
    issuer: "IBM SkillsBuild",
    title: "Artificial Intelligence Fundamentals",
    level: "Completion",
    year: 2025,
    summary: "Foundations of AI, machine learning concepts, and practical applications.",
  },
];

export const problemSolving = {
  total: "650+",
  leetcode: { count: "500+", contestRating: 1571 },
  geeksforgeeks: { count: "150+" },
  focusAreas: [
    "Graphs",
    "Dynamic programming",
    "Heap internals",
    "Memory-conscious algorithms",
  ],
} as const;

export const siteMetadata = {
  title: "Shivam K. | Backend and systems software engineer",
  description:
    "I'm a computer science student at Parul University focused on backend and systems work: storage engines, operating systems, databases, and networking. I also build full-stack products with FastAPI, Node.js, PostgreSQL, and LLM pipelines.",
  url: "https://shivamk.dev", // TODO: update with real domain
  themeColorDark: "#000000",
  themeColorLight: "#F5F5F7",
} as const;
