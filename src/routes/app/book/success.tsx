import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useEffect } from "react";
import { CallTextBar } from "@/components/app/CallTextBar";
import {
  Button,
  LinkButton,
  ScreenContainer,
} from "@/components/app/primitives";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app/book/success")({
  component: BookSuccessScreen,
});

function BookSuccessScreen() {
  const navigate = useNavigate();
  const { lastRequestId, pushToast, resetBooking } = useApp();

  useEffect(() => {
    // Keep request id visible; draft can be cleared after success.
    const t = window.setTimeout(() => resetBooking(), 800);
    return () => window.clearTimeout(t);
  }, [resetBooking]);

  const viewRequests = () => {
    pushToast("Requests", "Your booking request is on file. We'll reply within 24 hours.", "success");
    navigate({ to: "/app/profile" });
  };

  return (
    <ScreenContainer callBarPadding>
      <div
        className="flex min-h-full flex-col items-center justify-center px-6 pb-16 text-center"
        style={{ paddingTop: "var(--safe-top)" }}
      >
        <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-success/25" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-success text-white shadow-[0_12px_28px_rgba(103,166,113,0.35)]">
            <Check size={36} strokeWidth={3} className="animate-[scale-in_0.35s_ease-out]" />
          </span>
        </div>

        <h1 className="font-display text-[34px] font-bold leading-tight tracking-tight text-foreground">
          Request Sent
        </h1>
        <p className="mt-2 max-w-[300px] text-[16px] leading-relaxed text-text-secondary">
          We respond within 24 hours with your next steps and a clear quote.
        </p>

        <div className="mt-6 w-full max-w-sm rounded-xl border border-divider/80 bg-card px-4 py-4">
          <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-text-secondary">
            Request ID
          </p>
          <p className="mt-1 font-mono text-[20px] font-semibold tracking-wide text-primary">
            {lastRequestId || "ACL-————"}
          </p>
        </div>

        <div className="mt-8 w-full max-w-sm space-y-2.5">
          <Button full onClick={viewRequests}>
            View My Requests
          </Button>
          <LinkButton to="/app/home" variant="outline" full>
            Back Home
          </LinkButton>
        </div>
      </div>

      <CallTextBar collapsed />
    </ScreenContainer>
  );
}
