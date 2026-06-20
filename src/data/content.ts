// ============================================================
// SITE CONTENT — single source of truth for portfolio data
// ============================================================

export const profile = {
  name: "Kakarla Akhilesh",
  firstName: "KAKARLA",
  lastName: "AKHILESH",
  tagline: "PGDM AI & DATA SCIENCE",
  role: "DATA ANALYST",
  roleSecondary: "AI & DATA SCIENCE PROFESSIONAL",
  location: "Hyderabad, India",
  description:
    "Transforming complex data into actionable business insights through analytics, visualization, machine learning, and business intelligence solutions.",
  email: "akhilesh.kakarla@example.com",
  linkedin: "https://www.linkedin.com/in/kakarla-akhilesh",
  github: "https://github.com/kakarla-akhilesh",
};

export const aboutCopy = {
  eyebrow: "ABOUT",
  heading: "Reading signal from noise.",
  paragraphs: [
    "Akhilesh is a Hyderabad-based data analyst pursuing his PGDM in AI & Data Science at Ashoka School of Business, where classroom statistics meet production-grade machine learning.",
    "Across internships in data analytics and applied AI, he has moved between SQL queries, Power BI dashboards, and Python notebooks — always with the same goal: turn scattered data points into a decision someone can act on.",
    "He works comfortably across the full analytics stack — from cleaning raw data to building business intelligence dashboards and training machine learning models that move beyond reporting into prediction.",
  ],
  highlights: [
    { label: "Program", value: "PGDM, AI & Data Science" },
    { label: "Institution", value: "Ashoka School of Business" },
    { label: "Focus", value: "Power BI · Python · SQL · ML" },
    { label: "Based in", value: "Hyderabad, India" },
  ],
};

export type Skill = {
  name: string;
  category: "Analytics" | "Languages" | "ML & AI" | "Engineering";
};

export const skills: Skill[] = [
  { name: "Python", category: "Languages" },
  { name: "SQL", category: "Languages" },
  { name: "Power BI", category: "Analytics" },
  { name: "Excel", category: "Analytics" },
  { name: "Tableau", category: "Analytics" },
  { name: "Pandas", category: "ML & AI" },
  { name: "NumPy", category: "ML & AI" },
  { name: "Scikit-Learn", category: "ML & AI" },
  { name: "TensorFlow", category: "ML & AI" },
  { name: "React", category: "Engineering" },
  { name: "Node.js", category: "Engineering" },
  { name: "MongoDB", category: "Engineering" },
  { name: "GitHub", category: "Engineering" },
];

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "labmentix",
    role: "Data Analytics Intern",
    company: "Labmentix Pvt Ltd",
    period: "Internship",
    summary:
      "Worked across the analytics pipeline — from data cleaning to dashboarding — to support business decision-making.",
    points: [
      "Built interactive Power BI dashboards to track key business metrics",
      "Performed exploratory data analysis and statistical reporting in Python",
      "Wrote and optimized SQL queries against production datasets",
    ],
  },
  {
    id: "brainovision",
    role: "AI & Data Science Intern",
    company: "Brainovision Solutions Pvt Ltd",
    period: "Internship",
    summary:
      "Applied machine learning techniques to real datasets, translating models into usable insight.",
    points: [
      "Developed and evaluated machine learning models for predictive tasks",
      "Collaborated on data preprocessing and feature engineering workflows",
      "Documented findings and presented insights to cross-functional stakeholders",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  github: string;
  demo: string;
};

export const projects: Project[] = [
  {
    id: "health-awareness",
    title: "Health Awareness Campaign Tracker",
    description:
      "An analytics dashboard tracking the reach and engagement of public health awareness campaigns, surfacing regional trends and outreach gaps to guide future campaigns.",
    stack: ["Power BI", "SQL", "Excel", "Python"],
    image: "/projects/health-awareness.svg",
    github: "https://github.com/kakarla-akhilesh/health-awareness-tracker",
    demo: "#",
  },
  {
    id: "ai-symptom-checker",
    title: "AI Healthcare Symptom Checker",
    description:
      "A machine learning model that takes user-reported symptoms and predicts likely conditions, designed as an early triage aid rather than a diagnostic replacement.",
    stack: ["Python", "Scikit-Learn", "TensorFlow", "Pandas"],
    image: "/projects/symptom-checker.svg",
    github: "https://github.com/kakarla-akhilesh/ai-symptom-checker",
    demo: "#",
  },
  {
    id: "sales-dashboard",
    title: "Sales Analytics Dashboard",
    description:
      "An end-to-end sales performance dashboard consolidating regional revenue, product mix, and growth trends into a single decision-ready view for stakeholders.",
    stack: ["Power BI", "SQL", "Excel"],
    image: "/projects/sales-dashboard.svg",
    github: "https://github.com/kakarla-akhilesh/sales-analytics-dashboard",
    demo: "#",
  },
];

export type Certification = {
  id: string;
  title: string;
  issuer: string;
};

export const certifications: Certification[] = [
  {
    id: "oci-data-science",
    title: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
    issuer: "Oracle",
  },
  {
    id: "oci-ai-foundations",
    title: "Oracle AI Foundations Associate",
    issuer: "Oracle",
  },
  {
    id: "oci-genai",
    title: "Oracle Generative AI Professional",
    issuer: "Oracle",
  },
  {
    id: "google-data-analytics",
    title: "Google Data Analytics Certification",
    issuer: "Google",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
