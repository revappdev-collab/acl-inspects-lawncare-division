import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthField, AuthScreen, authInputClass } from "@/components/app/AuthScreen";
import { Button, PasswordInput } from "@/components/app/primitives";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [{ title: "Log In – ACL Inspects Lawncare" }],
  }),
  component: LoginScreen,
});

function LoginScreen() {
  const navigate = useNavigate();
  const { login, continueAsGuest, pushToast } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => window.setTimeout(r, 350));
    login(email, password);
    setLoading(false);
    void navigate({ to: "/app/home", replace: true });
  };

  return (
    <AuthScreen
      title="Welcome back"
      subtitle="Sign in to book services, manage your plan, and reach your crew."
      footer={
        <div className="space-y-3">
          <p className="text-[15px] text-white/85">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-semibold text-accent">
              Create Account
            </Link>
          </p>
          <button
            type="button"
            className="pressable text-[15px] font-medium text-white/70 underline-offset-2 hover:underline"
            onClick={() => {
              continueAsGuest();
              void navigate({ to: "/app/home", replace: true });
            }}
          >
            Continue as Guest
          </button>
        </div>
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
        <AuthField label="Password">
          <PasswordInput
            autoComplete="current-password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-[#d4ddd8] bg-[#f7faf8]"
          />
        </AuthField>

        <div className="mb-4 flex justify-end">
          <Link to="/forgot-password" className="pressable py-1 text-[14px] font-semibold text-primary">
            Forgot Password?
          </Link>
        </div>

        <Button full type="submit" loading={loading}>
          Log In
        </Button>

        <div className="my-4 flex items-center gap-3">
          <span className="h-px flex-1 bg-divider" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
            or
          </span>
          <span className="h-px flex-1 bg-divider" />
        </div>

        <div className="grid gap-2">
          <Button
            full
            type="button"
            variant="outline"
            onClick={() => pushToast("Coming soon", "Apple Sign In is on the way.")}
          >
            Continue with Apple
          </Button>
          <Button
            full
            type="button"
            variant="outline"
            onClick={() => pushToast("Coming soon", "Google Sign In is on the way.")}
          >
            Continue with Google
          </Button>
        </div>
      </form>
    </AuthScreen>
  );
}
