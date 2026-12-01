import { BRAND } from "@/config/brand";
import { IMAGES } from "@/data/content";
import { cn } from "@/lib/utils";

/** Use white logo on dark backgrounds; color logo on light backgrounds. */
export function BrandLogo({
  variant = "auto",
  className,
  alt = BRAND.fullName,
}: {
  variant?: "color" | "white" | "auto";
  className?: string;
  alt?: string;
}) {
  const src =
    variant === "white"
      ? IMAGES.logoWhite
      : variant === "color"
        ? IMAGES.logo
        : IMAGES.logo;

  return (
    <img
      src={src}
      alt={alt}
      className={cn("h-auto w-auto object-contain", className)}
    />
  );
}
