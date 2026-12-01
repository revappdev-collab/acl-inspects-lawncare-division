import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AuthScreen } from "@/components/app/AuthScreen";
import { Button } from "@/components/app/primitives";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/verify-otp")({
  head: () => ({
    meta: [{ title: "Verify Code – ACL Inspects Lawncare" }],
  }),
  component: VerifyOtpScreen,
});

const LENGTH = 6;

function VerifyOtpScreen() {
  const navigate = useNavigate();
  const { pushToast } = useApp();
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""));
  const [seconds, setSeconds] = useState(30);
  const [loading, setLoading] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [seconds]);

  const setDigit = (index: number, value: string) => {
    const char = value.replace(/\D/g, "").slice(-1);
    setDigits((prev) => {
      const next = [...prev];
      next[index] = char;
      return next;
    });
    if (char && index < LENGTH - 1) inputs.current[index + 1]?.focus();
  };

  const onKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const onPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH);
    if (!text) return;
    const next = Array(LENGTH)
      .fill("")
      .map((_, i) => text[i] ?? "");
    setDigits(next);
    inputs.current[Math.min(text.length, LENGTH - 1)]?.focus();
  };

  const onVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => window.setTimeout(r, 350));
    setLoading(false);
    void navigate({ to: "/reset-password" });
  };

  return (
    <AuthScreen
      title="Enter code"
      subtitle="We sent a 6-digit verification code to your email."
      footer={
        <Link to="/login" className="text-[15px] font-semibold text-accent">
          Back to Log In
        </Link>
      }
    >
      <form onSubmit={onVerify} className="space-y-5">
        <div className="flex justify-between gap-2" onPaste={onPaste}>
          {digits.map((digit, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el;
              }}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              maxLength={1}
              value={digit}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              className="h-14 w-11 rounded-xl border border-[#d4ddd8] bg-[#f7faf8] text-center text-[22px] font-semibold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              aria-label={`Digit ${i + 1}`}
            />
          ))}
        </div>

        <Button full type="submit" loading={loading}>
          Verify
        </Button>

        <div className="text-center text-[15px] text-text-secondary">
          {seconds > 0 ? (
            <span>Resend code in {seconds}s</span>
          ) : (
            <button
              type="button"
              className="pressable font-semibold text-primary"
              onClick={() => {
                setSeconds(30);
                pushToast("Code resent", "Check your email again.", "success");
              }}
            >
              Resend Code
            </button>
          )}
        </div>
      </form>
    </AuthScreen>
  );
}
