import { createFileRoute, redirect } from "@tanstack/react-router";

/** Welcome screen removed — redirect to Login. */
export const Route = createFileRoute("/welcome")({
  beforeLoad: () => {
    throw redirect({ to: "/login", replace: true });
  },
  component: () => null,
});
