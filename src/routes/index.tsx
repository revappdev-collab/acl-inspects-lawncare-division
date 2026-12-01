import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ACL Inspects – Lawncare" },
      {
        name: "description",
        content: "Healthy Lawns. Clean Properties. Year-Round Care.",
      },
    ],
  }),
  component: IndexRedirect,
});

function IndexRedirect() {
  const navigate = useNavigate();
  const { onboarded, user, guest } = useApp();

  useEffect(() => {
    if (!onboarded) {
      void navigate({ to: "/splash", replace: true });
    } else if (!user && !guest) {
      void navigate({ to: "/login", replace: true });
    } else {
      void navigate({ to: "/app/home", replace: true });
    }
  }, [onboarded, user, guest, navigate]);

  return <div className="h-full min-h-0 flex-1 bg-[#062c1d]" aria-hidden />;
}
