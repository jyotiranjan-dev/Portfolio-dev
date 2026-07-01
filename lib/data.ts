export const profile = {
  name: "Alex Rivera",
  title: "AI/ML Developer • Full Stack Developer",
  bio: "I build things that think and things that ship. From transformer models trained from scratch to production web apps used by real people — I like owning the whole stack, from the training loop to the pixel grid.",
  shortBio:
    "I design and ship full-stack products and AI-integrated tools — equally comfortable in a Jupyter notebook and a component tree.",
  location: "Bengaluru, India",
  email: "hello@alexrivera.dev",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/in/",
    telegram: "https://t.me/",
    email: "mailto:hello@alexrivera.dev",
  },
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { label: "Years building", value: "5+" },
  { label: "Shipped projects", value: "30+" },
  { label: "Models trained", value: "12" },
  { label: "Cups of coffee", value: "∞" },
];

export const funFacts = [
  "Trained a GPT-style transformer from scratch, tokenizer to Gradio demo.",
  "Once debugged a race condition at 3am fueled by cold brew and spite.",
  "Believes dark mode is a basic human right.",
  "Keeps a running doc of 'god prompts' for every AI coding tool I use.",
];

export const education = [
  {
    school: "Indian Institute of Information Technology",
    degree: "B.Tech, Computer Science & Engineering",
    period: "2019 – 2023",
  },
];

export const skillGroups = [
  {
    category: "Programming Languages",
    color: "yellow",
    skills: [
      { name: "TypeScript", level: 90 },
      { name: "Python", level: 92 },
      { name: "JavaScript", level: 95 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    category: "Frontend",
    color: "blue",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Framer Motion", level: 80 },
      { name: "Redux / Zustand", level: 75 },
    ],
  },
  {
    category: "Backend",
    color: "coral",
    skills: [
      { name: "Node.js / Express", level: 90 },
      { name: "REST & GraphQL APIs", level: 85 },
      { name: "Socket.IO", level: 82 },
      { name: "Prisma / ORM", level: 80 },
    ],
  },
  {
    category: "AI & ML",
    color: "lime",
    skills: [
      { name: "PyTorch", level: 85 },
      { name: "LLM / Prompt Engineering", level: 92 },
      { name: "Transformers", level: 78 },
      { name: "LangChain / RAG", level: 80 },
    ],
  },
  {
    category: "Databases",
    color: "orange",
    skills: [
      { name: "PostgreSQL", level: 88 },
      { name: "MongoDB", level: 78 },
      { name: "Redis", level: 70 },
    ],
  },
  {
    category: "Cloud",
    color: "yellow",
    skills: [
      { name: "AWS (EC2, S3, Lambda)", level: 78 },
      { name: "Vercel", level: 90 },
      { name: "Docker", level: 80 },
    ],
  },
  {
    category: "Tools",
    color: "blue",
    skills: [
      { name: "Git / GitHub", level: 92 },
      { name: "Cursor / Claude Code", level: 88 },
      { name: "Figma", level: 70 },
    ],
  },
];

export const projects = [
  {
    title: "Nova Chat",
    description:
      "Real-time chat app with WebSocket presence, reactions, read receipts, and optimistic UI on a Postgres/Prisma backend.",
    tech: ["Next.js", "Socket.IO", "PostgreSQL", "Prisma", "Cloudinary"],
    thumbnail:
      "https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/",
    demo: "https://example.com/",
  },
  {
    title: "tiny-gpt",
    description:
      "A GPT-style transformer built from scratch in PyTorch — tokenizer, attention, training loop, and a Gradio interface.",
    tech: ["Python", "PyTorch", "Gradio"],
    thumbnail:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/",
    demo: "https://example.com/",
  },
  {
    title: "Zyrosic Content Assistant",
    description:
      "Multi-trigger n8n workflow with intent classification, AI content generation, and automated LinkedIn publishing.",
    tech: ["n8n", "OpenAI API", "Automation"],
    thumbnail:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/",
    demo: "https://example.com/",
  },
  {
    title: "OMM Hospital Booking",
    description:
      "Appointment booking system with per-specialty slots, IST-aware scheduling, admin dashboard, and a voice AI receptionist.",
    tech: ["Node.js", "Express", "PostgreSQL", "Chart.js"],
    thumbnail:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/",
    demo: "https://example.com/",
  },
  {
    title: "Ruixen Moon AI Chat",
    description:
      "Multi-model AI chat frontend streaming responses over SSE from NVIDIA NIM API endpoints.",
    tech: ["React", "SSE", "NVIDIA NIM"],
    thumbnail:
      "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/",
    demo: "https://example.com/",
  },
  {
    title: "CodeShare",
    description:
      "Code-sharing platform with auto-generated repository URLs and syntax-highlighted snippet views.",
    tech: ["Next.js", "PostgreSQL"],
    thumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/",
    demo: "https://example.com/",
  },
];

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Freelance / Independent",
    duration: "2023 — Present",
    description:
      "Design and build production web apps and AI-integrated tools for clients — from dark glassmorphism SaaS UIs to automation workflows and backend systems.",
  },
  {
    role: "AI Tooling Contributor",
    company: "Open Source",
    duration: "2022 — Present",
    description:
      "Built prompt-engineering assets and god-prompt systems for AI coding tools (Cursor, Lovable, v0), plus a from-scratch transformer implementation for learning.",
  },
  {
    role: "Software Engineering Intern",
    company: "Tech Startup",
    duration: "2022",
    description:
      "Worked across the stack on a Node.js/React product, shipping features end-to-end and improving API response times by 40%.",
  },
];

export const certificates = [
  {
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    url: "https://example.com/",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    image:
      "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=800&auto=format&fit=crop",
    url: "https://example.com/",
  },
  {
    title: "Full Stack Open",
    issuer: "University of Helsinki",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
    url: "https://example.com/",
  },
];
