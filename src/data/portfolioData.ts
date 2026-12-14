import type { Project, Experience, SkillCategory } from "../types";

export const PERSONAL_INFO = {
  name: "Rajat Verma",
  shortTitle: "Full Stack Developer",
  aboutMe: "I am a Full Stack Web Developer at Digital Web Solutions specializing in SEO and performance-driven web applications. I am highly proficient in JavaScript, React.js, Next.js, Python, PHP, and PostgreSQL, focusing on API integrations and back-end optimization. I am skilled at translating complex Figma designs into pixel-perfect, responsive interfaces that drive real engagement and business growth.",
  contact: {
    email: "rajatverma3804@gmail.com",
    phone: "+91 9818391472",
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
    tags: ["WordPress", "PHP", "SEO", "MySQL", "JavaScript", "Responsive UI"],
    liveUrl: "https://topgrademovers.co.nz/",
    role: "WordPress & Full Stack Developer",
    category: "Business website",
    status: "live",
    isClientProject: true,
    features: [
      "Custom responsive WordPress architecture with mobile-optimized instant quote calculation workflows.",
      "Local SEO structure with rich JSON-LD schema markup targeting Auckland & North Island service areas.",
      "Automated lead intake forms and secure email routing for domestic and commercial relocations.",
      "Core Web Vitals tuning with server-level caching and compressed asset delivery for sub-second speeds."
    ]
  },
  {
    id: "motion-gt-rx",
    title: "MOTION GT-RX - Sports Coupe Showcase & Configurator",
    description: "A dark, cinematic launch site for a grand touring coupe, with a model overview, performance specifications and a build configurator with live INR pricing.",
    tags: ["React.js", "Tailwind CSS", "JavaScript", "Responsive UI"],
    liveUrl: "https://lucent-syrniki-8b37b2.netlify.app/",
    role: "Frontend Developer",
    category: "Product showcase",
    status: "live",
    features: [
      "Full-screen hero with headline performance figures: power, 0-100 km/h time, top speed and drivetrain.",
      "Factory finish selector and Sport, Performance and Black Edition calibrations with matching specifications.",
      "Build configurator with live INR pricing.",
      "Sections for exterior design, technology and cabin craftsmanship, in a responsive dark layout."
    ]
  },
  {
    id: "new-look-beauty-point",
    title: "New Look Beauty Point - Salon & Bridal Studio",
    description: "A website for a beauty salon in Sector 11, Gurugram, covering the treatment menu, bridal services, a work gallery, Google reviews and appointment requests.",
    tags: ["Next.js", "Tailwind CSS", "SEO", "Responsive UI"],
    liveUrl: "https://new-look-beauty-point.netlify.app/",
    role: "Frontend Developer",
    category: "Business website",
    status: "live",
    features: [
      "Treatment menu for hair color, keratin, cuts and spa rituals, plus a dedicated bridal services section.",
      "Gallery of recent work, Google rating and client reviews.",
      "Appointment request calls to action, with address, opening hours and phone number in the header.",
      "Local search metadata for a Gurugram salon, in a responsive layout."
    ]
  },
  {
    id: "shubham-threads",
    title: "Shubham Threads - Premium Fashion Store",
    description: "An ethnic wear storefront with category browsing for Indian suits, a wishlist and bag, and delivery, returns and size information for shoppers.",
    tags: ["Next.js", "E-Commerce", "Tailwind CSS", "Responsive UI"],
    liveUrl: "https://shubham-threads-j6m8.netlify.app/",
    role: "Frontend Developer",
    category: "E-commerce",
    status: "live",
    features: [
      "Homepage hero and suit category browsing: Anarkali, Gharara, Sharara, Palazzo, Patiala and more.",
      "Search, wishlist, bag and sign-in controls in a sticky header.",
      "FAQ, shipping, returns and size guide content for shoppers.",
      "Responsive layout with a promotional offers ticker."
    ]
  },
  {
    id: "shubham-threads-concept",
    title: "Shubham Threads Concept - Early Storefront Design",
    description: "An earlier design concept for the Shubham Threads storefront, built with React. Kept as concept art next to the live store.",
    tags: ["React.js", "Node.js", "E-Commerce", "Tailwind CSS", "REST API", "State Management"],
    githubUrl: "https://github.com/rajat2859",
    liveUrl: "https://shubham-threads.netlify.app/",
    role: "Full Stack React Developer",
    category: "Concept art",
    status: "concept",
    features: [
      "Component-driven React storefront with product search and category-based shopping navigation.",
      "Scalable backend REST API handling inventory data, catalog categorization, and order schemas.",
      "Client-side cart state management with persistent storage and localized checkout calculation.",
      "Continuous deployment workflow on Netlify with fully responsive mobile-first UI patterns."
    ]
  }
];
