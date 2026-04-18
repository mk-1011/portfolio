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
    period: "Aug 2025 – May 2027",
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
    github: null,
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
    accent: "#e879f9",
    tagline: "Stories that move worlds",
    description:
      "Anime taught me that storytelling can be boundless. From the philosophical depth of Death Note and Monster to the raw energy of Attack on Titan — each series is its own universe. I love how anime explores emotions and ethics that live-action rarely dares to touch.",
    favorites: [
      { title: "Death Note", genre: "Psychological Thriller" },
      { title: "Attack on Titan", genre: "Action / Drama" },
      { title: "Fullmetal Alchemist: Brotherhood", genre: "Adventure / Philosophical" },
      { title: "Monster", genre: "Psychological / Mystery" },
      { title: "Steins;Gate", genre: "Sci-Fi / Time Travel" },
      { title: "Violet Evergarden", genre: "Drama / Emotional" },
    ],
  },
  f1: {
    title: "Formula 1",
    emoji: "🏎",
    accent: "#ef4444",
    tagline: "200mph + strategy + rain = perfection",
    description:
      "F1 is chess at 300 km/h. The engineering, the strategy calls, the tire games — it's as much a battle of minds as it is machines. I live for wet race chaos and underdog victories. Ferrari fan, though my heart breaks for it every season.",
    facts: [
      "Favorite driver: Carlos Sainz",
      "Favorite circuit: Suzuka",
      "Best race watched: 2021 Abu Dhabi (controversial but unforgettable)",
      "Team: Ferrari 🐴",
    ],
  },
  cars: {
    title: "Cars",
    emoji: "🚗",
    accent: "#f97316",
    tagline: "Engineering as art",
    description:
      "Cars aren't just transport — they're a fusion of mechanical engineering, aerodynamics, and design philosophy. I'm drawn to the story every vehicle tells: the precision of a Porsche, the soul of an old-school muscle car, the statement of a Lambo.",
    favorites: ["Porsche 911 GT3", "Ferrari SF90", "Lamborghini Huracán", "Toyota Supra MK4"],
  },
  pets: {
    title: "Pets & Animals",
    emoji: "🐾",
    accent: "#fb923c",
    tagline: "Unconditional, always",
    description:
      "Animals are the most honest beings on the planet. I grew up around dogs and have a deep love for all animals — from the loyalty of dogs to the mysterious independence of cats. If I could have a farm someday, I absolutely would.",
    animals: ["🐶 Dogs", "🐱 Cats", "🐦 Birds", "🐠 Fish"],
  },
  nature: {
    title: "Nature",
    emoji: "🌿",
    accent: "#4ade80",
    tagline: "The original algorithm",
    description:
      "Nature has always been my reset button. There's something deeply grounding about forests, mountains, and open skies — they put things in perspective faster than anything else. Long walks, sunrise views, and the sound of rain are my version of defragging.",
    loves: ["Mountain treks", "Sunrise watching", "Rainy days", "Quiet forests", "Star gazing"],
  },
  chess: {
    title: "Chess",
    emoji: "♟",
    accent: "#a3a3a3",
    tagline: "Every move is a conversation",
    description:
      "Chess is the purest test of long-term thinking. It mirrors software design — you plan several moves ahead, adapt to surprises, and sometimes sacrifice short-term for long-term gain. I'm a tactical player who loves aggressive openings.",
    style: "Aggressive openings, tactical middlegames, loves the Sicilian Defense as Black.",
  },
}
