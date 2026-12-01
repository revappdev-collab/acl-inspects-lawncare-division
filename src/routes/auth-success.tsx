import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { BrandLogo } from "@/components/app/BrandLogo";
import { LinkButton } from "@/components/app/primitives";
import { BRAND } from "@/config/brand";
import { IMAGES } from "@/data/content";

export const Route = createFileRoute("/auth-success")({
  head: () => ({
    meta: [{ title: "You're In – ACL Inspects Lawncare" }],
  }),
  component: AuthSuccessScreen,
});

function AuthSuccessScreen() {
  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col overflow-hidden bg-[#062c1d]">
      <img
        src={IMAGES.homeHero}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#041f14]/50 via-[#062c1d]/85 to-[#041f14]" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pb-[max(20px,env(safe-area-inset-bottom))] pt-[max(12px,var(--safe-top))] text-center">
        <BrandLogo variant="white" className="mb-8 h-12 w-auto" />
        <div
          className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[0_12px_40px_rgba(163,230,53,0.35)]"
          style={{ animation: "splash-logo-in 700ms cubic-bezier(0.34, 1.56, 0.64, 1) both" }}
        >
          <Check size={36} strokeWidth={2.5} />
        </div>

        <h1 className="font-display text-[34px] font-bold tracking-tight text-white">
          You&apos;re all set
        </h1>
        <p className="mt-3 max-w-[300px] text-[16px] leading-relaxed text-white/85">
          Welcome to {BRAND.fullName}. Your lawncare account is ready.
        </p>

        <div className="mt-10 w-full max-w-sm">
          <LinkButton
            to="/app/home"
            full
            className="bg-accent text-accent-foreground shadow-[0_12px_28px_rgba(163,230,53,0.28)]"
          >
            Continue to Home
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
