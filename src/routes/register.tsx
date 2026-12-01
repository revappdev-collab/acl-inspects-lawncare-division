import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthField, AuthScreen, authInputClass } from "@/components/app/AuthScreen";
import { Button, PasswordInput, Sheet } from "@/components/app/primitives";
import { PROPERTY_TYPES } from "@/data/content";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [{ title: "Create Account – ACL Inspects Lawncare" }],
  }),
  component: RegisterScreen,
});

function RegisterScreen() {
  const navigate = useNavigate();
  const { register } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [propertyType, setPropertyType] = useState<string>(PROPERTY_TYPES[0]);
  const [accepted, setAccepted] = useState(true);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => window.setTimeout(r, 350));
    register({
      name,
      email,
      phone,
      password: password || confirm || "demo",
      propertyType,
    });
    setLoading(false);
    void navigate({ to: "/auth-success", replace: true });
  };

  return (
    <>
      <AuthScreen
        title="Create account"
        subtitle="Join ACL Inspects for dependable year-round property care."
        footer={
          <p className="text-[15px] text-white/85">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-accent">
              Log In
            </Link>
          </p>
        }
      >
        <form onSubmit={onSubmit} className="space-y-1">
          <AuthField label="Full Name">
            <input
              className={authInputClass}
              autoComplete="name"
              placeholder="Alex Morgan"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </AuthField>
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
          <AuthField label="Phone">
            <input
              className={authInputClass}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="(301) 555-0142"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </AuthField>
          <AuthField label="Password">
            <PasswordInput
              autoComplete="new-password"
              placeholder="Create a password"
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

          <AuthField label="Property Type">
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="pressable flex h-[52px] w-full items-center justify-between rounded-xl border border-[#d4ddd8] bg-[#f7faf8] px-4 text-left text-[16px] text-foreground"
            >
              <span>{propertyType}</span>
              <span className="text-text-secondary">›</span>
            </button>
          </AuthField>

          <label className="mb-4 mt-2 flex items-start gap-3">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="mt-1 h-5 w-5 rounded border-divider accent-primary"
            />
            <span className="text-[13px] leading-relaxed text-text-secondary">
              I agree to the Terms of Service and Privacy Policy.
            </span>
          </label>

          <Button full type="submit" loading={loading}>
            Create Account
          </Button>
        </form>
      </AuthScreen>

      <Sheet open={pickerOpen} onClose={() => setPickerOpen(false)} title="Property Type">
        <div className="space-y-1 pb-2">
          {PROPERTY_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              className={`pressable flex h-12 w-full items-center rounded-xl px-3 text-left text-[17px] ${
                type === propertyType
                  ? "bg-primary/10 font-semibold text-primary"
                  : "text-foreground"
              }`}
              onClick={() => {
                setPropertyType(type);
                setPickerOpen(false);
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </Sheet>
    </>
  );
}
