import {
  Kanban,
  Handshake,
  Mail,
  Palette,
  PenLine,
  TrendingUp,
  Workflow,
  Globe,
  CreditCard,
  Users,
  MessagesSquare,
  Headset,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";

// Maps a category slug to its Lucide icon. Keeping this in one place means the
// data files stay icon-agnostic and the UI uses a consistent icon set.
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "project-management": Kanban,
  crm: Handshake,
  "email-marketing": Mail,
  design: Palette,
  "writing-ai": PenLine,
  seo: TrendingUp,
  automation: Workflow,
  "website-builder": Globe,
  finance: CreditCard,
  hr: Users,
  communication: MessagesSquare,
  support: Headset,
  security: ShieldCheck,
  "web-tools": Wrench,
};

export function CategoryIcon({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const Icon = CATEGORY_ICONS[slug] ?? Kanban;
  return <Icon className={className} strokeWidth={1.75} aria-hidden />;
}

// Re-export the specific UI icons used across the app so imports stay tidy.
export {
  Check,
  X,
  Search,
  Star,
  Trophy,
  CircleCheck,
  TriangleAlert,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";
