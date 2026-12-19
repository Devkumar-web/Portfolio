import bbdit from "./assets/education_logo/bbdit.jpg";
import gate from "./assets/education_logo/gate.jpg";
import iiitb from "./assets/education_logo/iiitb.jpg";

export const SkillsInfo = [
  {
    title: "Programming languages",
    description: "Languages used across systems, backend and application projects.",
    skills: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Systems & backend",
    description: "Building services that interact with operating systems and networks.",
    skills: ["Linux / POSIX", "TCP/IP", "Socket programming", "Process supervision", "Spring Boot", "Node.js"],
  },
  {
    title: "AI & ML infrastructure",
    description: "Working with model inference, embeddings and classification workflows.",
    skills: ["ONNX Runtime", "Sentence embeddings", "CPU inference", "Machine learning", "Model evaluation"],
  },
  {
    title: "Web & developer tools",
    description: "Frameworks and tools used to build, test and ship applications.",
    skills: ["React", "Next.js", "Tailwind CSS", "Firebase", "MongoDB", "Docker", "Bazel", "Git / GitHub"],
  },
];

export const education = [
  {
    id: 1,
    img: iiitb,
    school: "International Institute of Information Technology Bangalore",
    date: "July 2026 – July 2028",
    grade: "Ongoing",
    degree: "Master of Technology · Computer Science",
  },
  {
    id: 2,
    img: gate,
    school: "Graduate Aptitude Test in Engineering · CSE",
    date: "2026",
    grade: "Score: 670 / 1000 · AIR 1603",
    degree: "GATE CSE 2026",
  },
  {
    id: 3,
    img: bbdit,
    school: "BBDIT, Ghaziabad",
    date: "September 2022 – August 2026",
    grade: "CGPA: 7.99",
    degree: "Bachelor of Technology · Computer Science",
  },
];

export const projects = [
  {
    id: 1,
    title: "Replicated Build Cache for Bazel",
    category: "Infrastructure",
    visual: "infra",
    diagram: "build-cache",
    mark: "BRC",
    visualLabel: "REMOTE BUILD CACHE",
    visualFoot: "REPLICATION · REPAIR · EVICTION",
    featured: true,
    description:
      "A Java 21 and Spring Boot remote build-cache service that lets clean Bazel workers reuse compiled outputs. A gateway tracks actions while three storage nodes maintain verified artifact replicas.",
    caseStudy: {
      problem: "Clean Bazel workers can repeat expensive compilation work. The project provides a shared remote cache while keeping stored artifacts verifiable and recoverable when storage changes or fails.",
      architecture: [
        "Bazel workers communicate with a Spring Boot gateway that maintains the action catalog in SQLite.",
        "The gateway coordinates three separate storage nodes; each artifact is kept in two verified copies.",
        "Reads can use a healthy replica, while the gateway detects corruption and repairs missing copies.",
      ],
      decisions: [
        "Separate action metadata from artifact storage so the gateway coordinates cache lookups without holding artifact payloads itself.",
        "Use two copies across three storage nodes to retain a healthy read path during a single storage-node outage.",
        "Require both designated replicas to acknowledge a new replicated write before treating that write as complete.",
      ],
      tradeoffs: "The design has one metadata gateway, so gateway high availability is not provided. A new replicated write depends on both designated storage nodes. The documented deployment assumes trusted private networking.",
      validation: [
        "The offline demo starts four Java processes and exercises storage-volume replacement, replica corruption, gateway restart and storage pressure while checking that the shared output remains correct.",
        "The repository includes a real Bazel remote-cache build example and clean-worker reuse verification.",
        "The evaluation materials compare LRU and LFU eviction and preserve build measurements and per-action records.",
      ],
    },
    tags: ["Java 21", "Spring Boot", "SQLite", "Docker Compose", "Bazel"],
    highlights: [
      "A metadata gateway maintains the action catalog in SQLite.",
      "Three storage nodes hold two verified copies of each artifact.",
      "The gateway detects corruption, repairs missing copies and evicts results within a configured byte budget.",
      "The repository includes reproducible build, recovery and LRU/LFU evaluation workflows.",
    ],
    scopeNote:
      "The documented deployment uses one metadata gateway and trusted private networking. New replicated writes require both designated storage nodes to acknowledge.",
    github: "https://github.com/Devkumar-web/Replicated-Build-Cache-for-Bazel",
    demo: "https://github.com/Devkumar-web/Replicated-Build-Cache-for-Bazel/blob/main/docs/guide.md",
    demoLabel: "Recorded demo report",
  },
  {
    id: 2,
    title: "Deadline-Aware Embedding Server",
    category: "AI / ML",
    visual: "ml",
    diagram: "embedding-server",
    mark: "EMB",
    visualLabel: "CPU INFERENCE SERVICE",
    visualFoot: "SCHEDULING · BATCHING · ONNX",
    featured: true,
    description:
      "A Linux inference service that studies how deadline-aware batching affects on-time sentence-embedding delivery. A Python HTTP gateway handles ingress and tokenization while a C++ worker owns scheduling and ONNX inference.",
    caseStudy: {
      problem: "Batching can improve CPU inference efficiency, but a useful service must deliver each embedding before that request's deadline. The project evaluates on-time delivery under controlled arrival load, rather than looking only at aggregate throughput.",
      architecture: [
        "A Python HTTP gateway validates requests and tokenizes input text.",
        "A native C++ worker owns bounded scheduling, tensor construction, ONNX inference and embedding pooling.",
        "The service uses a pinned full-precision ONNX export of all-MiniLM-L6-v2; a separate open-loop client records each request from scheduled arrival to final response byte.",
      ],
      decisions: [
        "Keep HTTP ingress and tokenization in Python while placing scheduling and inference in the native worker.",
        "Make the scheduler's timing inputs explicit so deadline and queue-age boundaries can be tested deterministically.",
        "Use an open-loop load client and per-request records to measure whether work actually completes by its deadline.",
      ],
      tradeoffs: "The documented evaluation is CPU-focused and the service binds to loopback. Public deployment, authentication, TLS, multi-host orchestration and GPU benchmarking are outside the tested scope. Model quality and training are attributed to the upstream model authors.",
      validation: [
        "The repository provides build, test and live-demo scripts; the demo starts the real HTTP service and submits sample texts.",
        "Integration tests compare results against an independent reference on the same model, alongside deterministic scheduler, numerical, overload, recovery and worker-failure tests.",
        "Reproducible benchmark, holdout and batch-cap sensitivity workflows preserve per-request evidence for comparison.",
      ],
    },
    tags: ["C++17", "Python", "ONNX Runtime", "all-MiniLM-L6-v2", "CPU inference"],
    highlights: [
      "The native C++ worker performs bounded scheduling, tensor construction, inference and pooling.",
      "The Python HTTP gateway handles request ingress, validation and tokenization.",
      "An open-loop client measures success from scheduled arrival through the final response byte.",
      "The repository includes reproducible load experiments, holdout checks and per-request evidence.",
    ],
    scopeNote:
      "The tested setup is CPU-focused. Public deployment, authentication, TLS, multi-host orchestration and GPU benchmarking are outside the documented scope.",
    github: "https://github.com/Devkumar-web/deadline-aware-embedding-server",
    demo: "https://github.com/Devkumar-web/deadline-aware-embedding-server/blob/main/docs/DEMO.md",
    demoLabel: "Demo guide",
  },
  {
    id: 3,
    title: "SvcGuard",
    category: "Systems",
    visual: "systems",
    diagram: "svcguard",
    mark: "SVG",
    visualLabel: "LINUX SERVICE SUPERVISOR",
    visualFoot: "WATCHDOG · RECOVERY · LIFECYCLE",
    featured: true,
    description:
      "A C17 service supervisor for embedded Linux. It monitors foreground workers, diagnoses failures and recovers eligible services while keeping operator stop commands authoritative.",
    caseStudy: {
      problem: "A device can keep running while an individual worker has crashed or stopped making progress. SvcGuard is designed to detect eligible failures and restore that worker without turning an operator's deliberate stop into an automatic restart.",
      architecture: [
        "A C17 daemon reads a manifest and supervises up to 32 configured foreground services on Linux.",
        "Monitoring can be process-only, fixed-timeout or adaptive; watchdog results feed the service lifecycle and restart policy.",
        "An operator CLI communicates with the local supervisor to inspect status, issue commands and read retained lifecycle events.",
      ],
      decisions: [
        "Keep the worker lifecycle explicit, with separate monitoring policies for process exit and progress deadlines.",
        "Retry only eligible exits; operator stop intent remains authoritative for the rest of the supervisor session.",
        "Attempt graceful termination first and escalate to KILL when a worker does not exit cleanly.",
      ],
      tradeoffs: "The stated target is one Linux device with foreground workers under the existing init system. The documented assumptions include Linux 5.15+, procfs and trusted local workers; this is a device-level supervisor, not a distributed orchestration platform.",
      validation: [
        "Host verification checks 342,732 deterministic lifecycle traces, watchdog boundaries, Linux process behavior, operator commands and recovery paths.",
        "The live recovery demo reads a sensor value, terminates its worker and checks that a replacement process delivers the same reading.",
        "The repository also documents an AArch64 Buildroot image and QEMU recovery workflow, plus hardening workloads.",
      ],
    },
    tags: ["C17", "Linux", "POSIX", "Buildroot", "AArch64", "QEMU"],
    highlights: [
      "The daemon validates manifests and supervises up to 32 configured foreground services.",
      "Supports process-only, fixed-timeout and adaptive monitoring policies.",
      "Retries eligible exits, performs graceful termination and escalates to SIGKILL when necessary.",
      "Host verification includes 342,732 deterministic lifecycle traces and failure/recovery tests.",
      "The repository documents an AArch64 Buildroot image and QEMU recovery workflow.",
    ],
    scopeNote:
      "The documented target is a single Linux device running trusted foreground workers under the system's existing init.",
    github: "https://github.com/Devkumar-web/svcguard",
    demo: "https://github.com/Devkumar-web/svcguard#try-a-live-recovery",
    demoLabel: "Live recovery instructions",
  },
  {
    id: 4,
    title: "LedgerForge",
    subtitle: "Fault-Tolerant Banking Engine",
    category: "Systems",
    visual: "systems",
    diagram: "ledgerforge",
    mark: "LGR",
    visualLabel: "DURABLE TRANSACTION ENGINE",
    visualFoot: "JOURNAL · IDEMPOTENCY · RECOVERY",
    featured: true,
    description:
      "A Linux-based C banking engine for deposit, withdrawal and transfer operations, with durable transaction processing, request de-duplication and crash recovery.",
    caseStudy: {
      problem: "A banking server can commit a transaction and crash before the client receives the response. A retry must not apply the same deposit, withdrawal or transfer again, and damaged persistent data must not be silently accepted.",
      architecture: [
        "Clients send framed requests over loopback TCP or a UNIX socket to a Linux server that accepts connections and forks bounded connection workers.",
        "A request coordinator records request IDs and outcomes before replying; the account service validates operations and applies ordered account locks.",
        "A write-ahead journal records transaction intent and commit state, while checksummed account records and history support durable state and startup recovery.",
      ],
      decisions: [
        "Persist request identity and the result before sending the response, so a client can retry an uncertain request using the same ID and payload.",
        "Use a write-ahead intent and commit record with startup roll-forward recovery for prepared transactions.",
        "Acquire account records in a global order for transfers and fail closed when stored data is corrupt or ambiguous.",
      ],
      tradeoffs: "This is an educational, single-host Linux design, not an audited banking product and not intended to hold real money. The request store is bounded at 4,096 slots and is not compacted; different requests are serialized for conservative correctness; the journal grows without bound. The documented transport has no TLS and must not be exposed to untrusted networks.",
      validation: [
        "The README records 29 passing test suites, zero failures and zero skipped tests in debug, release and sanitizer modes as of 18 December 2026.",
        "The tests cover transfer conservation and concurrent cross-transfers, prepared-transaction recovery and repeat recovery, protocol framing, idempotent retries and fixture integrity.",
        "The README notes that leak detection was disabled, so the sanitizer result is not a claim of leak freedom.",
      ],
    },
    tags: ["C11", "Linux / POSIX", "TCP / UNIX sockets", "Write-ahead journal", "Crash recovery"],
    highlights: [
      "Uses a write-ahead journal and startup recovery for prepared transactions.",
      "Persistent request IDs allow clients to retry uncertain requests without applying the same financial effect twice.",
      "Transfers conserve balances and acquire account locks in a global order.",
      "Corrupt or ambiguous storage is detected and causes fail-closed startup rather than guessed recovery.",
    ],
    scopeNote:
      "The repository documents a single-host Linux design. It explicitly states that transport has no TLS and should not be exposed to untrusted networks. LedgerForge and the Fault-Tolerant Banking Engine are represented as one project.",
    github: "https://github.com/Devkumar-web/fault-tolerant-banking-engine",
    demo: null,
  },
  {
    id: 5,
    title: "PrepWise",
    category: "AI / ML",
    visual: "product",
    mark: "PW",
    visualLabel: "AI INTERVIEW PRACTICE",
    visualFoot: "VOICE · GENERATION · FEEDBACK",
    featured: false,
    description:
      "An AI-powered interview practice application that combines generated interview questions, voice-based interaction and feedback in a full-stack web experience.",
    tags: ["Next.js", "TypeScript", "Gemini AI", "Vapi", "Firebase", "Tailwind CSS"],
    highlights: [
      "Gemini generates interview questions from the selected role, company or technical focus.",
      "Vapi powers voice-based interview interaction.",
      "Firebase Authentication and Firestore manage user access and interview data.",
      "The repository documents a deployed application and a guided interview workflow.",
    ],
    github: "https://github.com/Devkumar-web/Prep-Wise",
    demo: "https://prep-wise-lovat.vercel.app/",
    demoLabel: "Live application",
  },
  {
    id: 6,
    title: "PieChat",
    category: "Full stack",
    visual: "product",
    mark: "PC",
    visualLabel: "REAL-TIME COMMUNITY CHAT",
    visualFoot: "AUTHENTICATION · MESSAGING",
    featured: false,
    description:
      "A real-time community chat application built with Next.js. Clerk handles authentication and GetStream powers live messaging and channel management.",
    tags: ["Next.js", "Tailwind CSS", "Clerk", "GetStream"],
    highlights: [
      "Clerk provides the authentication flow.",
      "GetStream powers real-time messaging and channel management.",
      "The repository includes application screenshots and setup instructions.",
    ],
    github: "https://github.com/Devkumar-web/pie-chat",
    demo: null,
  },
  {
    id: 7,
    title: "Custom Chess Game",
    category: "Full stack",
    visual: "product",
    mark: "CH",
    visualLabel: "MULTIPLAYER CHESS",
    visualFoot: "SOCKETS · GAME STATE · WEB",
    featured: false,
    description:
      "A browser-based chess application with multiplayer support and real-time updates, built with a Node.js backend and a lightweight web interface.",
    tags: ["JavaScript", "Node.js", "Socket.IO", "EJS", "Chess.js"],
    highlights: [
      "Provides a browser-based chess experience.",
      "Uses real-time socket communication for multiplayer updates.",
      "Uses Node.js and EJS for the server-rendered application.",
    ],
    github: "https://github.com/Devkumar-web/Custom-Chess-Game",
    demo: null,
  },
];
