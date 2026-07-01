import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "project-management",
    name: "Project Management",
    description:
      "Tools that help teams plan work, track tasks, and hit deadlines — from lightweight kanban boards to full portfolio management.",
  },
  {
    slug: "crm",
    name: "CRM & Sales",
    description:
      "Customer relationship platforms for managing pipelines, contacts, deals, and revenue operations.",
  },
  {
    slug: "email-marketing",
    name: "Email Marketing",
    description:
      "Platforms for building lists, automating campaigns, and measuring email and lifecycle marketing performance.",
  },
  {
    slug: "design",
    name: "Design & Creative",
    description:
      "Design, prototyping, and visual content tools for teams, marketers, and product designers.",
  },
  {
    slug: "writing-ai",
    name: "Writing & AI Content",
    description:
      "AI writing assistants, grammar tools, and content generation platforms for marketing and copy.",
  },
  {
    slug: "seo",
    name: "SEO & Analytics",
    description:
      "Search, keyword, backlink, and web analytics tools for organic growth and measurement.",
  },
  {
    slug: "automation",
    name: "Automation & No-Code",
    description:
      "Workflow automation, no-code databases, and integration platforms that connect your stack.",
  },
  {
    slug: "website-builder",
    name: "Website & E-commerce",
    description:
      "Website builders, CMS platforms, and e-commerce solutions for launching and selling online.",
  },
  {
    slug: "finance",
    name: "Finance & Payments",
    description:
      "Accounting, invoicing, and payment platforms for freelancers, SMBs, and finance teams.",
  },
  {
    slug: "hr",
    name: "HR & Payroll",
    description:
      "People platforms for hiring, onboarding, payroll, and benefits administration.",
  },
  {
    slug: "communication",
    name: "Communication & Meetings",
    description:
      "Chat, video conferencing, scheduling, and async messaging tools for distributed teams.",
  },
  {
    slug: "support",
    name: "Customer Support",
    description:
      "Help desks, live chat, and support platforms for managing customer conversations at scale.",
  },
  {
    slug: "security",
    name: "Security & Utilities",
    description:
      "Password managers, e-signature, and productivity utilities that keep teams safe and efficient.",
  },
  {
    slug: "web-tools",
    name: "Free Web Tools",
    description:
      "Free, no-signup web apps and calculators — converters, PDF and file utilities, budgeting and cost calculators — that run in your browser and get a job done fast.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
