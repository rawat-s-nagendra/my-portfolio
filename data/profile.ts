// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Nagendra Singh Rawat",
  shortName: "Nagendra",
  role: "Senior Backend Engineer",
  tagline: "Node.js · Distributed Systems · Multi-tenant SaaS",
  location: "Dehradun, India",
  availability: "Open to senior backend roles",
  summary:
    "I design and scale Node.js backends: event-driven microservices, high-volume data pipelines and multi-tenant SaaS platforms. Over 7 years I've led a re-architecture that cut server costs by 50%, run a 20+ service ecosystem in production, and mentored teams on API design and system scalability.",
  // Search-result snippet: keep it under ~155 characters, Google cuts off the rest.
  seoDescription:
    "Senior Backend Engineer with 7+ years in Node.js and TypeScript. Builds event-driven microservices, data pipelines and multi-tenant SaaS. See the live demo.",
  // Photo shown in the hero. photo.webp is a web-sized copy of photo.jpg (set to "" to hide).
  photo: "/photo.webp" as string,
  // Resume: drop your PDF at public/Nagendra-Rawat-Resume.pdf. When you replace it, give it a
  // new file name, because Vercel's CDN can keep serving an old file at the same path.
  resume: "/Nagendra-Rawat-Resume.pdf",
};

// Public address of the site. Change this if you move to a custom domain.
export const site = "https://nagendra-rawat.vercel.app";

export const contact = {
  email: "srawat.nagendra@gmail.com",
  phone: "+91 9557590293",
  linkedin: "https://www.linkedin.com/in/nagendra-rawat/",
  github: "https://github.com/rawat-s-nagendra",
};

export type Project = {
  name: string;
  url: string;
  company: string;
  headline: string;
  description: string;
  highlights: string[];
  stack: string[];
  images: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    name: "Adtunez",
    url: "https://adtunez.com",
    company: "Softtrix Tech Solutions",
    headline: "AI-powered Google Ads audit & monitoring for PPC agencies",
    description:
      "Multi-tenant SaaS that connects Google Ads accounts over OAuth, ingests large-scale advertising data, audits every account daily across performance, structure and budget, and ranks issues by dollar impact, with real-time budget pacing, alerts, tasks and automated reports.",
    highlights: [
      "Architected the multi-tenant microservices backend; replacing bulk data storage with real-time processing cut server costs by 50%.",
      "Built distributed ingestion pipelines with RabbitMQ, async workers and scheduled jobs, combining streaming and batch to process millions of records within memory and API rate limits.",
      "Deep Google Ads API (GAQL) integration syncing MCC hierarchies, campaigns, ads, keywords, search terms, assets and metrics.",
      "Schema and query optimisation (indexing, partition-friendly design, bulk writes) plus Redis caching to cut external API dependency.",
      "Secure multi-tenant REST APIs with authentication and role-based access (Owner, Admin, Team Lead, Member).",
      "Centralised logging with Elasticsearch; Dockerised deployments behind Nginx with SSL on Linux.",
    ],
    stack: ["Node.js", "TypeScript", "Express", "Next.js", "MySQL", "RabbitMQ", "Redis", "Elasticsearch", "Docker", "Nginx"],
    images: [{ src: "/projects/adtunez-overview.webp", alt: "Adtunez account performance overview dashboard" }],
  },
  {
    name: "Ranktunez",
    url: "https://ranktunez.com",
    company: "Softtrix Tech Solutions",
    headline: "Next-gen SEO platform: keywords, rankings, audits, backlinks",
    description:
      "All-in-one SEO platform for agencies, marketers and businesses, offering rank tracking, keyword research, backlink monitoring, site audits, web analytics and automated, white-label client reporting.",
    highlights: [
      "Built Node.js microservices powering core SEO capabilities: Google rank tracking across desktop and mobile, keyword research, backlink monitoring and large-scale site audit crawls.",
      "Designed asynchronous, queue-based processing for long-running crawl, ranking and data-collection jobs, keeping the platform responsive under heavy workloads.",
      "Developed multi-tenant APIs and the scheduled report-generation backend that let agencies manage multiple clients, portfolios and branded, automated reports.",
    ],
    stack: ["Node.js", "TypeScript", "Express", "Next.js", "MySQL", "RabbitMQ", "Redis"],
    images: [
      { src: "/projects/ranktunez-audit.png", alt: "Ranktunez site audit project list" },
      { src: "/projects/ranktunez-analytics.png", alt: "Ranktunez web analytics card" },
    ],
  },
  {
    name: "SocialBlaze",
    url: "https://socialblaze.ai",
    company: "Softtrix Tech Solutions",
    headline: "Write it once. Post it everywhere.",
    description:
      "All-in-one social media management platform: write a post once and publish or schedule it across Facebook, Instagram, LinkedIn, TikTok, YouTube, Pinterest, Threads and more, with an AI assistant, content calendar, bulk scheduling, unified social inbox, analytics, automated reports and team approvals.",
    highlights: [
      "Built the Node.js REST APIs behind the core scheduling and publishing engine.",
      "Integrated six social platform APIs for one-click cross-platform posting.",
      "Redis caching and job queues to reliably process scheduled posts and offload the primary database.",
      "Handled per-platform rate limits and OAuth token refresh for uninterrupted publishing.",
    ],
    stack: ["Node.js", "Express", "MySQL", "Redis", "React.js", "OAuth"],
    images: [{ src: "/projects/socialblaze-workflow.webp", alt: "SocialBlaze AI post writer, content calendar and multi-channel publishing" }],
  },
];

export const experience = [
  {
    role: "Senior Software Engineer",
    company: "Softtrix Tech Solutions",
    period: "Jan 2024 – Jul 2026",
    location: "Mohali, India",
    points: [
      "Owned architecture and design decisions for Node.js backend services across a 20+ service ecosystem.",
      "Led a team of backend engineers: sprint planning, code reviews and technical decision-making.",
      "Translated business requirements into technical specs and delivery roadmaps with product stakeholders.",
      "Drove adoption of CI/CD and containerisation (Docker, PM2), improving reliability across 4–8 releases a month.",
    ],
  },
  {
    role: "Software Developer",
    company: "RV Technologies",
    period: "Mar 2022 – Jun 2023",
    location: "Mohali, India",
    points: [
      "Built scalable applications with Node.js and React.js.",
      "Designed and maintained RESTful APIs integrating third-party services and internal systems.",
      "Mentored junior developers and fostered a culture of continuous learning.",
    ],
  },
  {
    role: "Web Developer",
    company: "Codedrill Infotech",
    period: "Aug 2019 – Mar 2022",
    location: "India",
    points: [
      "Built backend modules and web applications end-to-end: database design, features and production fixes.",
      "Developed full-stack web applications with PHP/Laravel.",
    ],
  },
];

// Used by the light design's "What I do" section.
export const whatIDo = [
  "Design event-driven microservices with Node.js, TypeScript and RabbitMQ",
  "Build secure, multi-tenant REST & GraphQL APIs with auth and role-based access",
  "Tune MySQL / PostgreSQL and add Redis caching so APIs stay fast under load",
  "Ship reliably with Docker, Nginx, PM2 and CI/CD pipelines",
];

// Hover cards on the "My stack in action" diagram (light design). Keep these factual.
export const stackNotes: Record<string, { title: string; text: string }> = {
  next: { title: "Next.js / React frontends", text: "Partnered with frontend teams to design the APIs behind dashboards, content calendars and analytics." },
  nginx: { title: "Nginx", text: "Dockerised deployments behind Nginx with SSL on Linux production servers, plus load balancing." },
  "api-gateway": { title: "Multi-tenant REST APIs", text: "Secure REST APIs with authentication, authorisation and role-based access (Owner, Admin, Team Lead, Member) for enterprise customers." },
  "graphql-api": { title: "GraphQL APIs", text: "Designed REST and GraphQL APIs for distributed, event-driven Node.js services." },
  "php-services": { title: "PHP · Laravel · CodeIgniter", text: "Built full-stack web apps end-to-end from 2019 to 2022: database design, features and production fixes for live clients." },
  cron: { title: "Scheduled jobs", text: "Combined streaming and batch ingestion with scheduled jobs to process millions of advertising records." },
  rabbitmq: { title: "RabbitMQ re-architecture", text: "Replaced bulk data storage with real-time, queue-driven processing, cutting server costs by 50%." },
  retry: { title: "Fault tolerance", text: "Retry mechanisms, queue management and dead-letter handling, so one failing job never blocks the pipeline." },
  googleads: { title: "Google Ads API (GAQL)", text: "Deep integration syncing MCC hierarchies, campaigns, ads, keywords, search terms, assets and performance metrics." },
  workers: { title: "Async workers", text: "Distributed workers that keep memory usage and Google Ads API rate limits under control, managed by PM2." },
  mysql: { title: "MySQL optimisation", text: "Indexing, partition-friendly schema design and bulk processing to keep queries fast at scale." },
  postgres: { title: "PostgreSQL", text: "Relational schema design and query optimisation for multi-tenant data." },
  redis: { title: "Redis caching & queues", text: "Caching to cut external API dependency and speed up responses; job queues for reliable scheduled publishing." },
  elastic: { title: "Elasticsearch", text: "Centralised logging and monitoring across services. The log stream below gives you a feel for it." },
  cicd: { title: "CI/CD", text: "Drove CI/CD and containerisation (Docker, PM2) for reliable releases, 4 to 8 times a month." },
};

export const education = [
  { degree: "Master of Computer Applications", school: "Uttarakhand Technical University", level: "Postgraduate", year: "2018" },
  { degree: "Bachelor of Computer Applications", school: "HNB Garhwal University", level: "Undergraduate", year: "2016" },
];
