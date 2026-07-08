export const projects = [
  {
    slug: "pawgress",
    title: "Pawgress",
    tagline:
      "A full-stack SaaS platform for professional dog trainers to manage clients and sessions, with a companion portal for their clients.",
    year: "2025 – Present",
    tech: ["React", "Node.js", "Express", "PostgreSQL", "Clerk", "Recharts", "Vite"],
    image: "https://raw.githubusercontent.com/jpantano30/pawgress/main/docs/screenshots/dashboard.png",
    links: {
      live: "https://pawgress-eight.vercel.app",
      repo: "https://github.com/jpantano30/pawgress",
      repoLabel: "Repo",
    },
    overview:
      "Two-sided platform for dog trainers and their clients. Trainers log sessions, track behavior metrics, write day-training reports, assign homework. Owners see their dog's progress, complete intake, log daily practice, track a streak. My most substantial build: role-based auth, a 10-table Postgres schema, transactional writes, deployed across two hosts.",
    problem:
      "Trainers run their business across scattered notes, texts, and memory. No shared record with clients of what a dog has learned, what homework is due, or how behavior is trending.",
    approach: [
      "Two role-based experiences, one codebase: trainer portal and client portal, gated by Clerk auth and a requireRole API middleware.",
      "10-table Postgres schema (users, dogs, sessions, behavior_metrics, behavior_scores, homework_logs, session_reports, dog_cues, trainer_clients), intake data as JSONB.",
      "Day-training report builder that autosaves per section, publishes when ready.",
      "Cue/trick fluency tracker: Introduced → Learning → Reliable → Proofed → Mastered.",
      "Client-side homework streaks: 7-day grid, milestones, celebration state.",
      "Resend email on session publish, report publish, intake completion.",
      "Vercel (frontend) + Railway (API) + Neon Postgres.",
    ],
    challengesLabel: "Key engineering decisions",
    challenges: [
      {
        title: "Dog codes prevent duplicate records",
        detail:
          "Auto-generated code per dog (e.g. PAI-X4K). Clients claim the existing dog by code instead of creating a second, disconnected record.",
      },
      {
        title: "Transactional session + score writes",
        detail: "A session and its scores insert together, so a partial failure can't orphan one from the other.",
      },
      {
        title: "JSONB for report and intake data",
        detail: "Reports and the 8-section intake form needed a shape that could evolve without a migration every time a field changed.",
      },
      {
        title: "Non-blocking email",
        detail: "Resend calls are fire-and-forget, not awaited, so a flaky email provider can never fail an otherwise-successful API call.",
      },
    ],
    futureFeatures: [
      "PDF export for session reports",
      "Stripe subscription tier",
      "Photo uploads for dog profiles",
      "Push notifications as a PWA",
      "Multi-trainer support per dog",
    ],
    featured: true,
  },
  {
    slug: "medmanager",
    title: "MedManager",
    tagline: "A full-stack medication organizer for people managing complex prescription regimens.",
    year: "2024",
    tech: ["React", "Django", "Python", "PostgreSQL", "SQLite", "REST APIs"],
    image: "https://raw.githubusercontent.com/jpantano30/MedManager/main/public/images/homepage_img.png",
    links: {
      live: "https://medmanager.netlify.app/login",
      repo: "https://github.com/jpantano30/MedManager",
      repoLabel: "Frontend repo",
      secondaryRepo: "https://github.com/jpantano30/MedManager-Backend",
      secondaryRepoLabel: "Backend repo",
    },
    overview:
      "Tracks medication intake, refill schedules, and drug interactions via the FDA interaction API. Django REST API on the back end, React on the front.",
    problem: "Managing multiple medications by memory or paper notes doesn't scale, and interaction checks get skipped.",
    approach: [
      "Relational schema for users, medications, schedules, and logs, exposed through a RESTful Django API.",
      "React front end for adding prescriptions, viewing active meds, logging daily intake.",
      "FDA interaction API check before adding a new medication.",
      "Wireframes + ERD sketched before writing code.",
    ],
    challenges: [
      {
        title: "Auth allowed unauthenticated access",
        detail: "Unauthenticated users could still hit protected routes and see broken error states instead of a login redirect. A session-timing gap between Django and React I'm still tightening.",
      },
      {
        title: "DELETE requests failing on a 204",
        detail: "fetch kept failing on a 204 No Content response. Fix: response.text() instead of parsing an empty body as JSON.",
      },
      {
        title: "Date formatting across the stack",
        detail: "Django's date format and the React date pickers didn't agree, a lesson in being explicit about the data contract.",
      },
    ],
    futureFeatures: [
      "Redirect unauthenticated users instead of showing errors",
      "Multiple daily doses per medication",
      "Automatic refill-date rollover",
      "Push notifications for intake and refills",
    ],
    featured: true,
  },
  {
    slug: "crossfit-vault",
    title: "The CrossFit Vault",
    tagline: "A workout catalog and score tracker built on the MEN stack.",
    year: "2024",
    tech: ["MongoDB", "Express.js", "Node.js", "JavaScript", "EJS"],
    image: "https://raw.githubusercontent.com/jpantano30/The-CrossFit-Vault/main/public/images/workoutIndex.png",
    links: {
      live: "https://the-crossfit-vault-cadc50ebd52d.herokuapp.com/workouts",
      repo: "https://github.com/jpantano30/The-CrossFit-Vault",
      repoLabel: "Repo",
    },
    overview: "One place to catalog workouts, search by movement or equipment, track scores, and pull a random Workout of the Day. Full CRUD on MongoDB/Express/Node, server-rendered EJS views.",
    problem: "As a coach, I wanted a searchable workout + score log instead of scattered notes.",
    approach: [
      "Mongoose schemas for workouts, scores, users. Full CRUD routes in Express.",
      "bcrypt + session auth gating create/edit/favorite/score actions.",
      "Server-rendered EJS views: index, search, favorites, Workout of the Day.",
      "Favorites toggle via a separate front-end script flipping the star state without a reload.",
    ],
    challenges: [
      {
        title: "Scores page not scoped per user",
        detail: "Pulls every user's scores instead of just the logged-in user's. A query-scoping fix I'm still working through.",
      },
      {
        title: "Inconsistent data-access patterns",
        detail: "Some routes used Mongoose query methods, others plain-JS array manipulation. Lesson: pick one pattern per concern and stay consistent.",
      },
      {
        title: "Edit route creating duplicates",
        detail: "Edit was inserting a new document instead of updating. Fix: findByIdAndUpdate with the correct ID.",
      },
    ],
    futureFeatures: [
      "Personalize the scores page per user",
      "Leaderboard for Workout of the Day",
      "Profile picture uploads via multer",
      "Comments on workouts",
    ],
    featured: true,
  },
  {
    slug: "paisley-dog-gear",
    title: "Paisley Dog Gear & Training",
    tagline: "The live site for my own dog-gear and training business, in production, not a class project.",
    year: "2025 – Present",
    tech: ["React", "JavaScript", "HTML", "CSS", "Netlify"],
    image: "https://raw.githubusercontent.com/jpantano30/paisley-dog-gear/main/public/assets/home.jpg",
    links: {
      live: "https://paisleydoggearandtraining.com",
      repo: "https://github.com/jpantano30/paisley-dog-gear",
      repoLabel: "Repo",
    },
    overview: "React site for my own business: custom BioThane dog gear and private training. Live, deployed, taking real customer requests. I own every part of it, design through deployment through the business itself.",
    problem: "Non-technical dog owners needed a simple way to configure a custom order and submit training inquiries. As the only developer, I needed something I could realistically build and maintain alone.",
    approach: [
      "Six route-level pages (Home, Options, Builder, Order, Training, Gallery), one step of the customer journey each.",
      "Gear-builder flow: pick options, see a live estimate before submitting.",
      "Copy, navigation, and form validation written for non-technical users.",
      "Netlify deploy with client-side routing redirects, sitemap, robots.txt.",
    ],
    challenges: [
      {
        title: "Being the whole team",
        detail: "Design, front end, copy, deployment, and the business itself are all on me. Fast, deliberate scope calls instead of over-building v1.",
      },
      {
        title: "Designing for non-technical users",
        detail: "First-ever custom-product web form for most visitors, so defaults and error messages had to be forgiving and plain-language.",
      },
    ],
    futureFeatures: [
      "Payment collection at checkout",
      "Order-status tracking for customers",
      "Admin dashboard for incoming requests",
    ],
    featured: true,
  },
  {
    slug: "tricktrack",
    title: "TrickTrack",
    tagline: "A Java CLI app for logging and tracking dog trick and service-task training.",
    year: "2025",
    tech: ["Java", "OOP", "File I/O", "Design Patterns"],
    image: null,
    links: {
      note: "Demo video available on request.",
    },
    overview: "Command-line Java app, built for a BU course, for logging trick and service-task training across multiple dogs. File storage instead of a database.",
    problem: "Needed reliable per-dog training data (tricks, tasks, progress) persisted safely from the command line alone.",
    approach: [
      "Class hierarchy around clear OOP: Dog class, trick/task types, training log.",
      "Generics keep logging and retrieval type-safe across record types.",
      "Custom exceptions handle bad input and corrupted files without crashing mid-session.",
      "Facade class gives one entry point for save/load, hiding file I/O and serialization.",
    ],
    challenges: [
      {
        title: "Persisting data safely",
        detail: "Riskiest part: a crash or malformed file during save/load couldn't be allowed to corrupt existing data. Solved with the facade pattern plus defensive exception handling on every read/write.",
      },
    ],
    featured: false,
  },
  {
    slug: "thrive-workout",
    title: "Thrive Workout",
    tagline: "A team-built MERN workout tracker with custom workouts and exercise search.",
    year: "2024",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "SCSS"],
    image: null,
    links: {
      repo: "https://github.com/ChristianJ16/thrive-workout-frontend",
      repoLabel: "Frontend repo",
      secondaryRepo: "https://github.com/ChristianJ16/thrive-workout-backend",
      secondaryRepoLabel: "Backend repo",
      note: "Hosted under a teammate's GitHub. I was one of three developers.",
    },
    overview: "Register, build custom workouts, search exercises via the ExerciseDB API. Built with a team of three.",
    problem: "Team-scoped project: shared data model, REST API, and React front end split across three developers in one codebase.",
    approach: [
      "React components for registration, workout creation, exercise search.",
      "Express routes for the features I owned, coordinated with teammates on shared API contracts.",
      "GitHub issues and pull requests, including reviewing and merging teammates' code.",
    ],
    challenges: [
      {
        title: "Coordinating across three developers",
        detail: "Agreeing on API shapes and component boundaries before writing code, and resolving merge conflicts when more than one of us touched the same routes.",
      },
    ],
    featured: false,
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);
