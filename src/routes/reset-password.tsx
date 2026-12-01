import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthField, AuthScreen } from "@/components/app/AuthScreen";
import { Button, PasswordInput } from "@/components/app/primitives";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [{ title: "Reset Password – ACL Inspects Lawncare" }],
  }),
  component: ResetPasswordScreen,
});

function ResetPasswordScreen() {
  const navigate = useNavigate();
  const { pushToast } = useApp();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => window.setTimeout(r, 350));
    setLoading(false);
    pushToast("Password updated", "You can now use your new password.", "success");
    void navigate({ to: "/auth-success", replace: true });
  };

  return (
    <AuthScreen title="New password" subtitle="Choose a password for your ACL Inspects account.">
      <form onSubmit={onSubmit} className="space-y-1">
        <AuthField label="New Password">
          <PasswordInput
            autoComplete="new-password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-[#d4ddd8] bg-[#f7faf8]"
          />
        </AuthField>
        <AuthField label="Confirm Password">
          <PasswordInput
            autoComplete="new-password"
            placeholder="Re-enter password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="border-[#d4ddd8] bg-[#f7faf8]"
          />
        </AuthField>
        <Button full type="submit" loading={loading} className="mt-3">
          Update Password
        </Button>
      </form>
    </AuthScreen>
  );
}
