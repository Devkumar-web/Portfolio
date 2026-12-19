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
    grade: "CGPA: 8.0",
    degree: "Bachelor of Technology · Computer Science",
  },
];

export const projects = [
  {
    id: 1,
    title: "Replicated Build Cache for Bazel",
    category: "Infrastructure",
    visual: "infra",
    mark: "BRC",
    visualLabel: "REMOTE BUILD CACHE",
    visualFoot: "REPLICATION · REPAIR · EVICTION",
    featured: true,
    description:
      "A Java 21 and Spring Boot remote build-cache service that lets clean Bazel workers reuse compiled outputs. A gateway tracks actions while three storage nodes maintain verified artifact replicas.",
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
    demo: "https://github.com/Devkumar-web/Replicated-Build-Cache-for-Bazel/blob/main/evidence/demo/report.html",
    demoLabel: "Recorded demo report",
  },
  {
    id: 2,
    title: "Deadline-Aware Embedding Server",
    category: "AI / ML",
    visual: "ml",
    mark: "EMB",
    visualLabel: "CPU INFERENCE SERVICE",
    visualFoot: "SCHEDULING · BATCHING · ONNX",
    featured: true,
    description:
      "A Linux inference service that studies how deadline-aware batching affects on-time sentence-embedding delivery. A Python HTTP gateway handles ingress and tokenization while a C++ worker owns scheduling and ONNX inference.",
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
    mark: "SVG",
    visualLabel: "LINUX SERVICE SUPERVISOR",
    visualFoot: "WATCHDOG · RECOVERY · LIFECYCLE",
    featured: true,
    description:
      "A C17 service supervisor for embedded Linux. It monitors foreground workers, diagnoses failures and recovers eligible services while keeping operator stop commands authoritative.",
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
    mark: "LGR",
    visualLabel: "DURABLE TRANSACTION ENGINE",
    visualFoot: "JOURNAL · IDEMPOTENCY · RECOVERY",
    featured: true,
    description:
      "A Linux-based C banking engine for deposit, withdrawal and transfer operations, with durable transaction processing, request de-duplication and crash recovery.",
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
    title: "Vehicle Type Classification",
    category: "AI / ML",
    visual: "ml",
    mark: "ML",
    visualLabel: "IMAGE CLASSIFICATION",
    visualFoot: "DATA · FEATURES · PREDICTION",
    featured: false,
    description:
      "A machine-learning project focused on classifying vehicle images into vehicle categories. The public implementation link and evaluation details still need to be attached.",
    tags: ["Python", "Machine learning", "Image classification"],
    highlights: [
      "The project explores a vehicle-type image-classification workflow.",
      "Dataset details, model architecture and evaluation metrics should be added from the final notebook or repository.",
    ],
    scopeNote:
      "No accuracy, dataset size or model-performance figures are shown because a public project source was not available to verify them.",
    github: null,
    demo: null,
    linkNote: "Repository link to be added",
  },
  {
    id: 6,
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
    id: 7,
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
    id: 8,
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
