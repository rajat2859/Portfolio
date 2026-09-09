import { Project, Experience, SkillCategory } from "../types";

export const PERSONAL_INFO = {
  name: "Rajat Verma",
  shortTitle: "Full Stack Developer",
  tagline: "Building high-performance, responsive full-stack web applications with precision layout & clean code.",
  aboutMe: "I am a Full Stack Web Developer at Digital Web Solutions specializing in SEO and performance-driven web applications. I am highly proficient in JavaScript, React.js, Next.js, Python, PHP, and PostgreSQL, focusing on API integrations and back-end optimization. I am skilled at translating complex Figma designs into pixel-perfect, responsive interfaces that drive real engagement and business growth.",
  contact: {
    email: "rajatverma3804@gmail.com",
    phone: "+91 9818391472",
    location: "5/62 Shivaji Nagar, Gurgaon, Haryana, India",
    githubUrl: "https://github.com/rajat2859",
    linkedinUrl: "https://www.linkedin.com/in/rajat-verma-49a9b1181/",
  },
  education: [
    {
      degree: "B.Tech",
      institution: "Annamalai University, Chennai",
      duration: "2017 - 2021",
    },
    {
      degree: "Full Stack Web Developer Certification",
      institution: "Udemy",
      duration: "Completed 2025",
    }
  ],
  languages: [
    { name: "English", proficiency: "Fluent" },
    { name: "Hindi", proficiency: "Fluent" }
  ]
};

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    company: "Digital Web Solutions",
    role: "Full Stack Web Developer",
    location: "Phase-1 Udyog Vihar, Gurgaon",
    duration: "Present",
    highlights: [
      "Developed dynamic, mobile-first, and highly-performant UIs using React.js and Next.js from high-fidelity Figma designs.",
      "Built and optimized robust backend systems and relational databases using PHP, Python, and PostgreSQL.",
      "Increased organic website traffic significantly through comprehensive technical SEO, performance fine-tuning, and structured JSON-LD schema markup.",
      "Automated complex application workflows and synchronization routines by integrating external third-party RESTful APIs.",
      "Collaborated cross-functionally across engineering, design, and marketing teams to deliver complex client projects strictly on schedule."
    ],
    tags: ["React.js", "Next.js", "PostgreSQL", "PHP", "Python", "Technical SEO"]
  },
  {
    id: "exp-2",
    company: "Freelance Client Solutions",
    role: "Graphic Designer & Full-Stack Developer",
    location: "Remote / Gurgaon",
    duration: "2021 - 2024",
    highlights: [
      "Engineered bespoke Python automation bots and utility tools to streamline digital operations and client business workflows.",
      "Delivered diverse, end-to-end client applications managing the complete project lifecycle from initial mockups to live cloud hosting.",
      "Produced engaging multi-media creative layout assets, blending technical delivery with sharp corporate visual identity strategies.",
      "Adapted continuously to client constraints by building performant solutions in whatever stack suited the goals best."
    ],
    tags: ["Python Automation", "Full Stack Development", "Brand Identity", "Cloud Hosting"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Core Frontend",
    skills: ["React.js", "Next.js", "JavaScript (ES6+)", "HTML5 & CSS3", "Tailwind CSS", "Bootstrap"]
  },
  {
    title: "Backend & Databases",
    skills: ["Python", "PHP", "PostgreSQL", "RESTful APIs", "SQL", "Database Optimization"]
  },
  {
    title: "SEO & Performance",
    skills: ["Technical SEO", "Speed Optimization", "Structured Data (JSON-LD)", "Figma translation", "Web Analytics"]
  },
  {
    title: "Workflows & Automation",
    skills: ["Python Scripting", "Process Automation", "Git & GitHub", "Workflow Engineering", "Debugging & QA"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "top-grade-movers",
    title: "Top Grade Movers - Relocation & Logistics Platform",
    description: "A responsive WordPress website for a New Zealand moving company, bringing service information, quote requests, and local search visibility together.",
    longDescription: "Engineered an end-to-end relocation platform on WordPress with custom PHP theme styling, interactive quote calculation workflows, and local SEO architecture. Designed to handle high-traffic residential and commercial move requests with lightning-fast mobile responsiveness.",
    tags: ["WordPress", "PHP", "SEO", "MySQL", "JavaScript", "Responsive UI"],
    githubUrl: "",
    liveUrl: "https://topgrademovers.co.nz/",
    role: "WordPress & Full Stack Developer",
    client: "Top Grade Movers (Auckland, NZ)",
    duration: "Production Live",
    features: [
      "Custom responsive WordPress architecture with mobile-optimized instant quote calculation workflows.",
      "Local SEO structure with rich JSON-LD schema markup targeting Auckland & North Island service areas.",
      "Automated lead intake forms and secure email routing for domestic and commercial relocations.",
      "Core Web Vitals tuning with server-level caching and compressed asset delivery for sub-second speeds."
    ],
    imageSource: "top_grade_movers"
  },
  {
    id: "shubham-threads",
    title: "Shubham Threads - Modern E-Commerce Store",
    description: "A modern fashion storefront built with React, featuring a responsive product catalog and shopping experience. Currently in active development.",
    longDescription: "A fashion storefront built with a modern React.js frontend and a Node.js / REST API backend. Shubham Threads brings product browsing, shopping categories, and cart management into a responsive shopping experience.",
    tags: ["React.js", "Node.js", "E-Commerce", "Tailwind CSS", "REST API", "State Management"],
    githubUrl: "https://github.com/rajat2859",
    liveUrl: "https://shubham-threads.netlify.app/",
    role: "Full Stack React Developer",
    client: "Shubham Threads",
    duration: "In Active Development",
    features: [
      "Component-driven React storefront with product search and category-based shopping navigation.",
      "Scalable backend REST API handling inventory data, catalog categorization, and order schemas.",
      "Client-side cart state management with persistent storage and localized checkout calculation.",
      "Continuous deployment workflow on Netlify with fully responsive mobile-first UI patterns."
    ],
    imageSource: "shubham_threads"
  }
];
