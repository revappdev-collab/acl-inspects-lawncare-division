import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  AppHeader,
  Button,
  PasswordInput,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app/profile/password")({
  component: PasswordScreen,
});

function PasswordScreen() {
  useEdgeSwipeBack();
  const navigate = useNavigate();
  const { pushToast } = useApp();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);

  const save = () => {
    void current;
    void next;
    void confirm;
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      pushToast("Password updated", undefined, "success");
      navigate({ to: "/app/profile" });
    }, 350);
  };

  return (
    <ScreenContainer>
      <AppHeader title="Change Password" back fallbackTo="/app/profile" />
      <div className="space-y-4 px-4 pb-10 pt-2">
        <PasswordInput
          label="Current Password"
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
          autoComplete="current-password"
        />
        <PasswordInput
          label="New Password"
          value={next}
          onChange={(e) => setNext(e.target.value)}
          autoComplete="new-password"
        />
        <PasswordInput
          label="Confirm New Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          autoComplete="new-password"
        />
        <Button full loading={saving} onClick={save}>
          Update Password
        </Button>
      </div>
    </ScreenContainer>
  );
}
