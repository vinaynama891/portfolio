export const portfolioData = {
  profile: {
    name: "Vinay Kumar Nama",
    brandName: "Portfolio",
    roleBadge: "I'M A MERN STACK WEB DEVELOPER",
    avatar: "/profile.jpg",
    aboutImage: "/about.jpeg",
    headlinePart1: "Hi, I'm",
    headlineName: "Vinay Kumar Nama",
    headlinePart2: "I build things for the web.",
    bio: "I'm a passionate web developer specializing in building exceptional digital experiences with modern technologies.",
    aboutHeading: "I'm passionate about building full-stack web apps",
    aboutText: "As a fresher MERN stack developer, I turn ideas into complete web applications using MongoDB, Express, React, and Node.js. I focus on clean code, responsive design, and building projects that solve real problems.",
    resumeUrl: "https://drive.google.com/file/d/1MO3G_KQuK25RTLzt1ie2nJVAIP_F5ILZ/view?usp=sharing",
    email: "vinay@alexdev.com",
    phone: "+91 98765 43210",
    socials: {
      github: "https://github.com/vinaynama891",
      linkedin: "https://linkedin.com",
      leetcode: "https://leetcode.com/u/Vinay_nama/",
      gfg: "https://www.geeksforgeeks.org/profile/vinaynfp6m?tab=activity"
    }
  },

  stats: [
    {
      id: "exp",
      value: "Fresher",
      label: "Working on Projects",
      icon: "Calendar",
      color: "from-blue-500/20 to-indigo-500/20",
      border: "border-indigo-500/30",
      iconBg: "bg-indigo-600/30 text-indigo-400"
    },
    {
      id: "projects",
      value: "5+",
      label: "Projects Completed",
      icon: "Code2",
      color: "from-purple-500/20 to-violet-500/20",
      border: "border-purple-500/30",
      iconBg: "bg-purple-600/30 text-purple-400"
    },
    {
      id: "clients",
      value: "3",
      label: "Happy Clients",
      icon: "Smile",
      color: "from-cyan-500/20 to-blue-500/20",
      border: "border-cyan-500/30",
      iconBg: "bg-cyan-600/30 text-cyan-400"
    },
    {
      id: "satisfaction",
      value: "100%",
      label: "Client Satisfaction",
      icon: "Trophy",
      color: "from-pink-500/20 to-rose-500/20",
      border: "border-pink-500/30",
      iconBg: "bg-pink-600/30 text-pink-400"
    }
  ],

  skills: [
    { name: "React.js", category: "Frontend Framework", icon: "react", color: "#61DAFB" },
    { name: "Node.js", category: "Backend Runtime", icon: "node", color: "#339933" },
    { name: "Express.js", category: "Web Framework", icon: "express", color: "#FFFFFF" },
    { name: "MongoDB", category: "NoSQL Database", icon: "mongodb", color: "#47A248" },
    { name: "SQL", category: "Relational Database", icon: "sql", color: "#336791" },
    { name: "Java", category: "Programming Language", icon: "java", color: "#ED8B00" },
    { name: "Git", category: "Version Control", icon: "git", color: "#F05032" },
    { name: "GitHub", category: "Code Hosting & CI/CD", icon: "github", color: "#FFFFFF" }
  ],

  techRibbon: [
    { name: "MongoDB", icon: "mongodb", color: "#47A248", bg: "bg-[#47A248]/10" },
    { name: "ExpressJS", icon: "express", color: "#FFFFFF", bg: "bg-white/10" },
    { name: "ReactJS", icon: "react", color: "#61DAFB", bg: "bg-[#61DAFB]/10" },
    { name: "NodeJS", icon: "node", color: "#339933", bg: "bg-[#339933]/10" },
    { name: "SQL", icon: "sql", color: "#336791", bg: "bg-[#336791]/10" },
    { name: "Java", icon: "java", color: "#ED8B00", bg: "bg-[#ED8B00]/10" },
    { name: "Git", icon: "git", color: "#F05032", bg: "bg-[#F05032]/10" },
    { name: "GitHub", icon: "github", color: "#FFFFFF", bg: "bg-white/10" }
  ],

  certificates: [
    {
      id: "cert-01",
      title: "Ideathon — 2nd Position",
      issuer: "Ideathon Competition",
      date: "2025",
      credentialId: "IDEATHON",
      verifyUrl: "https://drive.google.com/file/d/1fPU-WGnZU6tInMapXHxV3z0lcZ2gx_QU/view",
      badge: "Achievement",
      color: "from-emerald-500/20 to-green-500/20",
      border: "border-emerald-500/30",
      iconColor: "text-emerald-400"
    },
    {
      id: "cert-02",
      title: "Hackathon Participation Certificate",
      issuer: "Hackathon",
      date: "2026",
      credentialId: "HACK-PARTICIPATE",
      verifyUrl: "https://drive.google.com/file/d/1RG4EyXnC8dgyfWTZEV57GlTIlKaQbEbt/view",
      badge: "Participation",
      color: "from-rose-500/20 to-pink-500/20",
      border: "border-rose-500/30",
      iconColor: "text-rose-400"
    }
  ],

  projects: [
    {
      id: "01",
      number: "01",
      title: "Vidyarthi Classes Kota",
      description: "Full Stack Coaching Management System",
      longDescription: "A complete coaching institute management platform with separate dashboards for Admin, Teachers, and Students. It handles student admissions, fee collection with receipts, attendance, tests and marks, and teacher attendance and salary management, all in one place.",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      category: "Full Stack",
      theme: "dark-purple",
      badge: "SaaS app",
      liveUrl: "https://vidyarthi-classes-kota.vercel.app/"
    },
    {
      id: "02",
      number: "02",
      title: "ViralRush",
      description: "AI-Powered Content Creator Platform",
      longDescription: "Built and deployed ViralRush, a full-stack AI-powered platform (MongoDB, Express.js, React.js, Node.js, OAuth 2.0, AI API Integration) that lets content creators manage their social media presence from one dashboard. Integrated Instagram and YouTube via OAuth 2.0 and official APIs, enabling secure account connection, single-platform video uploading, and unified analytics. Implemented AI-based script generation that produces humanized, emotion-driven scripts tailored to the creator’s content style, and developed a niche-based competitor discovery feature so creators can benchmark themselves against similar channels.",
      tags: ["React", "Node.js", "MongoDB","Express","AI-Integration"],
      category: "Productivity",
      theme: "light-dashboard",
      badge: "Internship Project",
      liveUrl: "https://viralrush-ai.vercel.app/"
    },
    {
      id: "03",
      number: "03",
      title: "Swad Stream",
      description: "Food Discovery & Ordering Platform",
      longDescription: "SwadStream is a full-stack MERN application connecting food content directly to ordering. It supports two roles: Food Partners, who upload and link Instagram food reels to their menu items, and Users, who browse restaurants and menus through an Instagram-style scrollable reel feed and can order the exact dish shown — all in one flow, without leaving the app. Built and deployed independently end-to-end, the platform uses React.js for the frontend, Node.js/Express.js for RESTful APIs handling authentication, menu management, and orders, and MongoDB for data storage, with role-based access control separating Partner and User functionality.",
      tags: ["React", "Node.js", "MongoDB","Express","Image-Kit"],
      category: "Productivity",
      theme: "light-dashboard",
      badge: "Full Stack Project",
      liveUrl: "https://swadstream.vercel.app/"
    }
  ]
};
