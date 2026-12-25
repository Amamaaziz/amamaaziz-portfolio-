import {
  Award, Briefcase, FileDown, FileText, FolderKanban, GraduationCap, Layers,
  LayoutDashboard, Mail, Search, Settings, Share2, ShieldCheck, Sparkles, UserRound,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  ready: boolean;
  phase?: string;
}

// Flip `ready` to true as each module ships. Logout is a button in the shell.
export const ADMIN_NAV: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard, ready: true },
  { label: "Profile Management", href: "/admin/profile", icon: UserRound, ready: true },
  { label: "About Me", href: "/admin/about", icon: FileText, ready: true },
  { label: "Skills Management", href: "/admin/skills", icon: Sparkles, ready: true },
  { label: "Projects Management", href: "/admin/projects", icon: FolderKanban, ready: true },
  { label: "Experience Management", href: "/admin/experience", icon: Briefcase, ready: true },
  { label: "Education Management", href: "/admin/education", icon: GraduationCap, ready: true },
  { label: "Certifications", href: "/admin/certifications", icon: Award, ready: true },
  { label: "Services Management", href: "/admin/services", icon: Layers, ready: true },
  { label: "Contact Messages", href: "/admin/messages", icon: Mail, ready: true },
  { label: "Social Links", href: "/admin/social", icon: Share2, ready: true },
  { label: "Resume Management", href: "/admin/resume", icon: FileDown, ready: true },
  { label: "Website Settings", href: "/admin/settings", icon: Settings, ready: true },
  { label: "SEO Settings", href: "/admin/seo", icon: Search, ready: true },
  { label: "Admin Profile", href: "/admin/account", icon: ShieldCheck, ready: true },
];