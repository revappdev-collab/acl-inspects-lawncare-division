import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthField, AuthScreen, authInputClass } from "@/components/app/AuthScreen";
import { Button } from "@/components/app/primitives";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [{ title: "Forgot Password – ACL Inspects Lawncare" }],
  }),
  component: ForgotPasswordScreen,
});

function ForgotPasswordScreen() {
  const navigate = useNavigate();
  const { pushToast } = useApp();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => window.setTimeout(r, 350));
    setLoading(false);
    pushToast("Code sent", "Check your email for a verification code.", "success");
    void navigate({ to: "/verify-otp" });
  };

  return (
    <AuthScreen
      title="Reset password"
      subtitle="Enter your email and we’ll send a 6-digit verification code."
      footer={
        <Link to="/login" className="text-[15px] font-semibold text-accent">
          Back to Log In
        </Link>
      }
    >
      <form onSubmit={onSubmit} className="space-y-1">
        <AuthField label="Email">
          <input
            className={authInputClass}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </AuthField>
        <Button full type="submit" loading={loading} className="mt-3">
          Send Code
        </Button>
      </form>
    </AuthScreen>
  );
}
