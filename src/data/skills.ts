export type SkillCategoryId = "programming" | "frontend" | "backend" | "persistence" | "data" | "tools";

export type SkillIconKey =
  | "python"
  | "java"
  | "c"
  | "javascript"
  | "html"
  | "css"
  | "react"
  | "vite"
  | "fastapi"
  | "api"
  | "httpx"
  | "sqlalchemy"
  | "pydantic"
  | "postgresql"
  | "sql"
  | "alembic"
  | "jsonb"
  | "numpy"
  | "pandas"
  | "sklearn"
  | "isolation"
  | "streamlit"
  | "git"
  | "github"
  | "vscode"
  | "docker"
  | "compose"
  | "pytest"
  | "postman"
  | "nginx";

export type Skill = {
  name: string;
  icon: SkillIconKey;
  description: string;
};

export type SkillCategory = {
  id: SkillCategoryId;
  label: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming Languages",
    skills: [
      { name: "Python", icon: "python", description: "Used for EventGuard’s FastAPI backend, delivery worker and anomaly scoring." },
      { name: "Java", icon: "java", description: "Used for object-oriented coursework and data structures and algorithms practice." },
      { name: "C", icon: "c", description: "Used in coursework to implement programs with pointers and manual memory management." },
      { name: "JavaScript", icon: "javascript", description: "Used for EventGuard’s dashboard interactions, API polling and frontend tests." },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Development",
    skills: [
      { name: "HTML", icon: "html", description: "Used for the dashboard entry page and semantic markup in React components." },
      { name: "CSS", icon: "css", description: "Used for responsive dashboard views, themes and visual indicators." },
      { name: "React.js", icon: "react", description: "Built EventGuard’s authenticated dashboard, delivery timeline and Testing Lab." },
      { name: "Vite", icon: "vite", description: "Used for dashboard development and the production frontend build." },
    ],
  },
  {
    id: "backend",
    label: "Backend & API Development",
    skills: [
      { name: "FastAPI", icon: "fastapi", description: "Built signed webhook intake, monitoring endpoints and local Testing Lab controls." },
      { name: "REST APIs", icon: "api", description: "Designed HTTP endpoints for event intake, delivery history, metrics and circuit state." },
      { name: "HTTPX", icon: "httpx", description: "Used for asynchronous webhook delivery with explicit connection and request timeouts." },
      { name: "SQLAlchemy", icon: "sqlalchemy", description: "Implemented transactional queue claims, circuit locking and receiver persistence." },
      { name: "Pydantic", icon: "pydantic", description: "Defined and validated webhook envelopes and API response schemas." },
    ],
  },
  {
    id: "persistence",
    label: "Databases & Persistence",
    skills: [
      { name: "PostgreSQL", icon: "postgresql", description: "Used for durable webhook queues, delivery history, transactional idempotency and persistent circuit-breaker state." },
      { name: "SQL", icon: "sql", description: "Used for schema constraints and queries that corroborate delivery, recovery and receiver-side evidence." },
      { name: "Alembic", icon: "alembic", description: "Versioned PostgreSQL schema changes, including destination circuits and delivery metadata." },
      { name: "JSONB", icon: "jsonb", description: "Stored structured event payloads, confirmed results and operational data in PostgreSQL." },
    ],
  },
  {
    id: "data",
    label: "Machine Learning & Data Science",
    skills: [
      { name: "NumPy", icon: "numpy", description: "Used for numerical feature arrays and anomaly-model evaluation." },
      { name: "Pandas", icon: "pandas", description: "Prepared and analyzed tabular telemetry datasets for EventGuard’s anomaly experiments." },
      { name: "scikit-learn", icon: "sklearn", description: "Implemented Isolation Forest for detecting unusual webhook delivery behaviour across multiple operational metrics." },
      { name: "Isolation Forest", icon: "isolation", description: "Scored closed telemetry windows for unusual combinations of delivery metrics." },
      { name: "Streamlit", icon: "streamlit", description: "Used to prototype interactive data dashboards in Python." },
    ],
  },
  {
    id: "tools",
    label: "Development, Testing & Deployment",
    skills: [
      { name: "Git", icon: "git", description: "Tracked implementation milestones and reviewed changes before committing them." },
      { name: "GitHub", icon: "github", description: "Published project source, implementation notes and reproducible evidence." },
      { name: "VS Code", icon: "vscode", description: "Used for editing, debugging and running development commands." },
      { name: "Docker", icon: "docker", description: "Packaged the EventGuard backend and dashboard for reproducible local runs." },
      { name: "Docker Compose", icon: "compose", description: "Started the API, worker, receiver, PostgreSQL and dashboard together locally." },
      { name: "Pytest", icon: "pytest", description: "Verified retry policy, queue leases, circuit transitions and PostgreSQL-backed integration paths." },
      { name: "Postman", icon: "postman", description: "Manually verified the early EventGuard intake milestone with synthetic requests." },
      { name: "Nginx", icon: "nginx", description: "Served the dashboard build and proxied API requests in the local Docker setup." },
    ],
  },
];
