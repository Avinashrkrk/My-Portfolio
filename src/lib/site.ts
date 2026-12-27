export const siteConfig = {
  name: "Avinash Pathak",
  role: "Frontend developer with DevOps skills",
  location: "Kolkata, India",
  availability: "Open to full-time roles",
  email: "avinashpathak298@gmail.com",
  github: "https://github.com/Avinashrkrk",
  linkedin: "https://www.linkedin.com/in/avinash-pathak-704025409/",
  url: "https://avinashpathak.vercel.app",
  repoUrl: "https://github.com/Avinashrkrk/My-Portfolio",
  resumePath: "/Avinash_Pathak.pdf",
  intro:
    "I build web applications with Next.js and TypeScript, and I set up the Docker and CI/CD that ships them. Most recently I worked on a multi-role accreditation platform at TrainingMug. I'm looking for my next team.",
} as const;

export interface WorkEntry {
  date: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  bullets?: readonly string[];
  caseStudySlug?: string;
}

export const experience: readonly WorkEntry[] = [
  {
    date: "Aug 2025 – Nov 2026",
    role: "Frontend Developer Intern",
    company: "TrainingMug",
    location: "Remote",
    summary:
      "Worked across AccreditPro, a multi-tenant accreditation platform, and the main TrainingMug product. The company shut down on 13 November 2026.",
    bullets: [
      "Built core AccreditPro modules in React, TypeScript, and Tailwind CSS against Java Spring Boot REST APIs across 8+ role portals (HOD, IQAC, Institutional Admin, Coordinator).",
      "Implemented client-side CSV ingestion with schema validation, in-file duplicate detection, and row-level error reports so bad data was not committed.",
      "Added role-based access control on protected routes and a read-only guard (useReadOnly) for impersonation sessions.",
      "Built coding assessment interfaces, admin consoles, and analytics dashboards for the TrainingMug platform using Next.js and Zustand/Redux.",
      "Containerized client apps with Docker and set up GitHub Actions workflows with ESLint, tsc --noEmit gates, and image deployment.",
    ],
    caseStudySlug: "accreditpro",
  },
  {
    date: "Apr – Jul 2025",
    role: "Freelance web developer",
    company: "Shopixo",
    location: "Remote",
    summary:
      "Built and shipped an e-commerce web app using React, TypeScript, Supabase, and PostgreSQL.",
  },
  {
    date: "Aug – Sep 2023",
    role: "Machine Learning Intern",
    company: "Tech-A-Intern",
    location: "Remote",
    summary: "Short internship focused on data analysis and supervised machine learning in Python.",
  },
  {
    date: "Feb – Mar 2023",
    role: "Web Developer Intern",
    company: "ARS Inventifs",
    location: "Kolkata",
    summary: "Short internship working on web platform features and APIs.",
  },
] as const;

export interface ProjectEntry {
  slug: string;
  title: string;
  label: string;
  date: string;
  summary: string;
  problem?: string;
  myPart?: string;
  featured?: boolean;
  mdxSlug?: string;
  repoUrl?: string;
  liveUrl?: string;
  href?: string;
  linkText?: string;
}

/**
 * Single source of truth for all projects.
 * Adding a new project only requires one entry here (plus optional MDX in
 * src/content/case-studies/<mdxSlug>.mdx).
 */
export const projects: readonly ProjectEntry[] = [
  {
    slug: "code-guardian",
    title: "Code Guardian",
    label: "Lead project · Case study",
    date: "2025",
    summary:
      "AI code review tool that receives GitHub PR webhooks, runs Inngest background jobs with retry on rate limits, posts Gemini-generated review comments back to the PR, and supports per-repo custom rules.",
    problem:
      "PR reviews often wait on reviewer bandwidth, and generic automated comments miss repository-specific conventions.",
    myPart:
      "Built the Next.js 15 app, HMAC-verified GitHub webhook receiver, durable Inngest workflows, Drizzle/PostgreSQL rules store, and Gemini fallback chain.",
    featured: true,
    mdxSlug: "code-guardian",
    href: "/work/code-guardian",
    linkText: "Read case study",
  },
  {
    slug: "accreditpro",
    title: "AccreditPro",
    label: "TrainingMug · Case study",
    date: "2025–2026",
    summary:
      "Multi-tenant accreditation platform built with React, TypeScript, and Tailwind CSS against Java Spring Boot REST APIs across 8+ role portals, with client-side CSV validation and read-only impersonation guards.",
    featured: true,
    mdxSlug: "accreditpro",
    href: "/work/accreditpro",
    linkText: "Read case study",
  },
  {
    slug: "shopixo",
    title: "Shopixo",
    label: "Freelance project",
    date: "2025",
    summary:
      "E-commerce web application built with React, TypeScript, Supabase, and PostgreSQL, covering product listings, cart state, and checkout.",
    featured: true,
    href: "/work#shopixo",
    linkText: "View work details",
    repoUrl: "https://github.com/Avinashrkrk/Shopixo",
  },
  {
    slug: "ats-score-checker",
    title: "ATS Score Checker",
    label: "Python · Streamlit · Gemini",
    date: "2024",
    summary:
      "Parses a PDF resume, finds keyword gaps against a job description, and returns a score with suggestions.",
    repoUrl: "https://github.com/Avinashrkrk/ATS-Score-Checker-",
  },
  {
    slug: "whispr",
    title: "Whispr",
    label: "React · TypeScript · Supabase · PostgreSQL",
    date: "2024",
    summary: "Real-time chat app built with React, TypeScript, Supabase, and PostgreSQL.",
  },
  {
    slug: "tutorium",
    title: "Tutorium",
    label: "React · Node.js · Socket.io · WebRTC",
    date: "2024",
    summary: "Learning management system built with React, Node.js, Socket.io, and WebRTC.",
    repoUrl: "https://github.com/Avinashrkrk/Tutorium",
  },
  {
    slug: "bitcoin-price-prediction",
    title: "Bitcoin price prediction",
    label: "LSTM · PyTorch",
    date: "2024",
    summary: "Time-series forecasting experiment using LSTM and PyTorch.",
    repoUrl: "https://github.com/Avinashrkrk/Bitcoin-Price-Prediction",
  },
  {
    slug: "emotion-detection",
    title: "Emotion detection",
    label: "scikit-learn · neattext",
    date: "2023",
    summary: "Text classification project using scikit-learn and neattext.",
    repoUrl: "https://github.com/Avinashrkrk/Emotion-Detection",
  },
] as const;

export const skillGroups: readonly { label: string; items: string }[] = [
  {
    label: "Languages",
    items: "TypeScript, JavaScript, Python, SQL",
  },
  {
    label: "Frontend",
    items: "React, Next.js, Tailwind CSS, HTML5, CSS3, Zustand, Redux",
  },
  {
    label: "Backend and databases",
    items: "Node.js, Express, Drizzle ORM, PostgreSQL, MySQL, Supabase",
  },
  {
    label: "DevOps",
    items: "Linux, shell scripting, networking, Docker, GitHub Actions, CI/CD",
  },
  {
    label: "AI/ML",
    items: "PyTorch, RAG, LLMs, OpenCV, YOLO",
  },
] as const;

export const researchAndAwards = {
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    school: "JIS University, Kolkata",
    period: "2021 – 2025",
    detail: "CGPA 9.23",
  },
  paper: {
    title:
      "Personal Assistant with Language Model Based Conversation and Mental Health Analysis",
    venue: "IARJSET Vol. 10, Special Issue 3, NCSTCS 2K23",
    date: "Sep 2023",
    url: "https://iarjset.com/wp-content/uploads/2023/11/IARJSET-NCSTCS-9.pdf",
  },
  awards: [
    {
      date: "Apr 2025",
      title: "JIS Innovation Award",
      detail: "Research and publication.",
    },
    {
      date: "Feb 2025",
      title: "Best Student Project, JIS Samman 2025",
      detail: "Awarded for my research paper.",
    },
    {
      date: "2024",
      title: "1st of 30 teams, JIS Coding Hackathon 2024",
      detail: "Led a team of 5.",
    },
  ],
} as const;
