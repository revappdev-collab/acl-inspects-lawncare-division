import type { ReactNode } from "react";
import { BrandLogo } from "./BrandLogo";
import { BRAND } from "@/config/brand";
import { IMAGES } from "@/data/content";
import { cn } from "@/lib/utils";

/** Full-bleed brand auth shell: dark green gradient + white logo. */
export function AuthScreen({
  children,
  title,
  subtitle,
  footer,
  className,
}: {
  children: ReactNode;
  title: string;
  subtitle?: string;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col overflow-hidden bg-[#062c1d]">
      <img
        src={IMAGES.homeHero}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#041f14]/40 via-[#062c1d]/88 to-[#041f14]" />
      <div className="pointer-events-none absolute -right-16 top-24 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-32 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

      <div
        className={cn(
          "relative z-10 flex min-h-0 flex-1 flex-col px-5 pt-[max(12px,var(--safe-top))] pb-[max(20px,env(safe-area-inset-bottom))]",
          className,
        )}
      >
        <div className="mb-6 flex flex-col items-center pt-2">
          <BrandLogo variant="white" className="h-14 w-auto max-w-[200px]" />
          <p className="mt-3 text-center text-[12px] font-medium uppercase tracking-[0.18em] text-accent">
            {BRAND.division}
          </p>
        </div>

        <div className="mb-5 text-center">
          <h1 className="font-display text-[32px] font-bold leading-tight text-white">{title}</h1>
          {subtitle ? (
            <p className="mt-2 text-[15px] leading-relaxed text-white/80">{subtitle}</p>
          ) : null}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto no-scrollbar [-webkit-overflow-scrolling:touch]">
          <div className="rounded-xl border border-white/12 bg-white/95 p-4 shadow-[0_20px_48px_rgba(0,0,0,0.32)] backdrop-blur-xl">
            {children}
          </div>
          {footer ? <div className="mt-5 pb-2 text-center">{footer}</div> : null}
        </div>
      </div>
    </div>
  );
}

export function AuthField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="mb-3 block w-full last:mb-0">
      <span className="mb-1.5 block text-[13px] font-semibold text-[#3d5248]">{label}</span>
      {children}
    </label>
  );
}

export const authInputClass =
  "h-[52px] w-full rounded-xl border border-[#d4ddd8] bg-[#f7faf8] px-4 text-[16px] text-[#090d0c] outline-none placeholder:text-[#3d5248]/55 focus:border-[#062c1d] focus:ring-2 focus:ring-[#062c1d]/15";
