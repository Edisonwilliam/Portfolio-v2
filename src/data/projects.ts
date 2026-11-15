
// ─── Project data — single source of truth ────────────────────────────────
// Keep project information accurate. Never invent metrics or achievements.

export interface Project {
  /** URL slug — matches the /projects/[id] route */
  id: string;

  /** Project name */
  title: string;

  /** One-line positioning phrase shown on the project card */
  tagline: string;

  /** 2–3 sentence summary used for SEO and case-study introduction */
  summary: string;

  /** Short description used on the project card */
  description: string;

  /** My contribution to the project */
  role: string;

  /** Technologies and tools used */
  stack: string[];

  /** What problem does this project solve? */
  problem?: string;

  /** How was the problem addressed? */
  solution?: string;

  /** Important technical decisions and their rationale */
  keyDecisions?: string[];

  /** Concrete outcomes, delivered functionality, or lessons */
  outcome?: string;

  /** Main project thumbnail */
  image: string;

  /** Additional screenshots for the case-study page */
  screenshots: string[];

  /** Live project URL */
  liveUrl: string;

  /** Full GitHub URL or "private" */
  repoUrl: string;

  /** Year completed */
  year: number;

  /** true → Selected Work; false → More Work */
  featured: boolean;

  /** Payment provider, where applicable */
  payment?: string;
}


// ─── Projects ─────────────────────────────────────────────────────────────
// Order: Fiscaly, DevTrack, CampusConnect, TableFlow, Forme Living,
// followed by Artsy and Artlabs.

export const PROJECTS: Project[] = [
  {
    id: "fiscaly",
    title: "Fiscaly – Personal Finance & Wealth Management",
    tagline: "Take control of your money with smarter financial management.",
    summary:
      "Fiscaly is a modern fintech SaaS platform designed to simplify personal finance and wealth management. It gives users a centralized view of their financial health, enabling them to track transactions, monitor net worth, manage budgets, organize multiple accounts, and stay ahead of recurring expenses.",
    description:
      "Full-stack fintech platform for managing personal finances, tracking cash flow, monitoring net worth, setting budgets, and achieving savings goals through an intelligent financial dashboard.",
    role: "Full-Stack Developer",
    stack: [
      "React 19",
      "Vite 6",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS v4",
      "Zustand",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Recharts",
      "JWT",
      "Bcryptjs",
      "Vitest",
      "Supertest",
    ],
    problem:
      "Managing personal finances across multiple accounts and disconnected budgeting tools makes it difficult to understand overall financial health. Tracking income, monitoring expenses, reconciling account balances, managing recurring bills, and maintaining savings goals often require several separate tools. Fiscaly addresses this fragmentation by bringing essential financial management capabilities into one centralized platform.",
    solution:
      "Designed and developed a full-stack fintech SaaS platform that consolidates financial activities into a unified dashboard. Implemented multi-account management, transaction tracking, automated balance reconciliation, category-based budgeting, savings milestones, recurring bill management, financial analytics, and downloadable reports. Integrated secure authentication, structured API validation, and optimized server-state caching to deliver a reliable and responsive financial management experience.",
    keyDecisions: [
      "Integer-based monetary calculations: Stored financial amounts as integer minor units rather than floating-point numbers to prevent precision errors and ensure accurate financial calculations.",
      "Centralized transaction reconciliation: Designed a shared transaction engine that automatically updates account balances when transactions are created, modified, or deleted, maintaining financial consistency.",
      "Separation of application state: Used TanStack Query for server-state management, caching, and data synchronization, while Zustand handles lightweight global client state.",
      "Secure authentication architecture: Implemented JWT authentication with HTTP-only cookies and an Authorization Bearer fallback to accommodate cross-domain browser environments.",
      "Schema-driven validation: Integrated Zod with React Hook Form on the frontend and structured backend validation to enforce consistent data requirements.",
      "Performance and scalability: Implemented lazy-loaded routes, database indexing, query caching, and reusable modular services to improve application performance and maintainability.",
      "Automated testing: Used Vitest and Supertest to validate backend functionality through unit and integration tests.",
    ],
    outcome:
      "Delivered a comprehensive fintech application covering core personal finance workflows, including transaction management, multi-account tracking, budgeting, savings goals, recurring payments, and financial reporting. Implemented 55 passing unit and integration tests across 10 test suites, helping validate application functionality, financial operations, and API reliability.",
    image: "/project7.jpg",
    screenshots: ["/project7.jpg"],
    liveUrl: "https://fiscaly-beta.vercel.app/",
    repoUrl: "https://github.com/Edisonwilliam/fiscaly",
    year: 2026,
    featured: true,
  },

  // ─── DevTrack ───────────────────────────────────────────────────────────

  {
    id: "devtrack",
    title: "DevTrack – Freelancer Management Platform",
    tagline: "Everything freelancers need to manage clients, projects, and payments.",
    summary:
      "DevTrack is a full-stack freelancer management platform that brings client relationships, project tracking, task management, invoicing, and payment collection into one workspace. It helps independent developers organize their workflow and manage their business more efficiently.",
    description:
      "Full-stack freelancer management platform for managing clients, projects, tasks, invoices, and online payments from one dashboard.",
    role: "Full-Stack Developer (Solo Project)",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    problem:
      "Freelancers often rely on disconnected tools to manage clients, organize projects, track tasks, create invoices, and collect payments. This fragmented workflow makes it difficult to maintain visibility across projects and manage everyday business operations efficiently.",
    solution:
      "Built a full-stack freelancer management application with dedicated modules for client management, project tracking, task logging, invoice generation, and online payment collection. Connected clients, projects, tasks, and invoices through a structured data model to support a more organized workflow.",
    keyDecisions: [
      "MongoDB for flexible document-based data relationships across clients, projects, tasks, and invoices.",
      "TypeScript to improve code reliability and maintain consistency across application data structures.",
      "Modular feature organization to keep client, project, task, and invoice functionality maintainable.",
      "Integrated Paystack to support online payment collection.",
    ],
    outcome:
      "Delivered an integrated freelancer management platform combining client organization, project tracking, task management, invoice generation, and Paystack payment collection in one application.",
    image: "/project4.jpg",
    screenshots: ["/project4.jpg"],
    liveUrl: "https://dev-track-olive-five.vercel.app/",
    repoUrl: "https://github.com/Edisonwilliam/DevTrack",
    year: 2025,
    featured: true,
    payment: "Paystack",
  },

  // ─── CampusConnect ──────────────────────────────────────────────────────

  {
    id: "campusconnect",
    title: "CampusConnect – Student Community Platform",
    tagline: "One platform for student life: marketplace, housing, and services.",
    summary:
      "CampusConnect is a full-stack student community platform that brings campus marketplaces, accommodation listings, local services, and study groups together. It provides students with a centralized space to discover opportunities, connect with others, and make transactions.",
    description:
      "Full-stack campus platform combining a student marketplace, accommodation listings, campus services, study groups, and secure payments.",
    role: "Full-Stack Developer (Solo Project)",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "NestJS",
      "PostgreSQL",
    ],
    problem:
      "Campus life is scattered across disconnected platforms. Students use social media groups to buy and sell items, messaging apps to find accommodation, and word-of-mouth to discover local services. This makes finding trusted campus resources unnecessarily difficult.",
    solution:
      "Built a multi-module student platform with dedicated product, accommodation, and service listings, supported by a shared user account system and payment flow. Implemented role-based access to distinguish buyers, sellers, and service providers, while bringing campus-related discovery into one application.",
    keyDecisions: [
      "Shared authentication system across platform modules to reduce registration friction and provide a consistent user experience.",
      "Role-based access control to distinguish buyers, sellers, and service providers and organize access to relevant functionality.",
      "PostgreSQL for structured relational data management across users and platform modules.",
      "Stripe integration to support the platform's payment workflow.",
      "Modular application architecture to keep marketplace, accommodation, and service functionality organized.",
    ],
    outcome:
      "Delivered a multi-module campus platform bringing student commerce, accommodation discovery, local services, study groups, and payment functionality into one connected experience.",
    image: "/project3.jpg",
    screenshots: ["/project3.jpg"],
    liveUrl: "https://campusconnect-omega-snowy.vercel.app/",
    repoUrl: "https://github.com/Edisonwilliam/CampusConnect",
    year: 2025,
    featured: true,
    payment: "Stripe",
  },

  // ─── TableFlow ──────────────────────────────────────────────────────────

  {
    id: "tableflow",
    title: "TableFlow – Restaurant Reservation Platform",
    tagline: "Discover restaurants and book your next dining experience.",
    summary:
      "TableFlow is a full-stack restaurant discovery and reservation platform that allows users to explore restaurants, browse menus, and book tables through a responsive interface. It combines restaurant discovery with a streamlined booking experience and Google Sign-In authentication.",
    description:
      "Full-stack restaurant reservation platform for discovering restaurants, exploring menus, and booking tables with Google Sign-In.",
    role: "Full-Stack Developer (Solo Project)",
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    problem:
      "Discovering restaurants and arranging table reservations can involve navigating multiple websites or relying on manual phone bookings. TableFlow aims to simplify restaurant discovery and make the reservation process more accessible through a centralized online experience.",
    solution:
      "Built a full-stack restaurant booking application featuring restaurant listings, menu browsing, table availability, and reservation management. Integrated Google Sign-In to simplify authentication and provide a smoother experience for users.",
    keyDecisions: [
      "Google Sign-In to reduce authentication friction for users who want to make reservations without creating another password.",
      "MongoDB to manage restaurant, menu, and reservation data.",
      "React for building a responsive and interactive restaurant discovery experience.",
      "Express.js to organize backend API endpoints and application business logic.",
      "Separated restaurant discovery and reservation functionality to support maintainable application development.",
    ],
    outcome:
      "Delivered a full-stack restaurant discovery and reservation application with restaurant listings, menu exploration, table booking functionality, and Google authentication.",
    image: "/project5.jpg",
    screenshots: ["/project5.jpg"],
    liveUrl: "https://tableflowe.vercel.app/",
    repoUrl: "https://github.com/Edisonwilliam/tableflow",
    year: 2025,
    featured: true,
  },

  // ─── Forme Living ───────────────────────────────────────────────────────

  {
    id: "forme-living",
    title: "Forme Living – Luxury Furniture E-commerce",
    tagline: "A refined online shopping experience for modern living spaces.",
    summary:
      "Forme Living is a full-stack furniture e-commerce platform designed to deliver a premium online shopping experience. It combines product discovery, shopping cart management, secure checkout, Google authentication, and administrative inventory management in one responsive application.",
    description:
      "Full-stack luxury furniture e-commerce platform with product discovery, Google Sign-In, secure checkout, and inventory management.",
    role: "Full-Stack Developer (Solo Project)",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    problem:
      "Traditional furniture shopping can make it difficult for customers to explore products, compare available options, and complete purchases conveniently online. Businesses also need an organized way to manage product listings and inventory alongside the shopping experience.",
    solution:
      "Built a full-stack furniture e-commerce platform featuring a product catalogue with filtering, shopping cart management, checkout functionality, Google Sign-In, payment integration, and an administrative panel for inventory management.",
    keyDecisions: [
      "TypeScript to improve code reliability and maintain consistent data structures across the frontend and backend.",
      "Google Sign-In to simplify customer authentication and reduce unnecessary registration friction.",
      "Paystack integration to support the checkout and online payment workflow.",
      "Dedicated admin functionality to manage product listings and inventory.",
      "Reusable components and modular application structure to improve maintainability.",
    ],
    outcome:
      "Delivered a complete furniture e-commerce experience covering product discovery, cart management, authentication, checkout, payment integration, and administrative inventory management.",
    image: "/project6.jpg",
    screenshots: ["/project6.jpg"],
    liveUrl: "https://forme-living.vercel.app/",
    repoUrl: "https://github.com/Edisonwilliam/Forme-living",
    year: 2025,
    featured: true,
    payment: "Paystack",
  },

  // ─── Artsy ──────────────────────────────────────────────────────────────

  {
    id: "artsy",
    title: "Artsy – Creative E-commerce Platform",
    tagline: "A modern digital storefront for art and creative products.",
    summary:
      "Artsy is an e-commerce frontend designed for discovering and exploring art and creative products. Built with Next.js and TypeScript, the project focuses on a responsive shopping experience, clean interface design, and maintainable frontend architecture.",
    description:
      "Modern art and creative product e-commerce experience built with Next.js and TypeScript.",
    role: "Frontend Developer",
    stack: [
      "Next.js",
      "TypeScript",
    ],
    problem:
      "Creative products deserve an online shopping experience that makes visual discovery intuitive and enjoyable. Poorly structured storefronts can make browsing products and exploring creative collections less engaging.",
    solution:
      "Developed an art-focused e-commerce frontend using Next.js and TypeScript, with an emphasis on clear product presentation, responsive layouts, and a smooth browsing experience.",
    keyDecisions: [
      "Next.js to build a structured React-based application with modern rendering capabilities.",
      "TypeScript to improve maintainability and catch potential errors during development.",
      "Reusable frontend components to maintain consistent styling and interface behavior.",
      "Responsive layouts to provide a consistent browsing experience across screen sizes.",
    ],
    outcome:
      "Delivered a responsive art and creative products storefront focused on visual presentation, accessible browsing, and maintainable frontend development.",
    image: "/project1.jpg",
    screenshots: ["/project1.jpg"],
    liveUrl: "https://artsy-alpha.vercel.app/",
    repoUrl: "https://github.com/Edisonwilliam/Artsy",
    year: 2024,
    featured: false,
  },

  // ─── Artlabs ────────────────────────────────────────────────────────────

  {
    id: "artlabs",
    title: "Artlabs – Creative Studio Landing Page",
    tagline: "A clean, modern digital presence for a creative studio.",
    summary:
      "Artlabs is a responsive marketing landing page designed to present a creative studio through a clean and visually focused interface. Built with React and Tailwind CSS, it prioritizes clear content presentation, responsive layouts, and efficient frontend development.",
    description:
      "Responsive creative studio landing page built with React and Tailwind CSS, focusing on visual clarity and usability.",
    role: "Frontend Developer",
    stack: [
      "React",
      "Tailwind CSS",
    ],
    problem:
      "Creative studios need a professional online presence that communicates their identity, presents their work, and gives potential clients a clear introduction to their services.",
    solution:
      "Developed a responsive marketing landing page for Artlabs using React and Tailwind CSS. Focused on clean layouts, visual hierarchy, consistent styling, and a user-friendly browsing experience.",
    keyDecisions: [
      "React to build a component-based frontend that supports reusable interface elements.",
      "Tailwind CSS to maintain consistent styling and accelerate responsive UI development.",
      "Responsive design principles to provide a consistent experience across desktop and mobile devices.",
      "Clear visual hierarchy to improve content readability and presentation.",
    ],
    outcome:
      "Delivered a responsive creative studio landing page with a clean visual presentation and a modern frontend implementation.",
    image: "/project2.jpg",
    screenshots: ["/project2.jpg"],
    liveUrl: "https://artlabsproject-d81k.vercel.app/",
    repoUrl: "https://github.com/Edisonwilliam/Artlabsproject",
    year: 2024,
    featured: false,
  },
];


// ─── Project collections ──────────────────────────────────────────────────

// Featured projects appear in the Selected Work section.
// Array order follows the order defined above.

export const FEATURED_PROJECTS = PROJECTS.filter(
  (project) => project.featured
);

// Remaining projects appear in the More Work section.

export const MORE_PROJECTS = PROJECTS.filter(
  (project) => !project.featured
);
