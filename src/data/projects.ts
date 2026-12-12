/** Portfolio project content and verified repository links. */
const EG_REPO = "https://github.com/Barath6860/EventGuard";
const DT_REPO = "https://github.com/Barath6860/DocTranslator";

export const eventguard = {
  title: "EventGuard",
  subtitle: "An Intelligent API Resilience Framework for Anomaly Detection and Idempotent Fault Recovery",
  description:
    "EventGuard keeps signed webhooks queued through restarts, retries downstream failures and prevents duplicate orders. An authenticated dashboard shows delivery history, circuit status and anomaly alerts.",
  stack: ["FastAPI", "PostgreSQL", "React", "scikit-learn", "Docker"],
  links: { repo: EG_REPO, readme: `${EG_REPO}/blob/main/README.md` },
} as const;

export const doctranslate = {
  title: "DocTranslate Enterprise",
  subtitle: "Privacy-Aware Document Translation",
  description:
    "A Flask application for translating business documents while masking personal data, enforcing terminology and keeping batch work visible.",
  stack: ["Python", "Flask", "MySQL", "spaCy", "pypdf", "python-docx"],
  links: {
    repo: DT_REPO,
    report: `${DT_REPO}/blob/main/IMPLEMENTATION_REPORT.md`,
    manual: `${DT_REPO}/blob/main/USER_MANUAL.md`,
  },
  pipeline: [
    { id: "upload", title: "Upload", detail: "DOCX, XLSX, XLS, PDF, TXT, CSV" },
    { id: "detect", title: "Detect", detail: "Names, emails, phones, IDs" },
    { id: "mask", title: "Mask PII", detail: "Swap in placeholders" },
    { id: "translate", title: "Translate", detail: "Only masked text is sent" },
    { id: "restore", title: "Restore", detail: "Map originals back" },
    { id: "export", title: "Export", detail: "Same format out" },
  ],
  highlights: [
    { title: "PII masking", body: "Sensitive values become placeholders before translation." },
    { title: "Glossary control", body: "Brand and do-not-translate terms stay intact." },
    { title: "Four engines", body: "Google, DeepL, Azure or LibreTranslate, when configured." },
    { title: "Batch & audit", body: "Queued jobs, notifications, history and audit logs." },
  ],
} as const;

/* ------------------------------------------------------------------------ */
/* Secondary projects                                                       */
/* ------------------------------------------------------------------------ */

export type ProjectStatus = "Concept" | "Prototype" | "Hackathon project" | "In progress" | "Completed";
export type ProjectVisualKind = "assessment" | "forecast";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  /** Omitted when the project's state hasn't been confirmed. */
  status?: ProjectStatus;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  /** false when the stack still needs confirming against the implementation. */
  techConfirmed: boolean;
  links: { repo: string | null; demo: string | null };
  image?: { src: string; alt: string };
  visual: ProjectVisualKind;
};

export const secondaryProjects: Project[] = [
  {
    slug: "questmindai",
    title: "QuestMind AI",
    subtitle: "Adaptive Assessment Platform",
    summary: "A quiz platform that adapts question difficulty to student responses and uses Gemini to generate questions from topics or study documents.",
    problem: "Fixed quizzes give every student the same difficulty, and building a question bank from course material takes time.",
    solution: "The adaptive engine selects the next question from the previous answer. Instructors can generate and review questions, configure exams, and review results.",
    features: [
      "Adaptive and fixed exams with difficulty-weighted scoring",
      "Gemini-assisted question generation from topics and uploaded documents",
      "Timed assessments with automatic answer saving",
      "Student performance dashboards and result exports",
    ],
    tech: ["Python", "Flask", "MySQL", "Bootstrap", "Gemini API"],
    techConfirmed: true,
    links: { repo: "https://github.com/Barath6860/QuestMindAI", demo: null },
    visual: "assessment",
  },
  {
    slug: "spare-parts-forecasting",
    title: "Spare Parts Demand Forecasting",
    subtitle: "SARIMA Time-Series Forecasting",
    summary: "Estimates spare-parts demand from historical data using a SARIMA time-series model.",
    problem: "Spare-parts demand changes over time with trends and seasonal patterns, so simple averages make poor stocking guides.",
    solution:
      "The project prepares historical demand as a time series, examines its trend and seasonality, and fits a SARIMA model to estimate future demand.",
    features: ["Data preparation of historical demand", "Trend and seasonality analysis", "SARIMA demand prediction"],
    tech: ["Python", "SARIMA"],
    techConfirmed: true,
    links: { repo: null, demo: null },
    visual: "forecast",
  },
];
