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
  { to: "/app/pricing", label: "Plans & Pricing", icon: Tag },
  { to: "/app/profile", label: "Profile", icon: CircleUserRound },
] as const;

export function BottomTabBar({ hidden }: { hidden?: boolean }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (hidden) return null;

  return (
    <nav
      className="absolute inset-x-0 bottom-0 z-50 ios-blur hairline-t"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Primary"
    >
      <div className="grid h-[49px] grid-cols-5">
        {TABS.map((tab) => {
          const active =
            pathname === tab.to || pathname.startsWith(tab.to + "/");
          const Icon = tab.icon;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className="pressable flex flex-col items-center justify-center gap-0.5"
              aria-current={active ? "page" : undefined}
            >
              <Icon
                size={tab.emphasize ? 26 : 24}
                strokeWidth={active ? 2.4 : 1.8}
                fill={active ? "currentColor" : "none"}
                className={cn(
                  active ? "text-primary" : "text-text-secondary",
                  tab.emphasize && !active && "text-primary/80",
                )}
              />
              <span
                className={cn(
                  "max-w-[72px] truncate text-[10px] font-medium leading-tight",
                  active ? "text-primary" : "text-text-secondary",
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
