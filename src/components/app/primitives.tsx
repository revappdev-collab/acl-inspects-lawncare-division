import { Link, useRouter } from "@tanstack/react-router";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

export function ScreenContainer({
  children,
  className,
  scroll = true,
  padded = false,
  tabBarPadding = false,
  callBarPadding = false,
}: {
  children: ReactNode;
  className?: string;
  scroll?: boolean;
  padded?: boolean;
  tabBarPadding?: boolean;
  callBarPadding?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full min-h-0 flex-1 flex-col bg-background",
        className,
      )}
    >
      <div
        data-screen-scroll={scroll ? "" : undefined}
        className={cn(
          "min-h-0 flex-1",
          scroll && "overflow-y-auto overscroll-y-contain no-scrollbar [-webkit-overflow-scrolling:touch]",
          padded && "px-4",
          /* Native: content clears tab bar + 8pt gap */
          tabBarPadding && "pb-[calc(var(--tab-height)+var(--safe-bottom)+8px)]",
          callBarPadding && "pb-[calc(var(--tab-height)+var(--safe-bottom)+64px)]",
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** Native iOS navigation bar: 44pt row, centered 17pt semibold title, 44pt actions. */
export function AppHeader({
  title,
  large = false,
  back = false,
  backLabel,
  right,
  transparent,
  scrolled,
  fallbackTo = "/app/home",
  fallbackSearch,
  className,
  children,
}: {
  title?: string;
  large?: boolean;
  back?: boolean;
  backLabel?: string;
  right?: ReactNode;
  transparent?: boolean;
  scrolled?: boolean;
  fallbackTo?: string;
  fallbackSearch?: Record<string, unknown>;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 shrink-0",
        transparent ? "bg-transparent" : "ios-blur",
        !transparent && "hairline-b",
        scrolled && "hairline-b",
        className,
      )}
      style={{ paddingTop: "var(--safe-top)" }}
    >
      <div
        className="relative flex items-center px-2"
        style={{ height: "var(--header-height)" }}
      >
        <div className="relative z-50 flex min-h-12 min-w-[56px] items-center justify-start">
          {back ? (
            <BackButton
              label={backLabel}
              fallbackTo={fallbackTo}
              fallbackSearch={fallbackSearch}
            />
          ) : null}
        </div>
        <div className="pointer-events-none absolute inset-x-[76px] flex h-full items-center justify-center">
          {title ? (
            <h1 className="max-w-full truncate px-1 text-center text-[17px] font-semibold leading-none tracking-[-0.01em] text-foreground">
              {title}
            </h1>
          ) : null}
        </div>
        <div className="relative z-40 ml-auto flex min-h-12 min-w-[56px] items-center justify-end gap-0.5">
          {right}
        </div>
      </div>
      {children ? (
        <div className={cn(large ? "px-4 pb-2" : null)}>{children}</div>
      ) : null}
    </header>
  );
}

export function LargeTitleHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="px-4 pb-2 pt-1">
      <h1 className="text-[34px] font-bold leading-[41px] tracking-[0.37px] text-foreground">
        {title}
      </h1>
      {children}
    </div>
  );
}

export function BackButton({
  label,
  fallbackTo = "/app/home",
  fallbackSearch,
  className,
}: {
  label?: string;
  fallbackTo?: string;
  fallbackSearch?: Record<string, unknown>;
  className?: string;
}) {
  const router = useRouter();

  return (
    <button
      type="button"
      aria-label="Back"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        // Always go to the explicit parent. history.back() fails often after
        // splash → onboarding → login replace navigations.
        void router.navigate({
          to: (fallbackTo || "/app/home") as "/app/home",
          search: fallbackSearch as never,
        });
      }}
      className={cn(
        "pressable relative z-50 inline-flex h-11 min-w-11 touch-manipulation items-center justify-center gap-0.5 rounded-xl",
        "border border-primary/10 bg-primary/[0.06] px-2.5 py-2 text-[17px] font-normal text-primary",
        "shadow-[0_1px_0_rgba(6,44,29,0.04)] backdrop-blur-sm",
        "active:bg-primary/15",
        className,
      )}
    >
      <ChevronLeft size={24} strokeWidth={2.5} className="shrink-0" aria-hidden />
      {label ? <span className="pr-1">{label}</span> : null}
    </button>
  );
}

export function IconButton({
  icon: Icon,
  label,
  onClick,
  className,
}: {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "pressable inline-flex h-11 w-11 items-center justify-center rounded-full text-primary",
        className,
      )}
    >
      <Icon size={24} strokeWidth={1.8} />
    </button>
  );
}

export function Button({
  children,
  variant = "primary",
  full,
  loading,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "tint" | "destructive";
  full?: boolean;
  loading?: boolean;
}) {
  const styles = {
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    outline: "border border-divider bg-surface text-foreground",
    ghost: "bg-transparent text-primary",
    tint: "bg-primary/10 text-primary",
    destructive: "bg-destructive text-destructive-foreground",
  }[variant];
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      className={cn(
        "pressable inline-flex h-[50px] items-center justify-center gap-2 rounded-[10px] px-4 text-[17px] font-semibold disabled:opacity-50",
        styles,
        full && "w-full",
        className,
      )}
    >
      {loading ? <Loader2 className="animate-spin" size={18} /> : null}
      {children}
    </button>
  );
}

export function LinkButton({
  to,
  children,
  variant = "primary",
  full,
  className,
  search,
  params,
}: {
  to: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "tint";
  full?: boolean;
  className?: string;
  search?: Record<string, unknown>;
  params?: Record<string, string>;
}) {
  const styles = {
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    outline: "border border-divider bg-surface text-foreground",
    ghost: "bg-transparent text-primary",
    tint: "bg-primary/10 text-primary",
  }[variant];
  return (
    <Link
      to={to as "/"}
      search={search}
      params={params}
      className={cn(
        "pressable inline-flex h-[50px] items-center justify-center gap-2 rounded-[10px] px-4 text-center text-[17px] font-semibold",
        styles,
        full && "w-full",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    error?: string;
    clearable?: boolean;
    onClear?: () => void;
  }
>(function Input({ label, error, className, clearable, onClear, value, ...props }, ref) {
  return (
    <label className="block w-full">
      {label ? (
        <span className="mb-1.5 block text-[13px] font-medium text-text-secondary">{label}</span>
      ) : null}
      <div className="relative">
        <input
          ref={ref}
          value={value}
          {...props}
          className={cn(
            "h-[50px] w-full rounded-lg border border-divider bg-surface px-4 text-[16px] text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20",
            clearable && "pr-11",
            error && "border-destructive",
            className,
          )}
        />
        {clearable && value ? (
          <button
            type="button"
            aria-label="Clear"
            onClick={onClear}
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground"
          >
            <X size={16} />
          </button>
        ) : null}
      </div>
      {error ? <span className="mt-1 block text-[13px] text-destructive">{error}</span> : null}
    </label>
  );
});

export function TextArea({
  label,
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) {
  return (
    <label className="block w-full">
      {label ? (
        <span className="mb-1.5 block text-[13px] font-medium text-text-secondary">{label}</span>
      ) : null}
      <textarea
        {...props}
        className={cn(
          "min-h-[110px] w-full resize-none rounded-xl border border-divider bg-surface px-4 py-3 text-[16px] text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20",
          className,
        )}
      />
    </label>
  );
}

export function Card({
  children,
  className,
  padded = true,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
  onClick?: () => void;
}) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "w-full overflow-hidden rounded-xl border border-divider/80 bg-card text-left text-card-foreground shadow-[0_6px_16px_rgba(6,44,29,0.05)]",
        padded && "p-4",
        onClick && "pressable",
        className,
      )}
    >
      {children}
    </Comp>
  );
}

export function ListItem({
  title,
  subtitle,
  leading,
  trailing,
  chevron,
  onClick,
  destructive,
  className,
}: {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  chevron?: boolean;
  onClick?: () => void;
  destructive?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "pressable flex min-h-11 w-full items-center gap-3 bg-card px-4 py-3 text-left",
        className,
      )}
    >
      {leading}
      <div className="min-w-0 flex-1">
        <div className={cn("truncate text-[17px]", destructive ? "text-destructive" : "text-foreground")}>
          {title}
        </div>
        {subtitle ? (
          <div className="mt-0.5 truncate text-[15px] text-text-secondary">{subtitle}</div>
        ) : null}
      </div>
      {trailing}
      {chevron ? <ChevronRight size={18} className="shrink-0 text-muted-foreground/70" /> : null}
    </button>
  );
}

export function InsetGroupedList({
  header,
  footer,
  children,
  className,
}: {
  header?: string;
  footer?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("px-4", className)}>
      {header ? (
        <h2 className="mb-2 px-4 text-[13px] font-normal uppercase tracking-[0.02em] text-text-secondary">
          {header}
        </h2>
      ) : null}
      <div className="overflow-hidden rounded-xl bg-card shadow-[0_1px_0_var(--hairline)] [&>*+*]:border-t [&>*+*]:border-divider/70">
        {children}
      </div>
      {footer ? <p className="mt-2 px-4 text-[13px] text-text-secondary">{footer}</p> : null}
    </section>
  );
}

export function SegmentedControl({
  options,
  value,
  onChange,
  className,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex gap-1 rounded-xl border border-primary/10 bg-primary/[0.06] p-1.5",
        className,
      )}
      role="tablist"
    >
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt)}
            className={cn(
              "pressable min-h-10 flex-1 rounded-lg px-3 text-[14px] font-semibold tracking-[-0.01em] transition-colors",
              active
                ? "bg-primary text-primary-foreground shadow-[0_4px_12px_rgba(6,44,29,0.22)]"
                : "bg-transparent text-text-secondary hover:text-foreground",
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export function Chip({
  children,
  active,
  onClick,
  className,
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "pressable inline-flex h-9 shrink-0 items-center rounded-lg px-3.5 text-[14px] font-medium",
        active ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "success" | "accent" | "warning" | "danger";
  className?: string;
}) {
  const tones = {
    default: "bg-muted text-foreground",
    success: "bg-success/15 text-success",
    accent: "bg-accent text-accent-foreground",
    warning: "bg-warning/20 text-foreground",
    danger: "bg-destructive/15 text-destructive",
  }[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
        tones,
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Stepper({
  value,
  min = 0,
  max = 10,
  onChange,
}: {
  value: number;
  min?: number;
  max?: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-divider">
      <button
        type="button"
        aria-label="Decrease"
        className="flex h-11 w-11 items-center justify-center text-[22px] text-primary"
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        −
      </button>
      <span className="min-w-10 text-center text-[17px] font-semibold">{value}</span>
      <button
        type="button"
        aria-label="Increase"
        className="flex h-11 w-11 items-center justify-center text-[22px] text-primary"
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-[31px] w-[51px] rounded-full transition-colors",
        checked ? "bg-success" : "bg-[#e9e9eb]",
      )}
    >
      <span
        className={cn(
          "absolute top-[2px] left-[2px] h-[27px] w-[27px] rounded-full bg-white shadow transition-transform",
          checked && "translate-x-[20px]",
        )}
      />
    </button>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} />;
}

export function EmptyState({
  image,
  title,
  body,
  action,
}: {
  image?: string;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center px-8 py-12 text-center">
      {image ? (
        <img src={image} alt="" className="mb-5 h-36 w-36 object-contain" />
      ) : (
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-muted text-primary">
          <Check size={28} />
        </div>
      )}
      <h3 className="text-[20px] font-semibold text-foreground">{title}</h3>
      <p className="mt-2 max-w-[280px] text-[15px] leading-relaxed text-text-secondary">{body}</p>
      {action ? <div className="mt-6 w-full max-w-xs">{action}</div> : null}
    </div>
  );
}

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="absolute inset-0 z-[80] flex flex-col justify-end">
      <button
        type="button"
        aria-label="Dismiss"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />
      <div className="animate-sheet relative rounded-t-xl bg-surface px-4 pb-[max(16px,var(--safe-bottom))] pt-2 shadow-2xl">
        <div className="mx-auto mb-3 h-1.5 w-9 rounded-full bg-muted-foreground/30" />
        {title ? <h3 className="mb-3 text-center text-[17px] font-semibold">{title}</h3> : null}
        {children}
      </div>
    </div>
  );
}

export function ToastHost({
  toasts,
  onDismiss,
}: {
  toasts: { id: number; title: string; body?: string; tone?: string }[];
  onDismiss: (id: number) => void;
}) {
  if (!toasts.length) return null;
  return (
    <div className="pointer-events-none absolute inset-x-3 bottom-[calc(var(--tab-height)+env(safe-area-inset-bottom)+12px)] z-[90] flex flex-col gap-2">
      {toasts.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onDismiss(t.id)}
          className={cn(
            "pointer-events-auto animate-toast flex min-h-12 items-center rounded-xl px-4 py-3 text-left shadow-lg ios-blur hairline-t",
            t.tone === "error" && "border border-destructive/30",
            t.tone === "success" && "border border-success/30",
          )}
        >
          <div className="min-w-0 flex-1">
            <div className="text-[15px] font-semibold text-foreground">{t.title}</div>
            {t.body ? <div className="text-[13px] text-text-secondary">{t.body}</div> : null}
          </div>
        </button>
      ))}
    </div>
  );
}

export function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="px-4 pb-2">
      <div className="mb-1 flex justify-between text-[12px] font-medium text-text-secondary">
        <span>
          Step {step} of {total}
        </span>
        <span>{pct}%</span>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function useEdgeSwipeBack(enabled = true, fallbackTo = "/app/home") {
  const router = useRouter();
  const startX = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const onStart = (e: TouchEvent) => {
      const x = e.touches[0]?.clientX ?? 0;
      if (x < 28) startX.current = x;
      else startX.current = null;
    };
    const onEnd = (e: TouchEvent) => {
      if (startX.current == null) return;
      const x = e.changedTouches[0]?.clientX ?? 0;
      if (x - startX.current > 72) {
        void router.navigate({ to: (fallbackTo || "/app/home") as "/app/home" });
      }
      startX.current = null;
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [enabled, fallbackTo, router]);
}

export function PasswordInput(
  props: Omit<React.ComponentProps<typeof Input>, "type"> & { label?: string },
) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={show ? "text" : "password"} className={cn(props.className, "pr-16")} />
      <button
        type="button"
        className="absolute right-3 bottom-[11px] text-[15px] font-medium text-primary"
        onClick={() => setShow((s) => !s)}
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}
