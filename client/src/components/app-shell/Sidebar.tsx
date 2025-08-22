import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Calendar,
  UserCheck,
  BookOpen,
  ClipboardList,
  FileText,
  Bell,
  HelpCircle,
  BarChart3,
  User,
  GraduationCap,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Timetable", href: "/timetable", icon: Calendar },
  { name: "Attendance", href: "/attendance", icon: UserCheck },
  { name: "Notes", href: "/notes", icon: BookOpen },
  { name: "Assignments", href: "/assignments", icon: ClipboardList },
  { name: "Exams", href: "/exams", icon: FileText },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Quizzes", href: "/quizzes", icon: HelpCircle },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const [location] = useLocation();

  return (
    <aside className={cn("bg-card border-r border-border", className)}>
      <div className="flex items-center gap-2 px-6 py-4 border-b border-border">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-lg font-semibold">College Portal</h1>
          <p className="text-xs text-muted-foreground">Government College</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;

          return (
            <Link key={item.name} href={item.href}>
              <a
                data-testid={`nav-${item.name.toLowerCase()}`}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                  isActive
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </a>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <Link href="/profile">
          <a
            data-testid="nav-profile"
            className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <User className="w-4 h-4" />
            Profile
          </a>
        </Link>
      </div>
    </aside>
  );
}
