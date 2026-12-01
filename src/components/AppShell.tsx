import { useRouterState } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { BottomTabBar } from "./app/BottomTabBar";
import { ToastHost } from "./app/primitives";
import { useApp } from "@/lib/store";

const TAB_ROOTS = [
  "/app/home",
  "/app/services",
  "/app/book",
  "/app/pricing",
  "/app/profile",
];

export function AppShell({ children }: { children: ReactNode }) {
  const { toasts, dismissToast, appearance, hideTabBar } = useApp();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const preferDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const dark = appearance === "dark" || (appearance === "system" && preferDark);
      root.classList.toggle("dark", dark);
    };
    apply();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [appearance]);

  // Every new screen opens from the top
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    document.querySelectorAll<HTMLElement>("[data-screen-scroll]").forEach((el) => {
      el.scrollTop = 0;
    });
    document
      .querySelectorAll<HTMLElement>(".phone-shell .overflow-y-auto")
      .forEach((el) => {
        el.scrollTop = 0;
      });
  }, [pathname]);

  const inApp = pathname.startsWith("/app");
  const normalized =
    pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const isTabRoot = TAB_ROOTS.some((t) => normalized === t);
  const showTabs = inApp && isTabRoot && !hideTabBar;

  return (
    <div className="phone-shell">
      <div className="relative flex h-full min-h-0 flex-col overflow-hidden">
        {children}
        {showTabs ? <BottomTabBar /> : null}
        <ToastHost toasts={toasts} onDismiss={dismissToast} />
      </div>
    </div>
  );
}
