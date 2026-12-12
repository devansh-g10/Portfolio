export type ExpertiseCategoryIconKind =
  | "ai-ml"
  | "languages"
  | "generative-ai"
  | "data-science"
  | "web-dev"
  | "databases"
  | "tools"
  | "cs-fundamentals";

export type SkillLogoId =
  | "machine-learning"
  | "deep-learning"
  | "tensorflow"
  | "keras"
  | "scikit-learn"
  | "neural-net"
  | "python"
  | "java"
  | "typescript"
  | "javascript"
  | "sql"
  | "gemini"
  | "mistral"
  | "langchain"
  | "ai-api"
  | "numpy"
  | "pandas"
  | "matplotlib"
  | "seaborn"
  | "data-analysis"
  | "regression"
  | "classification"
  | "supervised-learning"
  | "unsupervised-learning"
  | "reinforcement-learning"
  | "react"
  | "nextjs"
  | "fastapi"
  | "nodejs"
  | "expressjs"
  | "tailwindcss"
  | "threejs"
  | "gsap"
  | "postgresql"
  | "mongodb"
  | "mysql"
  | "redis"
  | "prisma"
  | "git"
  | "github"
  | "vite"
  | "bullmq"
  | "eslint"
  | "dsa"
  | "oop"
  | "dbms"
  | "system-architecture";

export interface SkillItemConfig {
  id: string;
  name: string;
  logo: SkillLogoId;
  /** Highlights primary focus technologies (AI, ML, Deep Learning, Python, Java) cleanly without percentages. */
  featured?: boolean;
}

export interface ExpertiseCategoryConfig {
  id: string;
  title: string;
  icon: ExpertiseCategoryIconKind;
  priority?: boolean;
  skills: readonly SkillItemConfig[];
}

export interface TechnicalExpertiseSectionConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  categories: readonly ExpertiseCategoryConfig[];
}

export const TECHNICAL_EXPERTISE_CONFIG: TechnicalExpertiseSectionConfig = {
  eyebrow: "03 / TECHNICAL SKILLS",
  title: "Technical Skills",
  subtitle: "Technologies, frameworks and tools I work with.",
  categories: [
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      icon: "ai-ml",
      priority: true,
      skills: [
        {
          id: "regression",
          name: "Regression",
          logo: "regression",
          featured: true,
        },
        {
          id: "classification",
          name: "Classification",
          logo: "classification",
          featured: true,
        },
        {
          id: "tensorflow",
          name: "TensorFlow",
          logo: "tensorflow",
          featured: true,
        },
        {
          id: "keras",
          name: "Keras",
          logo: "keras",
        },
        {
          id: "scikit-learn",
          name: "Scikit-learn",
          logo: "scikit-learn",
        },
      ],
    },
    {
      id: "programming-languages",
      title: "Programming Languages",
      icon: "languages",
      priority: true,
      skills: [
        {
          id: "python",
          name: "Python",
          logo: "python",
          featured: true,
        },
        {
          id: "java",
          name: "Java",
          logo: "java",
          featured: true,
        },
        {
          id: "javascript",
          name: "JavaScript",
          logo: "javascript",
        },
      ],
    },
    {
      id: "data-science",
      title: "Data Science",
      icon: "data-science",
      skills: [
        {
          id: "numpy",
          name: "NumPy",
          logo: "numpy",
        },
        {
          id: "pandas",
          name: "Pandas",
          logo: "pandas",
        },
        {
          id: "matplotlib",
          name: "Matplotlib",
          logo: "matplotlib",
        },
        {
          id: "seaborn",
          name: "Seaborn",
          logo: "seaborn",
        },
        {
          id: "data-analysis",
          name: "Data Analysis",
          logo: "data-analysis",
        },
      ],
    },
    {
      id: "web-development",
      title: "Web Development",
      icon: "web-dev",
      skills: [
        {
          id: "react",
          name: "React",
          logo: "react",
        },
        {
          id: "nextjs",
          name: "Next.js",
          logo: "nextjs",
        },
        {
          id: "fastapi",
          name: "FastAPI",
          logo: "fastapi",
        },
        {
          id: "nodejs",
          name: "Node.js",
          logo: "nodejs",
        },
        {
          id: "expressjs",
          name: "Express.js",
          logo: "expressjs",
        },
        {
          id: "tailwindcss",
          name: "Tailwind CSS",
          logo: "tailwindcss",
        },
        {
          id: "threejs",
          name: "Three.js",
          logo: "threejs",
        },
        {
          id: "gsap",
          name: "GSAP",
          logo: "gsap",
        },
      ],
    },
    {
      id: "databases",
      title: "Databases",
      icon: "databases",
      skills: [
        {
          id: "postgresql",
          name: "PostgreSQL",
          logo: "postgresql",
        },
        {
          id: "mongodb",
          name: "MongoDB",
          logo: "mongodb",
        },
        {
          id: "mysql",
          name: "MySQL",
          logo: "mysql",
        },
        {
          id: "redis",
          name: "Redis",
          logo: "redis",
        },
        {
          id: "prisma",
          name: "Prisma",
          logo: "prisma",
        },
      ],
    },
    {
      id: "developer-tools",
      title: "Developer Tools",
      icon: "tools",
      skills: [
        {
          id: "git",
          name: "Git",
          logo: "git",
        },
        {
          id: "github",
          name: "GitHub",
          logo: "github",
        },
        {
          id: "vite",
          name: "Vite",
          logo: "vite",
        },
        {
          id: "bullmq",
          name: "BullMQ",
          logo: "bullmq",
        },
        {
          id: "eslint",
          name: "ESLint",
          logo: "eslint",
        },
      ],
    },
  ],
};
