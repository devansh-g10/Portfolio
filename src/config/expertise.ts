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
  | "pillow"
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
          id: "machine-learning",
          name: "Machine Learning",
          logo: "machine-learning",
          featured: true,
        },
        {
          id: "deep-learning",
          name: "Deep Learning",
          logo: "deep-learning",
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
        {
          id: "efficientnet",
          name: "EfficientNetB0",
          logo: "neural-net",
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
          id: "typescript",
          name: "TypeScript",
          logo: "typescript",
        },
        {
          id: "javascript",
          name: "JavaScript",
          logo: "javascript",
        },
        {
          id: "sql",
          name: "SQL",
          logo: "sql",
        },
      ],
    },
    {
      id: "generative-ai",
      title: "Generative AI",
      icon: "generative-ai",
      skills: [
        {
          id: "gemini",
          name: "Google Gemini AI",
          logo: "gemini",
          featured: true,
        },
        {
          id: "mistral",
          name: "Mistral AI",
          logo: "mistral",
        },
        {
          id: "langchain",
          name: "LangChain",
          logo: "langchain",
        },
        {
          id: "ai-api-integration",
          name: "AI API Integration",
          logo: "ai-api",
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
          id: "pillow",
          name: "Pillow",
          logo: "pillow",
        },
        {
          id: "supervised-learning",
          name: "Supervised Learning",
          logo: "supervised-learning",
        },
        {
          id: "unsupervised-learning",
          name: "Unsupervised Learning",
          logo: "unsupervised-learning",
        },
        {
          id: "reinforcement-learning",
          name: "Reinforcement Learning",
          logo: "reinforcement-learning",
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
    {
      id: "cs-fundamentals",
      title: "Computer Science Fundamentals",
      icon: "cs-fundamentals",
      skills: [
        {
          id: "dsa",
          name: "Data Structures & Algorithms",
          logo: "dsa",
        },
        {
          id: "oop",
          name: "Object-Oriented Programming",
          logo: "oop",
        },
        {
          id: "dbms",
          name: "DBMS",
          logo: "dbms",
        },
        {
          id: "system-architecture",
          name: "System Architecture",
          logo: "system-architecture",
        },
      ],
    },
  ],
};
