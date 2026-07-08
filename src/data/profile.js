export const profile = {
  name: "Jena Pantano",
  title: "Software Developer",
  location: "Boston, MA",
  tagline: "I build full-stack apps end to end, and I can walk you through exactly why I made every decision along the way.",
  bio: "I'm a software developer with an M.S. in Software Development from Boston University and 500+ hours of full-stack training. I build full-stack apps with React, Node/Express, and Django backed by SQL and MongoDB, and Java tools using object-oriented design and file handling. I also run my own small business, designing, building, and maintaining the site myself, so I've shipped real, live software that real customers use, not just class projects.",
  email: "jpantano30@gmail.com",
  github: "https://github.com/jpantano30",
  linkedin: "https://linkedin.com/in/jenapantano",
  resumeSoftware: "./resume-software-developer.pdf",
  resumeFrontend: "./resume-frontend-ux.pdf",
};

export const education = [
  {
    school: "Boston University",
    degree: "M.S., Software Development",
    detail: "GPA 3.64",
    dates: "May 2026",
  },
  {
    school: "General Assembly",
    degree: "Software Engineering Immersive",
    detail: "500+ hours",
    dates: "Jul 2024",
  },
  {
    school: "Boston University",
    degree: "B.S., Health Sciences",
    detail: null,
    dates: "Sep 2020",
  },
];

// MET CS coursework toward the M.S., Software Development, pulled directly from
// the BU transcript. Grades are left off here on purpose; the GPA above already
// covers that.
export const coursework = [
  { code: "MET CS521", title: "Information Structures with Python" },
  { code: "MET CS601", title: "Web Application Development" },
  { code: "MET CS526", title: "Data Structures and Algorithms" },
  { code: "MET CS622", title: "Advanced Programming Techniques" },
  { code: "MET CS665", title: "Software Design and Patterns" },
  { code: "MET CS664", title: "Artificial Intelligence" },
  { code: "MET CS602", title: "Server-Side Web Development" },
  { code: "MET CS682", title: "Information Systems Analysis and Design" },
];

export const bootcamp = {
  school: "General Assembly Software Engineering Immersive",
  dates: "Jan – Jul 2024 · 500+ hours",
  summary:
    "A full-time, project-based program covering the fundamentals through a full-stack build: command line and Git/GitHub, HTML/CSS (including Flexbox and Grid), JavaScript, React, Node.js/Express, MongoDB/Mongoose, Python, and Django, with REST APIs and data modeling running through all of it. The CrossFit Vault, Thrive Workout, and What Are We Cooking? projects came out of this program.",
};

export const skillGroups = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "Java", "Python", "SQL"] },
  { label: "Frontend", items: ["React", "HTML", "CSS / SCSS", "Flexbox / Grid"] },
  { label: "Backend", items: ["Node.js / Express", "Django", "REST APIs"] },
  { label: "Data", items: ["MongoDB", "PostgreSQL", "SQLite"] },
  {
    label: "CS Fundamentals",
    items: ["Data Structures & Algorithms", "Object-Oriented Design", "Design Patterns"],
  },
  { label: "Tools", items: ["Git / GitHub", "Postman", "VS Code", "IntelliJ"] },
];

export const experience = [
  {
    org: "Paisley Dog Gear and Training",
    role: "Founder & Developer",
    location: "Boston, MA",
    dates: "Jul 2025 – Present",
    link: "https://paisleydoggearandtraining.com",
    bullets: [
      "Run a small business providing custom BioThane dog gear and private dog-training services, handling client intake, scheduling, quotes, and fulfillment.",
      "Designed, built, and maintain a React website with a guided gear-builder UI and dynamic estimate panel so non-technical dog owners can configure gear and submit detailed requests online.",
      "Write clear intake forms, follow-up messages, and training notes to guide clients on gear use and practice plans.",
    ],
  },
  {
    org: "Turbo CrossFit",
    role: "CrossFit Coach",
    location: "Winchester, MA",
    dates: "Dec 2018 – Present",
    bullets: [
      "Coach group classes, managing timing, safety, and clear instruction for athletes at all levels.",
      "Provide individualized cues and modifications, explaining complex movements in simple, actionable language.",
    ],
  },
  {
    org: "Wilson Farm",
    role: "Cake Decorator",
    location: "Lexington, MA",
    dates: "Mar 2023 – Nov 2023",
    bullets: [
      "Produced custom cake designs under tight deadlines in a high-volume bakery; recognized as Employee of the Month (Jun 2023).",
      "Collaborated closely with a small team to deliver consistent quality for standard and special-order products.",
    ],
  },
];
