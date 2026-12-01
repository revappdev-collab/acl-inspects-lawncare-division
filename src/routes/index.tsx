import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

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

  useEffect(() => {
    void navigate({ to: "/splash", replace: true });
  }, [navigate]);

  return <div className="h-full min-h-0 flex-1 bg-[#062c1d]" aria-hidden />;
}
