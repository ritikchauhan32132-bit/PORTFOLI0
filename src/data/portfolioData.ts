export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "data-science" | "web-dev" | "database" | "ai-ml";
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
  featured: boolean;
  highlights: string[];
  metrics?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: {
    name: string;
    level: "Proficient" | "Intermediate" | "Exploring";
    category: string;
    iconName?: string;
    description: string;
    highlight?: boolean;
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: "Pursuing" | "Completed";
  description: string;
  highlights: string[];
}

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  credentialUrl?: string;
  image?: string;
  skills: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  isRead: boolean;
}

export const PERSONAL_INFO = {
  name: "Ritik Kumar",
  title: "Data Science Student | Aspiring Data Scientist | Developer",
  shortRole: "Data Science Student & Developer",
  tagline: "Learning. Building. Solving real-world problems with code and data.",
  email: "ritikchauhan32132@gmail.com",
  github: "https://github.com/ritikchauhan32132-bit",
  linkedin: "https://www.linkedin.com/in/ritik-chauhan-123190420/",
  profileImage: "/images/ritik_profile.jpg",
  location: "Raipur, Chhattisgarh, India",
  university: "MATS University, Raipur",
  currentDegree: "Bachelor of Computer Applications (BCA)",
  status: "Available for internships & collaborative projects",
};

export const ABOUT_ME = {
  intro:
    "I am a BCA student at MATS University, Raipur, deeply passionate about Data Science, Machine Learning, Python programming, databases, and full-stack web development. I focus on building practical, scalable software and exploring data to uncover meaningful insights.",
  paragraphs: [
    "My journey in tech began with a curiosity about how algorithms interpret numbers and how software powers the modern world. Currently pursuing my Bachelor of Computer Applications (BCA), I dedicate my time to hands-on programming, analyzing data distributions, writing clean SQL queries, and exploring modern full-stack architectures.",
    "I am continually improving my core problem-solving capabilities through Python, Java, C++, and JavaScript. In the Data Science domain, I focus on exploratory data analysis, statistical modeling, machine learning fundamentals, and database normalization.",
    "Driven by the possibilities of AI-powered tools and data-driven systems, I actively build real-world software projects that bridge the gap between intelligent analytical models and intuitive web applications.",
  ],
  pillars: [
    {
      title: "Data Science & Analytics",
      description:
        "Passionate about exploring complex datasets, running statistical analysis, building ML models, and uncovering patterns using Python and SQL.",
      icon: "BarChart3",
    },
    {
      title: "Full-Stack Development",
      description:
        "Building responsive, high-performance web applications using modern JavaScript/TypeScript, React, Next.js, and Tailwind CSS.",
      icon: "Code2",
    },
    {
      title: "Database Architecture",
      description:
        "Designing structured relational database models, writing optimized SQL queries, and managing DBMS workflows.",
      icon: "Database",
    },
    {
      title: "Continuous Learning",
      description:
        "Actively expanding knowledge in Machine Learning algorithms, modern AI tooling, and clean algorithmic problem-solving.",
      icon: "Cpu",
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Core languages used for data manipulation, algorithmic problem solving, and application logic.",
    icon: "Code",
    skills: [
      {
        name: "Python",
        level: "Proficient",
        category: "Programming",
        description: "Primary language for Data Science, data wrangling, automation scripts, and ML algorithms.",
        highlight: true,
      },
      {
        name: "Java",
        level: "Intermediate",
        category: "Programming",
        description: "Object-oriented programming, standard data structures, and foundational software design.",
      },
      {
        name: "C++",
        level: "Intermediate",
        category: "Programming",
        description: "Algorithmic thinking, memory concepts, problem-solving, and computational logic.",
      },
      {
        name: "JavaScript",
        level: "Proficient",
        category: "Programming",
        description: "Dynamic frontend scripting, asynchronous programming, DOM interactions, and backend logic.",
        highlight: true,
      },
    ],
  },
  {
    title: "Data & Database",
    description: "Tools and methodologies for data analysis, machine learning exploration, and database management.",
    icon: "Database",
    skills: [
      {
        name: "Data Science",
        level: "Intermediate",
        category: "Data & Database",
        description: "Exploratory data analysis (EDA), data cleaning, statistical analysis, and feature exploration.",
        highlight: true,
      },
      {
        name: "Data Analysis",
        level: "Intermediate",
        category: "Data & Database",
        description: "Visualizing trends, interpreting distributions, and extracting actionable insights from raw data.",
        highlight: true,
      },
      {
        name: "Machine Learning",
        level: "Exploring",
        category: "Data & Database",
        description: "Supervised and unsupervised learning models, regression, classification, and evaluation metrics.",
        highlight: true,
      },
      {
        name: "SQL",
        level: "Proficient",
        category: "Data & Database",
        description: "Writing complex queries, joins, aggregations, schema design, and data retrieval.",
        highlight: true,
      },
      {
        name: "DBMS",
        level: "Intermediate",
        category: "Data & Database",
        description: "Relational database concepts, normalization (1NF-3NF), ACID properties, and indexing.",
      },
    ],
  },
  {
    title: "Web Development",
    description: "Modern frameworks and styling tools for building responsive, interactive digital experiences.",
    icon: "Layout",
    skills: [
      {
        name: "HTML5",
        level: "Proficient",
        category: "Web Development",
        description: "Semantic page structure, accessibility standards, and SEO best practices.",
      },
      {
        name: "CSS3",
        level: "Proficient",
        category: "Web Development",
        description: "Responsive layouts, Flexbox, Grid, keyframe animations, and custom styling.",
      },
      {
        name: "React",
        level: "Intermediate",
        category: "Web Development",
        description: "Component architecture, hooks, state management, and reusable UI workflows.",
        highlight: true,
      },
      {
        name: "Next.js",
        level: "Intermediate",
        category: "Web Development",
        description: "App Router, server/client components, API routes, and full-stack performance.",
        highlight: true,
      },
      {
        name: "Tailwind CSS",
        level: "Proficient",
        category: "Web Development",
        description: "Utility-first modern styling, responsive breakpoints, and custom themes.",
        highlight: true,
      },
    ],
  },
  {
    title: "Tools & Environment",
    description: "Essential development and version control utilities used in the daily workflow.",
    icon: "Wrench",
    skills: [
      {
        name: "Git",
        level: "Proficient",
        category: "Tools",
        description: "Version control, branching workflows, commits, merging, and repository management.",
      },
      {
        name: "GitHub",
        level: "Proficient",
        category: "Tools",
        description: "Repository hosting, collaborative coding, open-source engagement, and project tracking.",
        highlight: true,
      },
      {
        name: "VS Code",
        level: "Proficient",
        category: "Tools",
        description: "Primary IDE configured with Python linters, debuggers, TypeScript, and modern extensions.",
      },
    ],
  },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Exploratory Data Analysis & Visualization Suite",
    tagline: "Interactive Python data processing and statistical visualization tool",
    description:
      "A comprehensive Python-based exploratory data analysis tool designed to clean raw datasets, compute key statistical summaries, handle missing values, and generate high-impact visual distributions.",
    category: "data-science",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Data Analysis"],
    githubUrl: "https://github.com/ritikchauhan32132-bit",
    image: "/images/projects/data_analysis.svg",
    featured: true,
    highlights: [
      "Automated summary statistics calculation for numerical and categorical features",
      "Correlation matrix heatmap and distribution curve generation",
      "Outlier detection using IQR and standard deviation metrics",
      "Custom exportable visual reports for analytical presentations",
    ],
    metrics: "Handles 100K+ records with sub-second statistical aggregation",
  },
  {
    id: "proj-2",
    title: "Student Academic Performance Predictor",
    tagline: "Machine learning model analyzing student study habits and exam outcomes",
    description:
      "A machine learning project built with Python and Scikit-Learn that analyzes academic indicators, attendance rates, and study hours to predict test performance and identify key performance drivers.",
    category: "ai-ml",
    tags: ["Python", "Machine Learning", "Scikit-Learn", "Data Science", "Jupyter"],
    githubUrl: "https://github.com/ritikchauhan32132-bit",
    image: "/images/projects/ml_predictor.svg",
    featured: true,
    highlights: [
      "Trained linear regression and classification algorithms for performance forecasting",
      "Performed detailed feature importance analysis to identify core success factors",
      "Model evaluation using RMSE, R² score, and precision-recall metrics",
      "Interactive command-line interface for inputting custom student profiles",
    ],
    metrics: "Evaluated across multiple model iterations with cross-validation",
  },
  {
    id: "proj-3",
    title: "Full-Stack DevNotes & Resource Hub",
    tagline: "Modern responsive web app for organizing programming documentation & resources",
    description:
      "A full-stack web application designed for students and developers to categorize, search, and manage code snippets, data science notebooks, and learning milestones.",
    category: "web-dev",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SQL", "Full-Stack"],
    githubUrl: "https://github.com/ritikchauhan32132-bit",
    image: "/images/projects/dev_hub.svg",
    featured: true,
    highlights: [
      "Dynamic filtering by tech stack and category with instant client-side search",
      "Markdown rendering with syntax highlighting for code snippets",
      "Responsive dark-mode UI with sleek glassmorphism aesthetic",
      "Relational schema structure for clean resource categorization",
    ],
  },
  {
    id: "proj-4",
    title: "Relational Store & Inventory DBMS",
    tagline: "Normalized SQL database management system with interactive query dashboard",
    description:
      "A robust database management system built to demonstrate relational schema design, 3NF normalization, transaction integrity, and complex multi-table SQL query optimizations.",
    category: "database",
    tags: ["SQL", "DBMS", "Database Design", "Normalization", "Relational Modeling"],
    githubUrl: "https://github.com/ritikchauhan32132-bit",
    image: "/images/projects/sql_dbms.svg",
    featured: false,
    highlights: [
      "Engineered 3NF normalized schema with primary, foreign keys, and unique constraints",
      "Formulated complex analytical queries with multi-table joins, subqueries, and window functions",
      "Implemented indexing strategies to optimize frequent lookup queries",
      "Comprehensive ER diagram and database documentation",
    ],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "MATS University",
    location: "Raipur, Chhattisgarh",
    period: "2023 — Present",
    status: "Pursuing",
    description:
      "Undergraduate degree focusing on computer science fundamentals, data structures, database management systems, programming in Python/Java/C++, and modern web applications.",
    highlights: [
      "Core coursework: Data Structures & Algorithms, DBMS & SQL, Python Programming, Object-Oriented Programming, Web Technologies",
      "Active participant in technical problem-solving sessions and data science self-directed research",
      "Building practical projects to apply theoretical computing concepts to real-world scenarios",
    ],
  },
  {
    degree: "Higher Secondary Certificate (12th Standard)",
    institution: "Senior Secondary School",
    location: "Raipur, Chhattisgarh",
    period: "2021 — 2023",
    status: "Completed",
    description:
      "Completed secondary education with a strong foundation in Mathematics, Computer Science, and analytical problem-solving.",
    highlights: [
      "Strong analytical foundation in Mathematics and Computing",
      "Developed an early interest in software logic and computational problem solving",
    ],
  },
];

export const INITIAL_CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    title: "Python for Data Science & Machine Learning",
    organization: "Online Learning Platform",
    issueDate: "2024",
    skills: ["Python", "Pandas", "NumPy", "Data Analysis", "EDA"],
    credentialUrl: "https://github.com/ritikchauhan32132-bit",
    image: "/images/certificates/cert_python.svg",
  },
  {
    id: "cert-2",
    title: "Relational Databases & SQL Fundamentals",
    organization: "Database Academy",
    issueDate: "2024",
    skills: ["SQL", "Relational Schema", "DBMS", "Queries"],
    credentialUrl: "https://github.com/ritikchauhan32132-bit",
    image: "/images/certificates/cert_sql.svg",
  },
  {
    id: "cert-3",
    title: "Modern Full-Stack Web Development Foundations",
    organization: "Web Dev Institute",
    issueDate: "2024",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Next.js"],
    credentialUrl: "https://github.com/ritikchauhan32132-bit",
    image: "/images/certificates/cert_web.svg",
  },
];
