export const personal = {
  name: "Manasa Kallam",
  initials: "MK",
  email: "manasauni02@gmail.com",
  phone: "+1 9452849832",
  linkedin: "https://linkedin.com/in/manasa-kallam",
  github: "https://github.com/mk-1011",
  taglines: [
    "MS CS @ University of Florida",
    "Backend Systems Engineer",
    "Agentic AI Developer",
    "Graph Database Enthusiast",
    "Quantum Computing Explorer",
    "Multi-Agent Systems Builder",
  ],
  bio: "I build systems that think. Currently pursuing my MS in Computer Science at UF, I specialize in agentic AI platforms, backend architectures, and graph-based intelligence. I've shipped production AI systems managing multi-agent orchestration, codebase intelligence, and semantic graph traversal — and I'm just getting started.",
}

export const education = [
  {
    degree: "M.S. Computer Science",
    school: "University of Florida",
    location: "Gainesville, FL",
    period: "Jan 2026 – Dec 2027",
    courses: ["Advanced Data Structures", "Distributed Systems", "Machine Learning Engineering"],
    gpa: null,
  },
  {
    degree: "B.Tech. Computer Science & Engineering",
    school: "Mahindra University",
    location: "Hyderabad, India",
    period: "Aug 2020 – Aug 2024",
    courses: ["DSA", "Algorithms", "OS", "DBMS", "ML", "NLP", "Deep Learning"],
    gpa: "8.34 / 10",
  },
]

export const experience = [
  {
    id: "ufit",
    role: "Agentic AI Platform Intern",
    company: "UFIT",
    location: "Gainesville, FL",
    period: "May 2026 – Present",
    current: true,
    bullets: [
      "Building and enhancing an agentic AI platform for university IT workflows",
      "Integrating LLM-based tooling to automate infrastructure and support tasks",
    ],
    tags: ["Agentic AI", "Python", "LLMs"],
    color: "#00d9bb",
  },
  {
    id: "aidenai",
    role: "Product Engineer",
    company: "AidenAI",
    location: "Hyderabad, India",
    period: "Sep 2024 – Dec 2025",
    current: false,
    bullets: [
      "Architected an agentic AI platform (Java, Spring Boot, LangChain4J) powering Document Q&A, agent selection, and NL-to-SQL/REST execution",
      "Designed a multi-agent system with LangGraph + FastAPI — master orchestration agent managing 6 specialized sub-agents with context-aware suggestions",
      "Built a codebase intelligence service: ingests large repos, parses files, extracts metadata, constructs semantic relationship graphs",
      "Modeled file- and dependency-level relationships in Neo4j with embedding-based retrieval and graph traversal, reducing onboarding effort",
      "Organized and ran internal hackathons, driving innovation in developer tooling",
    ],
    tags: ["Java", "Spring Boot", "LangChain4J", "LangGraph", "FastAPI", "Neo4j"],
    color: "#7c3aed",
  },
  {
    id: "ta",
    role: "Teaching Assistant — DSA & Programming Workshop",
    company: "Mahindra University",
    location: "Hyderabad, India",
    period: "Jan 2024 – May 2024",
    current: false,
    bullets: [
      "Assisted in DSA and Programming Workshop courses in the final semester of undergrad",
      "Conducted lab sessions, mentored students through problem-solving, and evaluated assignments",
    ],
    tags: ["Teaching", "DSA", "Algorithms"],
    color: "#f59e0b",
  },
  {
    id: "aidoos",
    role: "Software Engineering Intern",
    company: "AiDOOS Technologies",
    location: "Bengaluru, India",
    period: "Jun 2023 – Aug 2023",
    current: false,
    bullets: [
      "Built a recommendation engine using collaborative filtering, improving user engagement by 20%",
      "Optimized backend APIs using Python and Django, reducing response time by 30%",
    ],
    tags: ["Python", "Django", "Recommendation Systems"],
    color: "#22d3ee",
  },
]

export const projects = [
  {
    id: "ev-quantum",
    title: "EV Charging Station Optimization",
    subtitle: "Quantum Computing × Infrastructure",
    description:
      "Designed a hybrid quantum-classical optimization model for efficient EV charging infrastructure planning. Implemented a hybrid genetic algorithm using Python and IBM Qiskit, optimizing station placement based on demand density. Validated scalability through simulations, outperforming classical baselines.",
    tags: ["Python", "IBM Qiskit", "Quantum Computing", "Optimization", "Genetic Algorithms"],
    github: "https://github.com/Abhi-Muvva/EVCP_HGQA",
    featured: true,
    color: "#00d9bb",
    year: "2024",
  },
  {
    id: "ar-nav",
    title: "AR Campus Navigation System",
    subtitle: "Augmented Reality × Pathfinding",
    description:
      "Developed an AR-based navigation system with real-time pathfinding for large campuses. Built with Unity, C#, and Google Cloud APIs. Reduced average navigation time by 30% through optimized route computation and seamless indoor-outdoor transitions.",
    tags: ["Unity", "C#", "Google Cloud", "AR", "Pathfinding"],
    github: null,
    featured: true,
    color: "#7c3aed",
    year: "2024",
  },
  {
    id: "seniors",
    title: "Senior Citizens Tech Platform",
    subtitle: "Full-Stack × Accessibility",
    description:
      "Designed a user-centric platform simplifying technology and government resources for senior citizens. Built with React and JavaScript, featuring tutorials on digital transactions, messaging apps, translated documents, and government scheme information.",
    tags: ["React", "JavaScript", "Accessibility", "Full-Stack"],
    github: "https://github.com/mk-1011/Seniors_website",
    featured: false,
    color: "#f59e0b",
    year: "Fall 2023",
  },
  {
    id: "event-mgmt",
    title: "Event Management Platform",
    subtitle: "Backend × Scheduling",
    description:
      "Built a robust backend for a university event platform streamlining scheduling and participation. Python, Flask, and SQLite with conflict detection algorithms preventing scheduling overlaps for event-hosting clubs.",
    tags: ["Python", "Flask", "SQLite", "Conflict Detection", "APIs"],
    github: null,
    featured: false,
    color: "#22d3ee",
    year: "Spring 2023",
  },
]

export const skills = {
  Languages: [
    { name: "Python", level: 95 },
    { name: "Java", level: 90 },
    { name: "JavaScript", level: 80 },
    { name: "TypeScript", level: 75 },
    { name: "C / C++", level: 70 },
    { name: "SQL", level: 85 },
    { name: "Swift", level: 55 },
  ],
  "AI / ML": [
    { name: "LangChain", level: 90 },
    { name: "LangGraph", level: 88 },
    { name: "PyTorch", level: 75 },
    { name: "TensorFlow", level: 70 },
    { name: "Scikit-learn", level: 80 },
    { name: "NumPy / Pandas", level: 85 },
    { name: "IBM Qiskit", level: 60 },
  ],
  Frameworks: [
    { name: "Spring Boot", level: 88 },
    { name: "FastAPI", level: 85 },
    { name: "React", level: 80 },
    { name: "Next.js", level: 75 },
    { name: "Django", level: 78 },
    { name: "Flask", level: 80 },
  ],
  "Databases & Cloud": [
    { name: "Neo4j", level: 85 },
    { name: "PostgreSQL", level: 82 },
    { name: "AWS", level: 72 },
    { name: "Google Cloud", level: 70 },
    { name: "Docker", level: 78 },
    { name: "Git", level: 90 },
  ],
}

export const certifications = [
  {
    name: "Accelerated CS Fundamentals",
    issuer: "University of Illinois (Coursera)",
    color: "#00d9bb",
  },
  {
    name: "Mathematics for Machine Learning",
    issuer: "Imperial College London (Coursera)",
    color: "#7c3aed",
  },
]

export const interests = {
  anime: {
    title: "Anime",
    emoji: "⛩",
    accent: "#d4d4d4",
    tagline: "Stories that move worlds",
    description:
      "Anime taught me that storytelling can be boundless. From the raw energy of Naruto and Attack on Titan to the emotional depth of Frieren — each series is its own universe. I love how anime explores emotions and ethics that live-action rarely dares to touch.",
    favorites: [
      { title: "Naruto", genre: "Action / Coming of Age" },
      { title: "Jujutsu Kaisen", genre: "Dark Fantasy / Action" },
      { title: "Demon Slayer", genre: "Action / Adventure" },
      { title: "Frieren", genre: "Fantasy / Slice of Life" },
      { title: "Attack on Titan", genre: "Action / Drama" },
    ],
  },
  harrypotter: {
    title: "Harry Potter",
    emoji: "⚡",
    accent: "#c0c0c0",
    tagline: "Where logic meets magic",
    description:
      "Harry Potter shaped the way I think about resilience, loyalty, and the power of knowledge. The wizarding world rewired my imagination — from the moral complexity of Snape to the intricate lore of Hogwarts. I still get shivers at the Deathly Hallows. Gryffindor at heart.",
    house: "Gryffindor",
    spells: [
      { name: "Lumos",               color: "#ffd700", description: "Illuminates the wand tip"         },
      { name: "Expecto Patronum",    color: "#a5b4fc", description: "Summons your silver guardian"     },
      { name: "Wingardium Leviosa",  color: "#60a5fa", description: "Levitates objects at will"        },
      { name: "Expelliarmus",        color: "#f87171", description: "Disarms your opponent"            },
      { name: "Alohomora",           color: "#fbbf24", description: "Unlocks any door or lock"        },
      { name: "Avada Kedavra",       color: "#4ade80", description: "The unforgivable killing curse"   },
    ],
  },
  pets: {
    title: "Pets & Animals",
    emoji: "🐾",
    accent: "#aaaaaa",
    tagline: "Unconditional, always",
    description:
      "Animals are the most honest beings on the planet. I grew up around dogs and have a deep love for all animals — from the loyalty of dogs to the mysterious independence of cats. If I could have a farm someday, I absolutely would.",
    animals: ["🐶 Dogs", "🐱 Cats", "🐦 Birds", "🐠 Fish"],
  },
  nature: {
    title: "Nature",
    emoji: "🌿",
    accent: "#909090",
    tagline: "The original algorithm",
    description:
      "Nature has always been my reset button. There's something deeply grounding about forests, mountains, and open skies — they put things in perspective faster than anything else. Long walks, sunrise views, and the sound of rain are my version of defragging.",
    loves: ["Mountain treks", "Sunrise watching", "Rainy days", "Quiet forests", "Star gazing"],
  },
  chess: {
    title: "Chess",
    emoji: "♟",
    accent: "#787878",
    tagline: "Every move is a conversation",
    description:
      "Chess is the purest test of long-term thinking. It mirrors software design — you plan several moves ahead, adapt to surprises, and sometimes sacrifice short-term for long-term gain. I'm a tactical player who loves aggressive openings.",
    style: "Aggressive openings, tactical middlegames, loves the Sicilian Defense as Black.",
  },
}
