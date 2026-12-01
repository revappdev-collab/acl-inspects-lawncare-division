import { Outlet, createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function AppLayout() {
  const { setHideTabBar } = useApp();

  useEffect(() => {
    setHideTabBar(false);
  }, [setHideTabBar]);

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
      <Outlet />
    </div>
  );
}
