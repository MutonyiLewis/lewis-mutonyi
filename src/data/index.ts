export const personalInfo = {
  name: "Lewis Bwisa Mutonyi",
  title: "Full Stack Engineer · AI Specialist · Technology Consultant",
  tagline:
    "Building intelligent software, secure systems, and scalable businesses.",
  location: "Nairobi, Kenya",
  email: "mutonyilewis@gmail.com",
  phone: "+254 708 585 994",
  linkedin: "https://linkedin.com/in/lewis-sitati",
  github: "https://github.com/MutonyiLewis",
  whatsapp: "https://wa.me/254708585994",
  resumeUrl: "/lewis-mutonyi-resume.pdf",
  education: "BSc Computer Science / Informatics — Strathmore University",
};

export const metrics = [
  {
    value: 200000,
    suffix: "+",
    label: "Users on Digital Health Platform",
    icon: "users",
  },
  {
    value: 25,
    suffix: "%",
    label: "Efficiency Gained via AI Automation",
    icon: "trending",
  },
  {
    value: 85,
    suffix: "%",
    label: "ML Prediction Accuracy in Healthcare",
    icon: "brain",
  },
  {
    value: 99.9,
    suffix: "%",
    label: "Uptime on Production Systems",
    icon: "shield",
  },
  {
    value: 40,
    suffix: "%",
    label: "Website Performance Improvement",
    icon: "zap",
  },
  {
    value: 5,
    suffix: "x",
    label: "Faster Deployment Cycles Achieved",
    icon: "rocket",
  },
];

export const expertise = [
  {
    id: "fullstack",
    title: "Full Stack Engineering",
    description:
      "End-to-end web and enterprise application development from system design to deployment.",
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    color: "cyan",
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    description:
      "Predictive analytics, NLP, and custom ML pipelines that turn data into decisions.",
    tags: ["TensorFlow", "Scikit-learn", "Hugging Face", "Python"],
    color: "violet",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description:
      "Security assessments, compliance leadership, and infrastructure hardening.",
    tags: ["Pen Testing", "Network Security", "Compliance", "ISO 27001"],
    color: "emerald",
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    description:
      "Cloud-native architecture, CI/CD pipelines, and scalable containerized systems.",
    tags: ["Azure", "AWS", "Docker", "CI/CD"],
    color: "amber",
  },
];

export const skills = {
  frontend: [
    "React",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Next.js",
    "Redux",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "Django",
    "REST APIs",
    "GraphQL",
    "FastAPI",
    "Python",
  ],
  databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase"],
  aiml: [
    "TensorFlow",
    "Scikit-learn",
    "Pandas",
    "NumPy",
    "NLP",
    "Hugging Face",
    "PyTorch",
    "Jupyter",
  ],
  cloud: [
    "Microsoft Azure",
    "AWS",
    "Docker",
    "Kubernetes",
    "CI/CD",
    "GitHub Actions",
    "Nginx",
  ],
  cybersecurity: [
    "Network Security",
    "Penetration Testing",
    "Access Control",
    "OWASP",
    "Security Audits",
    "ISO 27001",
  ],
  mobile: ["React Native", "Android Development", "Firebase", "Expo"],
  iot: ["MQTT", "Bluetooth BLE", "NFC", "GSM", "Raspberry Pi", "Arduino"],
};

export const experiences = [
  {
    id: "ganl",
    company: "Global Access Networks LTD",
    role: "Project Systems Support & Cybersecurity Champion",
    period: "2023 – Present",
    location: "Nairobi, Kenya",
    type: "Full-time",
    description:
      "Led cybersecurity initiatives and built enterprise automation systems for a leading telecommunications company.",
    achievements: [
      "Developed AI-driven workforce scheduling automation, improving operational efficiency by 25%",
      "Designed and launched corporate website, improving web performance by 40%",
      "Led company-wide cybersecurity awareness and compliance program",
      "Conducted risk assessments and security audits across business units",
      "Produced technical documentation and system architecture blueprints",
    ],
    technologies: [
      "Python",
      "React",
      "Node.js",
      "Azure",
      "Cybersecurity Tools",
    ],
    color: "cyan",
  },
  {
    id: "em",
    company: "E&M Tech House",
    role: "Full Stack JavaScript Developer",
    period: "2022 – 2023",
    location: "Nairobi, Kenya",
    type: "Full-time",
    description:
      "Built and scaled TeleAfia, a digital health platform serving over 200,000 patients across East Africa.",
    achievements: [
      "Contributed to TeleAfia digital health platform serving 200,000+ users",
      "Reduced deployment cycles from 7 days to 2 days via Docker automation",
      "Achieved 99.9% uptime on critical production healthcare systems",
      "Implemented enterprise-grade security protocols and data protection measures",
      "Built RESTful APIs consumed by mobile and web clients",
    ],
    technologies: ["React", "Node.js", "Docker", "PostgreSQL", "TypeScript"],
    color: "violet",
  },
  {
    id: "gerrick",
    company: "Gerrick Technical & Hygiene",
    role: "Web Developer & IT Technician",
    period: "2021 – 2022",
    location: "Nairobi, Kenya",
    type: "Full-time",
    description:
      "Led digital transformation through website redesign, infrastructure upgrades, and technical training.",
    achievements: [
      "Redesigned company website, significantly improving UX and SEO",
      "Managed IT infrastructure including networks, servers, and workstations",
      "Trained 20+ staff on digital tools, productivity software, and security",
      "Optimized site performance by 40% through technical improvements",
    ],
    technologies: ["WordPress", "PHP", "MySQL", "Network Administration"],
    color: "emerald",
  },
  {
    id: "sru",
    company: "Strathmore University Research Centre",
    role: "ML Model Developer & API Engineer",
    period: "2021",
    location: "Nairobi, Kenya",
    type: "Research",
    description:
      "Developed machine learning models and APIs for healthcare research at one of East Africa's leading research institutions.",
    achievements: [
      "Built ML models for diabetes prediction achieving 85% accuracy",
      "Developed REST APIs integrating research data with clinical systems",
      "Collaborated with medical researchers to translate clinical requirements into ML specifications",
      "Published methodology documentation for reproducible research",
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "TensorFlow",
      "FastAPI",
      "PostgreSQL",
    ],
    color: "amber",
  },
];

export const projects = [
  {
    id: "teleafia",
    title: "TeleAfia Health Platform",
    category: "fullstack",
    categoryLabel: "Full Stack",
    description:
      "Digital health platform connecting patients with healthcare providers across East Africa, supporting telemedicine, health records, and appointment management.",
    problem:
      "Healthcare access in rural East Africa is limited by distance, cost, and provider scarcity.",
    solution:
      "Built a comprehensive telemedicine platform enabling remote consultations, digital health records, and automated appointment scheduling.",
    impact:
      "200,000+ active users, reduced patient wait times by 60%, expanded healthcare access to underserved regions.",
    technologies: [
      "React",
      "Node.js",
      "Docker",
      "PostgreSQL",
      "TypeScript",
      "Azure",
    ],
    github: "#",
    demo: "#",
    featured: true,
    color: "cyan",
  },
  {
    id: "diabetes-ml",
    title: "Diabetes Prediction Engine",
    category: "ai",
    categoryLabel: "AI / ML",
    description:
      "Machine learning system for early diabetes risk prediction using clinical biomarkers, enabling proactive healthcare interventions.",
    problem:
      "Late-stage diabetes diagnosis leads to preventable complications and higher treatment costs.",
    solution:
      "Trained ensemble ML models on anonymized patient data achieving 85% prediction accuracy with explainable AI outputs.",
    impact:
      "85% prediction accuracy, deployed in partnership with healthcare researchers, enabling earlier intervention for at-risk patients.",
    technologies: ["Python", "Scikit-learn", "TensorFlow", "Pandas", "FastAPI"],
    github: "#",
    demo: "#",
    featured: true,
    color: "violet",
  },
  {
    id: "workforce-ai",
    title: "AI Workforce Scheduler",
    category: "ai",
    categoryLabel: "AI / ML",
    description:
      "Intelligent scheduling automation that optimizes workforce allocation across shifts, departments, and skill sets using constraint satisfaction.",
    problem:
      "Manual workforce scheduling was error-prone, time-intensive, and led to overstaffing or gaps.",
    solution:
      "Built an AI system using optimization algorithms to auto-generate optimal schedules, integrating with existing HR systems.",
    impact:
      "25% efficiency improvement, eliminated scheduling conflicts, saved management 15+ hours per week.",
    technologies: ["Python", "React", "Node.js", "PostgreSQL", "Docker"],
    github: "#",
    demo: "#",
    featured: true,
    color: "emerald",
  },
  {
    id: "pet-feeder-iot",
    title: "Automatic IoT Pet Feeder",
    category: "iot",
    categoryLabel: "IoT",
    description:
      "Smart pet feeding system with remote control via mobile app, scheduled feeding, and health monitoring integrating Bluetooth and GSM.",
    problem:
      "Pet owners travelling or working long hours have no reliable way to manage feeding schedules remotely.",
    solution:
      "Designed embedded system with GSM remote control, Bluetooth local control, and a mobile app for scheduling and monitoring.",
    impact:
      "Deployed to 10+ pilot households, validated hardware-software integration architecture for future IoT ventures.",
    technologies: [
      "Arduino",
      "GSM Module",
      "Bluetooth BLE",
      "React Native",
      "MQTT",
    ],
    github: "#",
    demo: "#",
    featured: false,
    color: "amber",
  },
  {
    id: "security-audit",
    title: "Enterprise Security Framework",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity",
    description:
      "Comprehensive cybersecurity framework including risk assessment methodology, policy templates, and employee awareness training system.",
    problem:
      "Organizations lack structured approaches to security awareness and risk management.",
    solution:
      "Built end-to-end security program: automated risk assessment tools, compliance dashboards, and gamified training modules.",
    impact:
      "Deployed across 2 enterprises, achieved ISO 27001 alignment, zero critical incidents post-implementation.",
    technologies: [
      "Python",
      "React",
      "Network Security Tools",
      "Compliance Frameworks",
    ],
    github: "#",
    demo: "#",
    featured: false,
    color: "cyan",
  },
  {
    id: "recommendation",
    title: "Recommendation Engine",
    category: "ai",
    categoryLabel: "AI / ML",
    description:
      "Collaborative filtering recommendation system for personalized content and product suggestions, built for e-commerce scale.",
    problem:
      "Generic content delivery fails to engage users and results in poor conversion rates.",
    solution:
      "Implemented hybrid recommendation system combining collaborative and content-based filtering with real-time personalization.",
    impact:
      "35% improvement in click-through rate, 20% uplift in conversion in A/B testing.",
    technologies: ["Python", "Scikit-learn", "Redis", "FastAPI", "PostgreSQL"],
    github: "#",
    demo: "#",
    featured: false,
    color: "violet",
  },
];

export const services = [
  {
    id: "software",
    title: "Software Development",
    icon: "code",
    description:
      "Custom, scalable software engineered for performance and longevity.",
    items: [
      "Custom Web Applications",
      "SaaS Platforms",
      "Admin Dashboards",
      "Enterprise Systems",
      "API Development & Integration",
    ],
    color: "cyan",
    startingAt: "From $2,500",
  },
  {
    id: "web",
    title: "Website Design & Development",
    icon: "globe",
    description:
      "High-converting, performant websites that build trust and drive business.",
    items: [
      "Corporate & Business Websites",
      "Portfolio Websites",
      "Landing Pages",
      "E-commerce Stores",
    ],
    color: "violet",
    startingAt: "From $800",
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    icon: "brain",
    description:
      "Intelligent systems that automate decisions and unlock data's full value.",
    items: [
      "Predictive Analytics",
      "Recommendation Systems",
      "AI Integration into Products",
      "Data Analysis & Insights",
      "Custom AI Solutions",
    ],
    color: "emerald",
    startingAt: "From $3,000",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Consulting",
    icon: "shield",
    description:
      "Protect what you've built with enterprise-grade security practices.",
    items: [
      "Security Assessments & Audits",
      "Security Best Practices Review",
      "Awareness Training Programs",
      "Infrastructure Security Hardening",
    ],
    color: "amber",
    startingAt: "From $1,500",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    icon: "mobile",
    description:
      "Native-quality cross-platform apps built with modern tooling.",
    items: [
      "React Native Applications",
      "Android Native Development",
      "Firebase Integration",
      "App Store Deployment",
    ],
    color: "cyan",
    startingAt: "From $4,000",
  },
  {
    id: "consulting",
    title: "Technical Consulting",
    icon: "briefcase",
    description:
      "Strategic technology guidance to accelerate your digital transformation.",
    items: [
      "Digital Transformation Strategy",
      "System Architecture Review",
      "Technical Documentation",
      "Technology Roadmapping",
    ],
    color: "violet",
    startingAt: "From $150/hr",
  },
  {
    id: "branding",
    title: "Professional Branding",
    icon: "star",
    description:
      "Build the professional presence that opens doors before you knock.",
    items: [
      "LinkedIn Profile Optimization",
      "CV & Resume Redesign",
      "Personal Portfolio Creation",
      "Online Presence Strategy",
    ],
    color: "emerald",
    startingAt: "From $300",
  },
];

export const certifications = [
  {
    title: "Data Protection & Privacy",
    issuer: "Professional Certification Body",
    year: "2023",
    icon: "lock",
    color: "cyan",
  },
  {
    title: "Cloud & Network Security",
    issuer: "Cloud Security Alliance",
    year: "2023",
    icon: "cloud",
    color: "violet",
  },
  {
    title: "Power BI Data Visualization",
    issuer: "Microsoft",
    year: "2022",
    icon: "chart",
    color: "emerald",
  },
  {
    title: "Data Science Foundations",
    issuer: "IBM / Coursera",
    year: "2022",
    icon: "brain",
    color: "amber",
  },
  {
    title: "CCNA Networking",
    issuer: "Cisco",
    year: "2021",
    icon: "network",
    color: "cyan",
  },
];

export const testimonials = [
  {
    name: "Dr. Sarah Kamau",
    role: "Medical Director, Healthcare Partner",
    text: "Lewis built our patient management system with exceptional attention to both technical detail and healthcare workflow requirements. The platform has transformed how we serve patients.",
    avatar: null,
  },
  {
    name: "James Otieno",
    role: "CTO, Technology Firm",
    text: "Brought Lewis in for our cybersecurity assessment. His analysis was thorough and the remediation plan was practical. I'd recommend him to any organization serious about security.",
    avatar: null,
  },
  {
    name: "Amina Hassan",
    role: "Founder, Startup",
    text: "Lewis delivered our MVP in 6 weeks — on time, on budget, and exceeding what we spec'd. His technical expertise combined with business understanding is rare.",
    avatar: null,
  },
];

export const agriVentures = [
  {
    title: "Precision Agriculture",
    description:
      "Applying data analytics and IoT sensor networks to optimize crop yields, resource usage, and harvest timing across farm operations.",
    icon: "sensor",
  },
  {
    title: "AgriTech Integration",
    description:
      "Building software systems that connect farmers with markets, weather data, and financial services — reducing waste and improving incomes.",
    icon: "code",
  },
  {
    title: "Business Development",
    description:
      "Structuring agricultural ventures as scalable businesses, from supply chain optimization to market linkages and investor relations.",
    icon: "briefcase",
  },
  {
    title: "Sustainable Farming",
    description:
      "Implementing sustainable farming practices that improve soil health and long-term productivity while reducing environmental impact.",
    icon: "leaf",
  },
];
