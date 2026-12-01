import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

/** Visits merged into My Bookings — keep route for old links. */
export const Route = createFileRoute("/app/profile/visits")({
  component: VisitsRedirect,
});

function VisitsRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    void navigate({
      to: "/app/profile",
      search: { tab: "bookings" },
      replace: true,
    });
  }, [navigate]);

  return <div className="h-full min-h-0 flex-1 bg-background" aria-hidden />;
}
