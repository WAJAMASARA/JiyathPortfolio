import { withBasePath } from "./site-config";

/**
 * Strictly public-safe portfolio content.
 * - Zero company/employer secrets, internal service acronyms, or proprietary endpoints.
 * - Zero private phone numbers or third-party reference contact details.
 * Update labels here if you wish to disclose any public-facing organization names.
 */

export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  accent: "cyan" | "indigo" | "emerald" | "violet";
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  tags: string[];
  image: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

export interface TimelineEntry {
  id: string;
  type: "Experience" | "Research" | "Education" | "Achievement" | "Volunteering";
  role: string;
  organization: string;
  period: string;
  location?: string;
  bullets: string[];
  tags: string[];
}

export const HERO_ROLES = [
  "Software Engineer",
  "Full-Stack Architect",
  "Agentic AI Builder",
  "Cloud-Native Engineer",
  "Creative 3D Coder",
] as const;

export const ABOUT_HIGHLIGHTS = [
  {
    value: "First Class",
    label: "B.Sc. (Hons) IT · GPA 3.74",
    detail: "University of Moratuwa · 3× Dean's List",
  },
  {
    value: "Enterprise",
    label: "Cloud & Auth Systems",
    detail: "SSO, BFF middleware & API governance",
  },
  {
    value: "Agentic AI",
    label: "MCP Tool Orchestration",
    detail: "Context-aware enterprise workflows",
  },
  {
    value: "ML + CI/CD",
    label: "Predictive Pipeline Research",
    detail: "Trained on 171,688 CI/CD job records",
  },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    summary: "Strong type-safe systems & algorithmic fundamentals",
    accent: "cyan",
    items: ["TypeScript", "JavaScript", "Java", "Python", "C", "SQL"],
  },
  {
    id: "frontend",
    label: "Frontend & Spatial UI",
    summary: "Accessible design systems and interactive web experiences",
    accent: "indigo",
    items: [
      "Next.js",
      "React.js",
      "React Native",
      "Tailwind CSS",
      "Storybook",
      "Three.js / R3F",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    label: "Backend, AI & Data",
    summary: "Scalable microservices, streaming APIs, and intelligent tooling",
    accent: "emerald",
    items: [
      "Spring Boot",
      "NestJS",
      "RESTful APIs",
      "BFF Pattern",
      "Model Context Protocol (MCP)",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    id: "cloud",
    label: "Cloud, DevOps & Security",
    summary: "Zero-downtime delivery, identity governance, and hardening",
    accent: "violet",
    items: [
      "AWS (IAM, S3, Cognito, Glue)",
      "GCP",
      "Docker",
      "ArgoCD",
      "HashiCorp Vault",
      "Jenkins / CI-CD",
      "OAuth2 / OIDC / SSO",
      "API Management",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "agentic-mcp-platform",
    title: "Enterprise Agentic AI & MCP Platform",
    subtitle: "Context-Aware Workflow Orchestration",
    category: "AI & Backend",
    year: "2026",
    featured: true,
    tags: ["Model Context Protocol", "TypeScript", "Agentic AI", "APIs"],
    image: withBasePath("/images/projects/intern.webp"),
    summary:
      "Designing and developing an enterprise agentic assistant powered by the Model Context Protocol (MCP) to orchestrate structured tool execution and context-aware automated workflows.",
    highlights: [
      "Built modular tool schemas with strict input validation and least-privilege execution boundaries.",
      "Enabled multi-step context retention across enterprise data sources without exposing internal credentials.",
      "Focused on deterministic error recovery, auditability, and low-latency streaming responses.",
    ],
  },
  {
    id: "predictive-cicd-research",
    title: "Predictive Silent Failure CI/CD Framework",
    subtitle: "Undergraduate Research Project",
    category: "ML & DevOps",
    year: "2026",
    featured: true,
    tags: ["Python", "Random Forest", "Jenkins", "Static Analysis"],
    image: withBasePath("/images/projects/portfolio.webp"),
    summary:
      "A proactive hybrid framework combining rule-based static linting with a Random Forest classifier trained on 171,688 CI/CD job records to flag silent pipeline failures before execution.",
    highlights: [
      "Balanced an 80/20 ML-to-rule composite risk score to reduce false-positive build approvals.",
      "Designed pre-execution risk gating hooks tailored for automated continuous integration pipelines.",
      "Achieved strong classification accuracy and ROC-AUC on real-world historical build telemetry.",
    ],
  },
  {
    id: "product-ordering-platform",
    title: "Cloud-Native Product Ordering Platform",
    subtitle: "Individual Microservices Build",
    category: "Full-Stack",
    year: "2025",
    tags: ["React", "Redux", "Spring Boot", "PostgreSQL", "AWS", "Docker"],
    image: withBasePath("/images/projects/summit.webp"),
    summary:
      "Microservices-based e-commerce ordering platform developed during an intensive 6-month cloud engineering program, supporting product discovery, cart state, and resilient checkout flows.",
    highlights: [
      "Architected decoupled Spring Boot services backed by PostgreSQL with clean REST contracts.",
      "Containerized workloads with Docker for consistent deployments on AWS cloud infrastructure.",
      "Delivered a responsive React + Redux frontend optimized for fast product search and cart updates.",
    ],
  },
  {
    id: "online-service-marketplace",
    title: "Online Service Marketplace",
    subtitle: "Cross-Platform B2C Solution (Team)",
    category: "Full-Stack & Mobile",
    year: "2024",
    tags: ["React Native", "React", "TypeScript", "NestJS", "MongoDB", "AWS"],
    image: withBasePath("/images/projects/online.webp"),
    summary:
      "End-to-end B2C service marketplace featuring dedicated mobile apps for consumers and providers plus an administrative web portal for real-time discovery, bookings, and transactions.",
    highlights: [
      "Engineered scalable NestJS APIs and MongoDB schemas for real-time scheduling and matching.",
      "Integrated Firebase notifications and secure authentication flows across mobile and web clients.",
      "Built role-based admin dashboards for provider verification, monitoring, and analytics.",
    ],
  },
  {
    id: "automated-liquid-dispenser",
    title: "Automated Liquid Dispenser System",
    subtitle: "EXMO Exhibition 2023 Showcase",
    category: "Hardware & Embedded",
    year: "2023",
    tags: ["C/C++", "Arduino Mega", "Flow Sensors", "Ultrasonic & IR"],
    image: withBasePath("/images/projects/hardware.webp"),
    summary:
      "Selected for the University of Moratuwa's premier EXMO technology exhibition — an embedded sensor-driven dispensing system minimizing waste with automated volume calibration and billing.",
    highlights: [
      "Led team hardware integration across YF-S201 flow, IR, and ultrasonic sensor modules.",
      "Programmed precision closed-loop dispensing logic in C/C++ on an Arduino Mega 2560.",
      "Delivered an intuitive user input panel for exact quantity selection and live cost computation.",
    ],
  },
  {
    id: "3d-modeling-workshops",
    title: "Interactive 3D Design Workshops",
    subtitle: "Blender & Animation Mentorship",
    category: "3D & Community",
    year: "2024",
    tags: ["Blender", "3D Modeling", "Animation", "Mentorship"],
    image: withBasePath("/images/projects/workshop.webp"),
    summary:
      "Facilitated hands-on 3D modeling and animation sessions for school and university students, guiding participants from foundational mesh topology to competition-ready scene renders.",
    highlights: [
      "Covered lighting, shading, animation principles, and real-time asset optimization.",
      "Mentored student participants preparing for university-level 3D design competitions.",
      "Combined creative visual storytelling with structured engineering workflows.",
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: "exp-swe-contract",
    type: "Experience",
    role: "Software Engineer (Contract)",
    organization: "Sysco Lab",
    period: "Nov 2026 – Present",
    location: "Colombo, Sri Lanka",
    bullets: [
      "Developing an enterprise agentic AI assistant utilizing the Model Context Protocol (MCP) to orchestrate secure tool execution and context-aware workflows.",
      "Collaborating across engineering teams to harden tool boundaries, streaming reliability, and automated evaluation workflows.",
    ],
    tags: ["Agentic AI", "MCP", "TypeScript", "Cloud"],
  },
  {
    id: "exp-swe-intern",
    type: "Experience",
    role: "Software Engineer Intern",
    organization: "Sysco Lab",
    period: "Feb 2025 – Aug 2025",
    location: "Colombo, Sri Lanka",
    bullets: [
      "Led end-to-end Single Sign-On (SSO) integration across modern identity providers and designed secure BFF middleware architecture supporting seamless passwordless authentication.",
      "Optimized large-scale document downloads via on-the-fly streaming ZIP generation from cloud object storage and modernized core APIs through managed API gateway governance.",
      "Contributed to zero-downtime cloud data migrations, GitOps deployment automation (ArgoCD), and secrets management (HashiCorp Vault).",
      "Built a reusable Storybook UI component library and remediated enterprise security findings including IAM credential rotations and secure coding reviews.",
    ],
    tags: ["Next.js", "Spring Boot", "SSO", "AWS", "ArgoCD", "Vault", "Storybook"],
  },
  {
    id: "res-cicd",
    type: "Research",
    role: "Predictive Silent Failure Analysis",
    organization: "University of Moratuwa · Final Year Research",
    period: "2025 – 2026",
    bullets: [
      "Engineered a hybrid static linter and Random Forest ML framework trained on 171,688 CI/CD job records to predict silent build failures before execution.",
      "Designed an optimized 80/20 ML-to-rule composite risk score to prevent false-positive approvals while preserving developer velocity.",
    ],
    tags: ["Python", "Random Forest", "Jenkins", "CI/CD"],
  },
  {
    id: "edu-uom",
    type: "Education",
    role: "B.Sc. (Hons) in Information Technology",
    organization: "University of Moratuwa · Faculty of IT",
    period: "2022 – 2026",
    location: "First Class Honours · GPA 3.74",
    bullets: [
      "3× Dean's List recipient: L2S1 (3.95), L4S1 (3.94), and L4S2 (3.90).",
      "Earlier foundation: Diploma in IT (ESoft Metro Campus, 2018–2019) & G.C.E. A/L Physical Science (Z-Score: 1.7720).",
    ],
    tags: ["First Class Honours", "Dean's List"],
  },
  {
    id: "ach-highlights",
    type: "Achievement",
    role: "Hackathons, Exhibitions & Leadership",
    organization: "National & University Initiatives",
    period: "2023 – 2025",
    bullets: [
      "Completed an intensive 6-month cloud-native microservices industry training program.",
      "Secured 8th place out of 30 teams at OPENHACK 2.0 (12-hour in-person hackathon organized by IIT).",
      "Exhibited the automated Liquid Dispenser hardware system at EXMO 2023, University of Moratuwa.",
      "Mentored O/L students and led Blender 3D animation workshops through the Leo Club of University of Moratuwa.",
    ],
    tags: ["OPENHACK 2.0", "EXMO 2023", "Leo Club", "3D Workshops"],
  },
];
