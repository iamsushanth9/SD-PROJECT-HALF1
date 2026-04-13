// Placeholder API service — structure ready for backend integration
const API_BASE = "/api";

export const api = {
  // Auth
  login: async (email: string, password: string) => {
    console.log("API: login", { email, password });
    return { id: "1", name: "Alex Demo", email, role: "founder" as const };
  },

  signup: async (data: { name: string; email: string; password: string; role: string }) => {
    console.log("API: signup", data);
    return { id: "1", ...data };
  },

  // Projects
  getProjects: async () => {
    return mockProjects;
  },

  getProject: async (id: string) => {
    return mockProjects.find((p) => p.id === id) || mockProjects[0];
  },

  createProject: async (data: Record<string, unknown>) => {
    console.log("API: createProject", data);
    return { id: Date.now().toString(), ...data };
  },

  // Investments
  getInvestments: async () => {
    return mockInvestments;
  },

  // Messages
  getMessages: async () => {
    return mockMessages;
  },
};

export const mockProjects = [
  {
    id: "1",
    title: "EcoTrack AI",
    founder: "Sarah Chen",
    description: "An AI-powered platform that helps businesses track and reduce their carbon footprint using real-time data analytics and machine learning predictions.",
    skills: ["React", "Python", "TensorFlow", "AWS"],
    fundingPercent: 72,
    stage: "MVP",
    category: "CleanTech",
    fundingTarget: "$500K",
    fundingRaised: "$360K",
    contributors: 8,
    problem: "Businesses lack real-time visibility into their carbon emissions across supply chains.",
    solution: "AI-powered monitoring platform with predictive analytics for carbon reduction strategies.",
    market: "The global carbon management market is expected to reach $12.2B by 2027.",
    techStack: ["React", "Python", "TensorFlow", "PostgreSQL", "AWS"],
    team: [
      { name: "Sarah Chen", role: "Founder & CEO", avatar: "SC" },
      { name: "James Park", role: "CTO", avatar: "JP" },
      { name: "Maria Garcia", role: "ML Engineer", avatar: "MG" },
    ],
    investors: [
      { name: "Green Ventures", amount: "$200K", date: "2025-12-01" },
      { name: "Tech Angels", amount: "$160K", date: "2026-01-15" },
    ],
  },
  {
    id: "2",
    title: "HealthSync",
    founder: "Dr. Michael Torres",
    description: "Decentralized health records platform enabling secure data sharing between patients, doctors, and institutions using blockchain technology.",
    skills: ["Solidity", "React", "Node.js", "IPFS"],
    fundingPercent: 45,
    stage: "Prototype",
    category: "HealthTech",
    fundingTarget: "$750K",
    fundingRaised: "$337K",
    contributors: 5,
    problem: "Patient health records are siloed across institutions, causing delays in critical care.",
    solution: "Blockchain-based health records with patient-controlled access and interoperability.",
    market: "Digital health market projected at $550B by 2028.",
    techStack: ["Solidity", "React", "Node.js", "IPFS", "Ethereum"],
    team: [
      { name: "Dr. Michael Torres", role: "Founder", avatar: "MT" },
      { name: "Aisha Patel", role: "Blockchain Dev", avatar: "AP" },
    ],
    investors: [
      { name: "Health Capital", amount: "$337K", date: "2026-02-01" },
    ],
  },
  {
    id: "3",
    title: "EduVerse",
    founder: "Lisa Wang",
    description: "Immersive VR learning platform for K-12 students that makes complex subjects tangible through interactive 3D experiences.",
    skills: ["Unity", "C#", "React", "WebXR"],
    fundingPercent: 28,
    stage: "Idea",
    category: "EdTech",
    fundingTarget: "$300K",
    fundingRaised: "$84K",
    contributors: 3,
    problem: "Traditional teaching methods fail to engage digital-native students in STEM subjects.",
    solution: "VR-based learning environments with adaptive difficulty and real-time collaboration.",
    market: "Global EdTech market expected to reach $404B by 2025.",
    techStack: ["Unity", "C#", "React", "WebXR", "Firebase"],
    team: [
      { name: "Lisa Wang", role: "Founder", avatar: "LW" },
    ],
    investors: [],
  },
  {
    id: "4",
    title: "FinFlow",
    founder: "Robert Kim",
    description: "AI-powered personal finance assistant that automates budgeting, investment recommendations, and financial planning for millennials.",
    skills: ["React Native", "Python", "FastAPI", "PostgreSQL"],
    fundingPercent: 90,
    stage: "MVP",
    category: "FinTech",
    fundingTarget: "$400K",
    fundingRaised: "$360K",
    contributors: 12,
    problem: "Young professionals struggle with financial planning due to complexity and lack of guidance.",
    solution: "AI-driven financial assistant with personalized recommendations and automated savings.",
    market: "Personal finance software market growing at 6.2% CAGR, reaching $1.5B by 2027.",
    techStack: ["React Native", "Python", "FastAPI", "PostgreSQL", "Stripe"],
    team: [
      { name: "Robert Kim", role: "Founder & CEO", avatar: "RK" },
      { name: "Emily Zhang", role: "Lead Developer", avatar: "EZ" },
      { name: "David Brown", role: "Data Scientist", avatar: "DB" },
    ],
    investors: [
      { name: "Fintech Fund", amount: "$200K", date: "2025-11-01" },
      { name: "Angel Group A", amount: "$100K", date: "2025-12-15" },
      { name: "Seed Capital", amount: "$60K", date: "2026-01-20" },
    ],
  },
  {
    id: "5",
    title: "AgriBot",
    founder: "Priya Sharma",
    description: "Autonomous drone fleet for precision agriculture — monitoring crop health, optimizing irrigation, and detecting diseases early.",
    skills: ["Python", "ROS", "Computer Vision", "IoT"],
    fundingPercent: 55,
    stage: "Prototype",
    category: "AgriTech",
    fundingTarget: "$600K",
    fundingRaised: "$330K",
    contributors: 6,
    problem: "Small-scale farmers lose 30% of yields due to late disease detection and inefficient watering.",
    solution: "Drone-based monitoring with AI-powered disease detection and precision irrigation control.",
    market: "Precision agriculture market expected to reach $16.35B by 2028.",
    techStack: ["Python", "ROS", "TensorFlow", "IoT", "React"],
    team: [
      { name: "Priya Sharma", role: "Founder", avatar: "PS" },
      { name: "Tom Nguyen", role: "Robotics Engineer", avatar: "TN" },
    ],
    investors: [
      { name: "AgriVentures", amount: "$330K", date: "2026-01-10" },
    ],
  },
  {
    id: "6",
    title: "LegalMind",
    founder: "Jordan Taylor",
    description: "AI-powered legal document analysis and contract review platform for small businesses and freelancers.",
    skills: ["NLP", "Python", "React", "Elasticsearch"],
    fundingPercent: 15,
    stage: "Idea",
    category: "LegalTech",
    fundingTarget: "$250K",
    fundingRaised: "$37.5K",
    contributors: 2,
    problem: "Small businesses spend thousands on legal review for standard contracts.",
    solution: "NLP-based contract analysis with risk highlighting and plain-language summaries.",
    market: "Legal tech market projected at $25.17B by 2025.",
    techStack: ["Python", "NLP", "React", "Elasticsearch", "Docker"],
    team: [
      { name: "Jordan Taylor", role: "Founder", avatar: "JT" },
    ],
    investors: [],
  },
];

export const mockInvestments = [
  { project: "EcoTrack AI", amount: "$50,000", date: "2026-01-15", status: "Active", returnEstimate: "+12%" },
  { project: "FinFlow", amount: "$25,000", date: "2025-12-01", status: "Active", returnEstimate: "+8%" },
  { project: "AgriBot", amount: "$30,000", date: "2026-02-20", status: "Active", returnEstimate: "+15%" },
];

export const mockMessages = [
  { id: "1", sender: "Sarah Chen", text: "Hey, can we discuss the ML pipeline?", time: "10:30 AM", avatar: "SC" },
  { id: "2", sender: "James Park", text: "The new API endpoints are ready for testing", time: "11:15 AM", avatar: "JP" },
  { id: "3", sender: "Maria Garcia", text: "I've updated the model accuracy report", time: "2:45 PM", avatar: "MG" },
];

export const mockNotifications = [
  { id: "1", type: "contributor", message: "Aisha Patel applied to join HealthSync", time: "2 hours ago" },
  { id: "2", type: "investment", message: "Green Ventures invested $50K in EcoTrack AI", time: "5 hours ago" },
  { id: "3", type: "message", message: "New message from Sarah Chen in EcoTrack AI", time: "1 day ago" },
  { id: "4", type: "status", message: "FinFlow project status updated to MVP", time: "2 days ago" },
  { id: "5", type: "contributor", message: "Tom Nguyen joined AgriBot as Robotics Engineer", time: "3 days ago" },
];
