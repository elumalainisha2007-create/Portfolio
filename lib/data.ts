// ============================================================
// lib/data.ts  –  All portfolio content for Nisha Elumalaiyan
// ============================================================
// 🔗 SOCIAL LINKS — Replace placeholder URLs with real ones
// ============================================================

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME", // 🔗 REPLACE: Your LinkedIn profile URL
  github: "https://github.com/YOUR_GITHUB_USERNAME",              // 🔗 REPLACE: Your GitHub profile URL
  leetcode: "https://leetcode.com/YOUR_LEETCODE_USERNAME",        // 🔗 REPLACE: Your LeetCode profile URL
  email: "mailto:YOUR_EMAIL@gmail.com",                           // 🔗 REPLACE: Your email address
};

// ============================================================
// Personal Info
// ============================================================
export const PERSONAL_INFO = {
  name: "Nisha Elumalaiyan",
  shortName: "Nisha",
  title: "UI/UX Designer & Data Analyst",
  tagline: "Designing meaningful user experiences through creativity, research, and data-driven decisions.",
  intro:
    "I create intuitive digital experiences backed by user research and data-driven insights — turning complex problems into elegant, human-centered solutions.",
  location: "Tamil Nadu, India",
  resumePath: "/Nisha_Resume.pdf",
};

// ============================================================
// Skills
// ============================================================
export const SKILL_GROUPS = [
  {
    category: "UI/UX Design",
    emoji: "🎨",
    color: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-500/30",
    glow: "shadow-purple-500/20",
    skills: [
      { name: "Figma", icon: "figma" },
      { name: "User Research", icon: "users" },
      { name: "Wireframing", icon: "layout" },
      { name: "Prototyping", icon: "zap" },
      { name: "Design Systems", icon: "grid" },
      { name: "Usability Testing", icon: "check-circle" },
    ],
  },
  {
    category: "Data Analytics",
    emoji: "📊",
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/30",
    glow: "shadow-blue-500/20",
    skills: [
      { name: "Power BI", icon: "bar-chart" },
      { name: "Data Visualization", icon: "pie-chart" },
      { name: "Dashboard Design", icon: "monitor" },
      { name: "KPI Analysis", icon: "trending-up" },
      { name: "Data Cleaning", icon: "filter" },
      { name: "Excel", icon: "table" },
    ],
  },
  {
    category: "Supporting Skills",
    emoji: "💻",
    color: "from-pink-500/20 to-orange-500/20",
    border: "border-pink-500/30",
    glow: "shadow-pink-500/20",
    skills: [
      { name: "FlutterFlow", icon: "smartphone" },
      { name: "Java", icon: "code" },
      { name: "Python", icon: "terminal" },
      { name: "SQL", icon: "database" },
      { name: "Canva", icon: "pen-tool" },
    ],
  },
];

// ============================================================
// Projects
// ============================================================
export const PROJECTS = [
  {
    id: 1,
    title: "CampusConnect",
    subtitle: "Mobile App — UI/UX + FlutterFlow",
    description:
      "A student collaboration platform that centralizes academic resources, event discovery, and peer networking into one beautifully designed mobile experience.",
    problem: "Students struggled to find academic resources and connect with peers across departments.",
    solution: "Designed an intuitive mobile app with smart search, real-time feeds, and community spaces.",
    tools: ["Figma", "FlutterFlow", "Firebase"],
    results: ["40% faster resource discovery", "300+ beta users", "4.8/5 usability score"],
    image: "/images/project-campusconnect.png",
    color: "from-purple-600 to-pink-600",
    size: "large",
    demoUrl: "#", // 🔗 REPLACE: Live demo URL
    caseStudyUrl: "#", // 🔗 REPLACE: Case study URL
    githubUrl: "#", // 🔗 REPLACE: GitHub repository URL
  },
  {
    id: 2,
    title: "HR Analytics Dashboard",
    subtitle: "Power BI — Data Visualization",
    description:
      "An interactive HR analytics dashboard delivering real-time insights on employee attrition, headcount trends, and department performance for leadership teams.",
    problem: "HR leaders lacked a unified view of workforce data — decisions were slow and reactive.",
    solution: "Built an interactive Power BI dashboard with drill-through KPIs, attrition heatmaps, and trend forecasts.",
    tools: ["Power BI", "DAX", "Excel", "SQL"],
    results: ["60% faster reporting", "Identified 3 high-risk attrition segments", "Adopted by 2 departments"],
    image: "/images/project-hranalytics.png",
    color: "from-blue-600 to-cyan-600",
    size: "medium",
    demoUrl: "#", // 🔗 REPLACE: Live demo URL
    caseStudyUrl: "#", // 🔗 REPLACE: Case study URL
    githubUrl: "#", // 🔗 REPLACE: GitHub repository URL
  },
  {
    id: 3,
    title: "E-Commerce UX Redesign",
    subtitle: "UX Case Study — End-to-End",
    description:
      "A full UX redesign of an e-commerce platform — from research and persona creation through wireframing, prototyping, and usability testing.",
    problem: "High cart abandonment rates and poor discoverability were costing the business significant revenue.",
    solution: "Conducted 12 user interviews, identified 6 critical pain points, and redesigned the purchase flow.",
    tools: ["Figma", "Maze", "Hotjar", "FigJam"],
    results: ["28% drop in cart abandonment", "22% increase in session duration", "Prototype tested with 15 users"],
    image: "/images/project-ecommerce.png",
    color: "from-pink-600 to-rose-600",
    size: "medium",
    demoUrl: "#", // 🔗 REPLACE: Live demo URL
    caseStudyUrl: "#", // 🔗 REPLACE: Case study URL
    githubUrl: "#", // 🔗 REPLACE: GitHub repository URL
  },
  {
    id: 4,
    title: "Data Insight Dashboard",
    subtitle: "Python + SQL + Power BI",
    description:
      "An end-to-end data pipeline project — extracting raw business data, cleaning it with Python, querying with SQL, and visualizing actionable insights in Power BI.",
    problem: "Siloed data across multiple sources made it impossible to see the complete business picture.",
    solution: "Built an automated ETL pipeline with Python scripts, SQL queries, and a Power BI reporting layer.",
    tools: ["Python", "SQL", "Power BI", "Pandas"],
    results: ["Automated 8 hours of manual work weekly", "Real-time data refresh", "Executive-ready dashboards"],
    image: "/images/project-datainsight.png",
    color: "from-cyan-600 to-teal-600",
    size: "small",
    demoUrl: "#", // 🔗 REPLACE: Live demo URL
    caseStudyUrl: "#", // 🔗 REPLACE: Case study URL
    githubUrl: "#", // 🔗 REPLACE: GitHub repository URL
  },
];

// ============================================================
// Experience Timeline
// ============================================================
export const EXPERIENCE = [
  {
    id: 1,
    role: "UI/UX Design Intern",
    company: "Design Studio",
    period: "2024",
    duration: "3 months",
    type: "internship",
    color: "purple",
    description:
      "Designed user flows, wireframes, and interactive prototypes for multiple client projects. Collaborated with developers to ensure pixel-perfect implementation.",
    highlights: [
      "Designed 15+ screens for a fintech mobile app",
      "Conducted 8 user research sessions",
      "Reduced design handoff time by 30% with a component library",
    ],
    tools: ["Figma", "FigJam", "Notion", "Zeplin"],
  },
  {
    id: 2,
    role: "Power BI Intern",
    company: "Analytics Firm",
    period: "2024",
    duration: "2 months",
    type: "internship",
    color: "blue",
    description:
      "Developed interactive business intelligence dashboards for client reporting. Transformed raw datasets into compelling visual stories for executive stakeholders.",
    highlights: [
      "Built 5 production-ready dashboards",
      "Automated monthly reports saving 10+ hours",
      "Presented insights to C-level stakeholders",
    ],
    tools: ["Power BI", "DAX", "SQL", "Excel"],
  },
  {
    id: 3,
    role: "Graphic Design Intern",
    company: "Creative Agency",
    period: "2023",
    duration: "2 months",
    type: "internship",
    color: "pink",
    description:
      "Created visual brand assets, social media content, and marketing collateral for multiple brand campaigns. Developed a consistent visual language across platforms.",
    highlights: [
      "Produced 50+ brand assets",
      "Social media content reaching 10K+ impressions",
      "Developed 2 complete brand identity kits",
    ],
    tools: ["Canva", "Adobe Illustrator", "Photoshop"],
  },
];

// ============================================================
// Education
// ============================================================
export const EDUCATION = [
  {
    degree: "B.E. Computer Science & Engineering",
    institution: "Anna University",
    period: "2022 – 2026",
    description:
      "Focused on software engineering, data structures, database management, and human-computer interaction. Active participant in technical events and hackathons.",
    gpa: "Strong academic standing",
    color: "purple",
  },
  {
    degree: "HSC (Higher Secondary)",
    institution: "State Board School",
    period: "2020 – 2022",
    description: "Completed higher secondary education with a focus on Mathematics, Physics, and Computer Science.",
    gpa: "Distinction",
    color: "pink",
  },
];

// ============================================================
// Certifications
// ============================================================
export const CERTIFICATIONS = [
  {
    title: "Microsoft Azure DP-900",
    subtitle: "Data Fundamentals",
    issuer: "Microsoft",
    year: "2024",
    color: "from-blue-500 to-cyan-500",
    icon: "☁️",
    badge: "azure",
  },
  {
    title: "IBM Enterprise Design Thinking",
    subtitle: "Practitioner",
    issuer: "IBM",
    year: "2024",
    color: "from-blue-600 to-blue-400",
    icon: "💡",
    badge: "ibm",
  },
  {
    title: "Oracle Cloud Foundations",
    subtitle: "Associate",
    issuer: "Oracle",
    year: "2023",
    color: "from-orange-500 to-red-500",
    icon: "🏛️",
    badge: "oracle",
  },
  {
    title: "Introduction to AI",
    subtitle: "Artificial Intelligence",
    issuer: "LinkedIn Learning",
    year: "2024",
    color: "from-purple-500 to-pink-500",
    icon: "🤖",
    badge: "linkedin",
  },
];

// ============================================================
// Achievements
// ============================================================
export const ACHIEVEMENTS = [
  {
    title: "Gold Medal",
    subtitle: "Badminton — College Level",
    description: "Won the gold medal in the college-level badminton championship.",
    icon: "🥇",
    color: "from-yellow-500 to-orange-500",
    stat: "1st Place",
  },
  {
    title: "Anna University Tournament",
    subtitle: "Badminton Participant",
    description: "Represented the college at the Anna University inter-college badminton tournament.",
    icon: "🏸",
    color: "from-green-500 to-emerald-500",
    stat: "University Level",
  },
  {
    title: "National Hackathon",
    subtitle: "2× Participant",
    description: "Participated in two national-level hackathons, developing innovative tech solutions under 24-hour constraints.",
    icon: "💻",
    color: "from-purple-500 to-pink-500",
    stat: "2× National",
  },
  {
    title: "Technical Certifications",
    subtitle: "Industry Recognized",
    description: "Earned 4+ certifications from Microsoft, IBM, Oracle, and LinkedIn Learning.",
    icon: "🎖",
    color: "from-blue-500 to-cyan-500",
    stat: "4+ Certs",
  },
];

// ============================================================
// Analytics Stats (for the Analytics Dashboard section)
// ============================================================
export const ANALYTICS_STATS = [
  { label: "Projects Delivered", value: 10, suffix: "+", color: "text-purple-400" },
  { label: "Users Researched", value: 50, suffix: "+", color: "text-pink-400" },
  { label: "Dashboards Built", value: 8, suffix: "", color: "text-blue-400" },
  { label: "Certifications", value: 4, suffix: "+", color: "text-cyan-400" },
];

// ============================================================
// Design Process Steps
// ============================================================
export const DESIGN_PROCESS = [
  {
    step: 1,
    title: "Research",
    icon: "🔍",
    description: "Deeply understand the user's world, business context, and competitive landscape through interviews, surveys, and desk research.",
    color: "from-purple-600 to-purple-400",
  },
  {
    step: 2,
    title: "Empathize",
    icon: "💜",
    description: "Build personas, empathy maps, and journey maps that capture real user emotions, motivations, and pain points.",
    color: "from-pink-600 to-pink-400",
  },
  {
    step: 3,
    title: "Wireframe",
    icon: "✏️",
    description: "Translate insights into low-fidelity sketches and structured wireframes that define layout, hierarchy, and flow.",
    color: "from-blue-600 to-blue-400",
  },
  {
    step: 4,
    title: "Prototype",
    icon: "⚡",
    description: "Build high-fidelity, interactive prototypes in Figma that bring the design to life for stakeholder review and testing.",
    color: "from-cyan-600 to-cyan-400",
  },
  {
    step: 5,
    title: "Test",
    icon: "🧪",
    description: "Run moderated usability sessions, gather qualitative and quantitative feedback, and identify friction points.",
    color: "from-teal-600 to-teal-400",
  },
  {
    step: 6,
    title: "Improve",
    icon: "🚀",
    description: "Iterate rapidly based on testing insights. Refine, polish, and hand off pixel-perfect designs to engineering.",
    color: "from-emerald-600 to-emerald-400",
  },
];

// ============================================================
// Navigation Links
// ============================================================
export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Analytics", href: "#analytics" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
