import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { BrandLogo } from "@/components/app/BrandLogo";
import { BRAND } from "@/config/brand";
import { IMAGES } from "@/data/content";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/splash")({
  head: () => ({
    meta: [{ title: "ACL Inspects – Lawncare" }],
  }),
  component: SplashScreen,
});

function SplashScreen() {
  const navigate = useNavigate();
  const { onboarded, user, guest } = useApp();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!onboarded) {
        void navigate({ to: "/onboarding", replace: true });
      } else if (!user && !guest) {
        void navigate({ to: "/login", replace: true });
      } else {
        void navigate({ to: "/app/home", replace: true });
      }
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [onboarded, user, guest, navigate]);

  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col items-center justify-center overflow-hidden bg-[#062c1d] px-6">
      <img
        src={IMAGES.splashBg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#041f14]/55 via-[#062c1d]/75 to-[#041f14]/92" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex h-44 w-44 items-center justify-center">
          <span
            className="animate-splash-ring absolute inset-0 rounded-full border border-accent/40"
            aria-hidden
          />
          <span
            className="animate-splash-ring absolute inset-3 rounded-full border border-white/20"
            style={{ animationDelay: "0.45s" }}
            aria-hidden
          />
          <div className="relative">
            <BrandLogo
              variant="white"
              className="animate-splash-logo relative z-10 h-[7.5rem] w-auto max-w-[240px]"
            />
            <div
              className="animate-splash-shimmer pointer-events-none absolute inset-0 z-20 rounded-xl"
              aria-hidden
            />
          </div>
        </div>

        <p className="animate-splash-fade mt-6 max-w-[300px] text-center text-[16px] font-medium leading-relaxed text-white">
          {BRAND.tagline}
        </p>
      </div>

      <div
        className="absolute bottom-[max(48px,calc(env(safe-area-inset-bottom)+32px))] z-10 h-6 w-6 rounded-full border-2 border-white/25 border-t-accent"
        style={{ animation: "spin-ios 0.8s linear infinite" }}
        aria-label="Loading"
      />
    </div>
  );
}
