/**
 * PORTFOLIO_DATA — Single Source of Truth (Synced with GitHub: AnkitLuphraX)
 * -----------------------------------------------------------------------------
 * Populated from your GitHub profile, repositories, and roadmap.
 * Update LinkedIn handle or add a Web3Forms key whenever ready.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Ankit",
    handle: "AnkitLuphraX",
    systemTag: "ANKIT.SYS // v2.1",
    role: "Full-Stack Architect & ML Engineer",
    headline:
      "Orchestrating secure SaaS ecosystems, predictive ML pipelines & enterprise automation.",
    bio: "Full-Stack Software Architect, ML Engineer, and Discord Bot Architect based in Haryana, India. Building multi-agent orchestration engines, cryptographic verification platforms, interactive browser terminals, and end-to-end statistical ML pipelines.",
    location: "Haryana, India (IST / UTC+5:30)",
    resumeUrl: "", // Optional: e.g. "./assets/Ankit_Resume.pdf" (leaves blank to use Print / Save PDF mode)
    availability: {
      label: "OPEN TO SAAS & ML COLLABS",
      active: true,
    },
    specs: [
      { key: "HANDLE", value: "AnkitLuphraX" },
      { key: "DOMAIN", value: "ankitbaghel.tech" },
      { key: "FOCUS", value: "Full-Stack • ML • Bots" },
      { key: "LOCATION", value: "Haryana, India" },
    ],
  },

  contact: {
    email: "contact@ankitbaghel.tech",
    github: {
      username: "AnkitLuphraX",
      url: "https://github.com/AnkitLuphraX",
      label: "github.com/AnkitLuphraX",
    },
    linkedin: {
      username: "ankit-baghel-7a22111b5",
      url: "https://www.linkedin.com/in/ankit-baghel-7a22111b5",
      label: "linkedin.com/in/ankit-baghel-7a22111b5",
      isPlaceholder: false,
    },
    // Direct web form submission via Cloudflare Worker + Resend (Notification + Auto-Reply):
    form: {
      workerEndpoint: "https://api.ankitbaghel.tech",
      web3formsAccessKey: "",
      formspreeEndpoint: "",
    },
  },

  githubSync: {
    enabled: true,
    username: "AnkitLuphraX",
    maxRepos: 4,
  },

  stack: [
    {
      id: "STK-01",
      category: "Languages",
      items: ["JavaScript", "TypeScript", "Python", "HTML5 / CSS3", "PowerShell"],
    },
    {
      id: "STK-02",
      category: "Web & Bots",
      items: ["Node.js & Express", "React & Next.js", "Discord.js v14", "Vite & Tailwind"],
    },
    {
      id: "STK-03",
      category: "ML & Data Science",
      items: ["Pandas & NumPy", "Scikit-learn", "Matplotlib & Seaborn", "SciPy / TensorFlow"],
    },
    {
      id: "STK-04",
      category: "Databases & Infra",
      items: ["PostgreSQL & MySQL", "MongoDB & Redis", "Turso / Supabase / Firebase", "Docker & AWS"],
    },
  ],

  projects: [
    {
      id: "PRJ-01",
      title: "Agentic Discord Engine",
      category: "AI & Bots",
      year: "2026",
      status: "SHIPPED",
      isPlaceholder: false,
      repo: "AnkitLuphraX/agentic-discord-engine",
      shortDesc:
        "Multi-agent orchestration engine integrated with a real-time Next.js cyber telemetry dashboard, enabling specialized AI agents to collaborate sequentially in Discord threads.",
      fullDesc:
        "Coordinates specialized virtual agents (Architect.AI, DevCore.AI, ShieldReview.AI, QAValidator.AI) powered by Gemini 1.5 Flash inside Discord threads, paired with a Next.js Turbopack telemetry console and persistent Drizzle ORM + SQLite/Turso LibSQL session memory.",
      highlights: [
        "4-stage multi-agent pipeline: Planner, Coder, Security Reviewer, and QA Validator",
        "Real-time Next.js Turbopack telemetry dashboard tracking latency, logs, and token usage",
        "Persistent thread & session memory layer via Drizzle ORM with SQLite / Turso LibSQL",
      ],
      tech: ["TypeScript", "Discord.js v14", "Next.js", "Drizzle ORM", "Gemini AI"],
      githubUrl: "https://github.com/AnkitLuphraX/agentic-discord-engine",
      liveUrl: "",
    },
    {
      id: "PRJ-02",
      title: "CYBER_NET // Cyber Hacking Playground",
      category: "Interactive Web",
      year: "2026",
      status: "SHIPPED",
      isPlaceholder: false,
      repo: "AnkitLuphraX/cyber-hacking-playground",
      shortDesc:
        "Interactive retro-cyber terminal simulator with a 3-stage decryption campaign, hacking mini-games, procedural Web Audio synthesizer, and 3-channel Canvas oscilloscope.",
      fullDesc:
        "Built with Vite v8, Vanilla JavaScript, HTML5 Canvas, and the native Web Audio API. Synthesizes mechanical key clicks, 110 BPM bass sequencers, and sonar sweeps procedurally on the fly with zero external audio assets.",
      highlights: [
        "Interactive CLI shell (scan, decrypt, ddos, bypass, matrix) with localStorage progress",
        "Hex Match & Fallout Word Decrypter mini-games with 4-attempt lockout mechanics",
        "3-channel HTML5 Canvas oscilloscope, particle grid, and rotating sonar radar map",
      ],
      tech: ["JavaScript", "Vite v8", "Web Audio API", "HTML5 Canvas", "CSS3"],
      githubUrl: "https://github.com/AnkitLuphraX/cyber-hacking-playground",
      liveUrl: "",
    },
    {
      id: "PRJ-03",
      title: "Healthcare Patient Risk & Disease Prediction",
      category: "ML & Data Science",
      year: "2026",
      status: "SHIPPED",
      isPlaceholder: false,
      repo: "AnkitLuphraX/real-world-data-project",
      shortDesc:
        "End-to-end clinical data science and predictive ML pipeline over 2,500 patient records with biostatistical hypothesis tests and an interactive HTML5 analytical dashboard.",
      fullDesc:
        "Simulates and cleans a 2,500-record, 19-feature patient cohort, runs Point-Biserial and Chi-Square statistical tests, and trains Random Forest & Logistic Regression models tuned for high-sensitivity disease triage.",
      highlights: [
        "Automated deduplication, outlier handling, and clinical metric imputation pipeline",
        "Point-Biserial correlation and Chi-Square independence tests across 19 features",
        "10 diagnostic visualizations compiled into an interactive HTML5/CSS3 dashboard",
      ],
      tech: ["Python", "Scikit-learn", "Pandas", "SciPy", "HTML5 Dashboard"],
      githubUrl: "https://github.com/AnkitLuphraX/real-world-data-project",
      liveUrl: "",
    },
    {
      id: "PRJ-04",
      title: "Predictive Modeling ML — Customer Churn",
      category: "ML & Data Science",
      year: "2026",
      status: "SHIPPED",
      isPlaceholder: false,
      repo: "AnkitLuphraX/predictive-modeling-ml",
      shortDesc:
        "Complete binary classification ML pipeline predicting telecom customer churn across 2,000 records, benchmarking Logistic Regression, Decision Tree, and Random Forest.",
      fullDesc:
        "Covers synthetic dataset generation, encoding/scaling preprocessing, multi-model training, Joblib model serialization, and visual evaluation achieving 70.2% AUC with ROC, PR curves, and feature importance charts.",
      highlights: [
        "Trained & compared Logistic Regression, Decision Tree, and Random Forest (70.2% AUC)",
        "Serialized production-ready models and feature scalers using Joblib",
        "Generated confusion matrices, ROC curves, PR curves, and comparison reports",
      ],
      tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Joblib"],
      githubUrl: "https://github.com/AnkitLuphraX/predictive-modeling-ml",
      liveUrl: "",
    },
    {
      id: "PRJ-05",
      title: "OrbitFlow — Time & Task Workspace",
      category: "Interactive Web",
      year: "2026",
      status: "SHIPPED",
      isPlaceholder: false,
      repo: "AnkitLuphraX/to-do",
      shortDesc:
        "Cosmic-themed productivity workspace featuring subtask progress bars, interactive monthly calendar filtering, Pomodoro focus timer with ambient audio, and JSON backups.",
      fullDesc:
        "A rich client-side workspace engineered in HTML, CSS, and JavaScript with Dark Nebula / Light Aurora themes, ambient sound loops (White Noise, Rain, Lofi), confetti milestones, and Electron/Capacitor packaging support.",
      highlights: [
        "Priority-tagged task hub with subtask progress tracking and monthly calendar view",
        "Built-in Pomodoro timer with custom chimes and ambient focus sound loops",
        "One-click JSON workspace export/import and Electron/Capacitor cross-platform setup",
      ],
      tech: ["JavaScript", "HTML5", "CSS3", "Electron / Capacitor"],
      githubUrl: "https://github.com/AnkitLuphraX/to-do",
      liveUrl: "",
    },
    {
      id: "PRJ-06",
      title: "Exploratory Data Analysis — Employee Attrition",
      category: "ML & Data Science",
      year: "2026",
      status: "SHIPPED",
      isPlaceholder: false,
      repo: "AnkitLuphraX/exploratory-data-analysis",
      shortDesc:
        "Statistical exploratory data analysis across 2,000 employee records and 18 HR features uncovering turnover drivers through Chi-Square testing and 12 visual charts.",
      fullDesc:
        "Investigates department, salary, satisfaction, overtime, tenure, and promotion dynamics using Pandas, NumPy, SciPy statistical testing, Seaborn pairplots, and an automated summary dashboard.",
      highlights: [
        "Analyzed 2,000 HR records across 18 demographic and workplace satisfaction features",
        "12 statistical charts including correlation heatmaps, pairplots, and Chi-Square results",
        "Automated insights report generator compiling key attrition drivers",
      ],
      tech: ["Python", "Pandas", "Seaborn", "SciPy", "Matplotlib"],
      githubUrl: "https://github.com/AnkitLuphraX/exploratory-data-analysis",
      liveUrl: "",
    },
    {
      id: "PRJ-07",
      title: "Data Cleaning & Visualization Pipeline",
      category: "ML & Data Science",
      year: "2026",
      status: "SHIPPED",
      isPlaceholder: false,
      repo: "AnkitLuphraX/data-cleaning-visualization",
      shortDesc:
        "End-to-end preprocessing and visual storytelling pipeline cleaning 1,500+ dirty e-commerce sales records and rendering 10+ analytical charts and dashboards.",
      fullDesc:
        "Demonstrates systematic handling of missing values, duplicate rows, inconsistent formatting, and outliers on simulated e-commerce sales data before producing a multi-chart executive dashboard.",
      highlights: [
        "Cleaned 1,500+ noisy e-commerce records with missing values, duplicates, and outliers",
        "Generated 10+ category, monthly trend, and demographic visual charts",
        "Combined dashboard report printing automated summary insights",
      ],
      tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      githubUrl: "https://github.com/AnkitLuphraX/data-cleaning-visualization",
      liveUrl: "",
    },
    {
      id: "PRJ-08",
      title: "Docker Ubuntu Desktop (noVNC)",
      category: "Systems & DevOps",
      year: "2026",
      status: "SHIPPED",
      isPlaceholder: false,
      repo: "AnkitLuphraX/docker-ubuntu-desktop",
      shortDesc:
        "Containerized Ubuntu Linux desktop accessible directly from any web browser via noVNC on port 6080 for portable development environments.",
      fullDesc:
        "Lightweight Dockerfile packaging a full Ubuntu desktop environment exposed over HTTP/HTTPS VNC (`localhost:6080/vnc.html`) and published as `akarita/docker-ubuntu-desktop`.",
      highlights: [
        "Single-command launch on linux/amd64 exposing browser VNC on port 6080",
        "Accessible over both http:// and https:// endpoints with zero local VM setup",
        "MIT-licensed reproducible Dockerfile for instant sandboxed Linux desktops",
      ],
      tech: ["Docker", "Ubuntu Linux", "noVNC", "Shell"],
      githubUrl: "https://github.com/AnkitLuphraX/docker-ubuntu-desktop",
      liveUrl: "",
    },
  ],

  upcomingProjects: [
    {
      id: "UPC-01",
      title: "Stealth SaaS v2 — Cryptographic Verification & AI Workspace",
      status: "IN DEVELOPMENT",
      progress: 70,
      eta: "2026",
      isPlaceholder: false,
      description:
        "Scaling the full-stack skill certification and cryptographic verification network with Supabase pipelines, multi-layer OAuth, procedural testing, and integrated AI mentorship chat.",
      plannedStack: ["Node.js", "Supabase", "OAuth 2.0", "AI Chat"],
      githubUrl: "https://github.com/AnkitLuphraX",
    },
    {
      id: "UPC-02",
      title: "Deep Learning & Neural Network MLOps Suite",
      status: "IN DEVELOPMENT",
      progress: 45,
      eta: "2026",
      isPlaceholder: false,
      description:
        "Expanding from classical Scikit-learn pipelines into TensorFlow neural network architectures, automated experiment tracking, and cloud MLOps orchestration.",
      plannedStack: ["Python", "TensorFlow", "MLOps", "Docker"],
      githubUrl: "https://github.com/AnkitLuphraX",
    },
    {
      id: "UPC-03",
      title: "Full-Stack AI Web Apps & Open-Source ML Contributions",
      status: "PLANNED",
      progress: 20,
      eta: "2026 — 2027",
      isPlaceholder: false,
      description:
        "Building production-scale AI-powered web applications and contributing reusable data preprocessing and model evaluation utilities to open-source ML repositories.",
      plannedStack: ["TypeScript", "Next.js", "Python", "PostgreSQL"],
      githubUrl: "https://github.com/AnkitLuphraX",
    },
  ],

  experience: [
    {
      id: "EXP-01",
      period: "2026 — PRESENT",
      type: "SAAS ARCHITECTURE",
      isPlaceholder: false,
      title: "Full-Stack SaaS & Cryptographic Verification Engine",
      org: "Stealth Startup // Independent",
      summary:
        "Engineered tamper-proof certificate verification IDs with 8-character cryptographic hashes, multi-provider OAuth (Google/GitHub) via Supabase & Firebase, and dynamic procedural testing modules.",
      tags: ["Node.js", "Supabase", "Firebase", "Cryptography"],
    },
    {
      id: "EXP-02",
      period: "2026",
      type: "BOT SYSTEMS",
      isPlaceholder: false,
      title: "Quindent & Agentic Discord Systems Architect",
      org: "Discord.js / Turso / Gemini AI",
      summary:
        "Built Quindent (enterprise Antinuke security, Poru 24/7 audio streaming with Canvas Now Playing cards, tickets & moderation) and the multi-agent Gemini Discord Engine.",
      tags: ["Discord.js v14", "TypeScript", "Turso", "Next.js"],
    },
    {
      id: "EXP-03",
      period: "2026",
      type: "SECURITY & ML",
      isPlaceholder: false,
      title: "XOR-256 Decapsulation Conquest & ML Track",
      org: "Systems Security & Data Science",
      summary:
        "Executed reverse XOR byte-mapping payload extraction on SECUR_SHELL v1.4.2 with a native Node.js MIME server, and shipped 4 end-to-end Python EDA and predictive ML repositories.",
      tags: ["Node.js Buffers", "Python", "Scikit-learn", "SciPy"],
    },
  ],
};
