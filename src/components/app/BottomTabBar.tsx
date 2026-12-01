import { Link, useRouterState } from "@tanstack/react-router";
import {
  CalendarPlus,
  CircleUserRound,
  Home,
  Leaf,
  Tag,
} from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { to: "/app/home", label: "Home", icon: Home },
  { to: "/app/services", label: "Services", icon: Leaf },
  { to: "/app/book", label: "Book", icon: CalendarPlus, emphasize: true },
  { to: "/app/pricing", label: "Pricing", icon: Tag },
  { to: "/app/profile", label: "Profile", icon: CircleUserRound },
] as const;

export function BottomTabBar({ hidden }: { hidden?: boolean }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (hidden) return null;

  return (
    <nav
      className="absolute inset-x-0 bottom-0 z-50 border-t border-white/10 bg-primary"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Primary"
    >
      <div className="grid grid-cols-5 px-1.5 pb-3 pt-3">
        {TABS.map((tab) => {
          const active =
            pathname === tab.to || pathname.startsWith(tab.to + "/");
          const Icon = tab.icon;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className="pressable flex flex-col items-center justify-center gap-1.5 py-0.5"
              aria-current={active ? "page" : undefined}
            >
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                  active && "bg-accent/20",
                  tab.emphasize && !active && "bg-white/10",
                )}
              >
                <Icon
                  size={tab.emphasize ? 22 : 20}
                  strokeWidth={active ? 2.5 : 1.9}
                  fill={active && !tab.emphasize ? "currentColor" : "none"}
                  className={cn(
                    active ? "text-accent" : "text-white/70",
                    tab.emphasize && !active && "text-accent/90",
                  )}
                />
              </span>
              <span
                className={cn(
                  "max-w-[68px] truncate text-[10px] font-semibold leading-none tracking-[0.01em]",
                  active ? "text-accent" : "text-white/65",
                )}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
