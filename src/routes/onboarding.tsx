import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { BrandLogo } from "@/components/app/BrandLogo";
import { ONBOARDING } from "@/data/content";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [{ title: "Welcome – ACL Inspects Lawncare" }],
  }),
  component: OnboardingScreen,
});

function OnboardingScreen() {
  const navigate = useNavigate();
  const { markOnboarded } = useApp();
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const last = index === ONBOARDING.length - 1;
  const slide = ONBOARDING[index];

  const finish = () => {
    markOnboarded();
    void navigate({ to: "/login", replace: true });
  };

  const next = () => {
    if (last) finish();
    else setIndex((i) => Math.min(ONBOARDING.length - 1, i + 1));
  };

  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (startX.current == null) return;
    const dx = (e.changedTouches[0]?.clientX ?? 0) - startX.current;
    if (dx < -48) next();
    else if (dx > 48) setIndex((i) => Math.max(0, i - 1));
    startX.current = null;
  };

  return (
    <div
      className="relative h-full min-h-0 flex-1 overflow-hidden bg-[#062c1d]"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <img
        key={slide.image}
        src={slide.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-[#041f14]/95" />

      <div className="relative z-10 flex h-full flex-col px-5 pt-[var(--safe-top)] pb-[max(20px,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between">
          <BrandLogo variant="white" className="h-10 w-auto" />
          <button
            type="button"
            onClick={finish}
            className="pressable h-11 rounded-full bg-white/15 px-4 text-[15px] font-semibold text-white backdrop-blur-md"
          >
            Skip
          </button>
        </div>

        <div className="mt-auto pb-2">
          <div className="mb-5 flex items-center gap-2">
            {ONBOARDING.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-7 bg-accent" : "w-1.5 bg-white/45"
                }`}
              />
            ))}
          </div>

          <h1 className="font-display text-[34px] font-bold leading-[1.12] tracking-tight text-white drop-shadow-sm">
            {slide.heading}
          </h1>
          <p className="mt-3 max-w-[34ch] text-[17px] leading-relaxed text-white/92">
            {slide.text}
          </p>

          <button
            type="button"
            onClick={next}
            className="pressable mt-7 flex h-[54px] w-full items-center justify-center rounded-xl bg-accent text-[17px] font-semibold text-accent-foreground shadow-[0_12px_28px_rgba(163,230,53,0.28)]"
          >
            {last ? "Get Started" : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}
