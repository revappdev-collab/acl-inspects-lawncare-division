import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, ChevronRight, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Input,
  ProgressBar,
  ScreenContainer,
  TextArea,
} from "@/components/app/primitives";
import { COVERAGE } from "@/config/brand";
import {
  BOOK_SERVICES,
  FREQUENCIES,
  PROPERTY_TYPES,
} from "@/data/content";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/book/")({
  component: BookScreen,
});

const TOTAL_STEPS = 5;
const TIME_WINDOWS = ["Morning", "Afternoon", "Anytime"] as const;
const CONTACT_PREFS = ["Call", "Text", "Email"] as const;
const STATES = ["MD", "DC", "VA"] as const;

const STEP_TITLES = [
  "What do you need?",
  "Property & schedule",
  "Your details",
  "Review request",
  "Almost done",
] as const;

function BookScreen() {
  const navigate = useNavigate();
  const { booking, setBooking, submitBooking, user } = useApp();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const zipStatus = useMemo(() => {
    const z = booking.zip.trim();
    if (z.length < 5) return "idle" as const;
    const covered = (COVERAGE.coveredZips as readonly string[]).includes(z);
    return covered ? ("covered" as const) : ("uncovered" as const);
  }, [booking.zip]);

  const next = () => {
    if (step < TOTAL_STEPS) setStep((s) => s + 1);
  };

  const back = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const toggleService = (service: string) => {
    const exists = booking.services.includes(service);
    setBooking({
      services: exists
        ? booking.services.filter((s) => s !== service)
        : [...booking.services, service],
    });
  };

  const onSubmit = async () => {
    setSubmitting(true);
    setBooking({
      name: booking.name || user?.name || "",
      email: booking.email || user?.email || "",
      phone: booking.phone || user?.phone || "",
      propertyType: booking.propertyType || "Residential",
      frequency: booking.frequency || "Bi-weekly",
    });
    submitBooking();
    await new Promise((r) => setTimeout(r, 400));
    setSubmitting(false);
    navigate({ to: "/app/book/success" });
  };

  return (
    <ScreenContainer tabBarPadding>
      <header
        className="sticky top-0 z-40 ios-blur hairline-b"
        style={{ paddingTop: "var(--safe-top)" }}
      >
        <div className="flex h-12 items-center px-2">
          {step > 1 ? (
            <button
              type="button"
              onClick={back}
              className="pressable inline-flex h-11 min-w-11 items-center justify-center rounded-xl border border-primary/10 bg-primary/[0.06] px-3 text-[17px] font-medium text-primary backdrop-blur-sm active:bg-primary/15"
            >
              Back
            </button>
          ) : (
            <div className="w-[72px]" />
          )}
          <div className="min-w-0 flex-1 text-center">
            <div className="truncate text-[17px] font-semibold text-foreground">Smart Booking</div>
            <div className="truncate text-[11px] font-medium text-text-secondary">
              {STEP_TITLES[step - 1]}
            </div>
          </div>
          <div className="flex w-[72px] items-center justify-end pr-2 text-primary">
            <Sparkles size={16} aria-hidden />
          </div>
        </div>
        <ProgressBar step={step} total={TOTAL_STEPS} />
      </header>

      <div className="space-y-4 px-4 pb-[calc(var(--tab-height)+var(--safe-bottom)+96px)] pt-3">
        {step === 1 ? (
          <div className="space-y-5">
            <section>
              <p className="mb-2 text-[15px] text-text-secondary">Property type</p>
              <div className="grid grid-cols-2 gap-2">
                {PROPERTY_TYPES.map((type) => {
                  const active = booking.propertyType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setBooking({ propertyType: type })}
                      className={cn(
                        "pressable min-h-14 rounded-xl border px-3 text-left text-[14px] font-semibold",
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-divider bg-card text-foreground",
                      )}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </section>

            <section>
              <p className="mb-2 text-[15px] text-text-secondary">
                Services (pick any — or leave blank if unsure)
              </p>
              <div className="space-y-2">
                {BOOK_SERVICES.map((service) => {
                  const active = booking.services.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={cn(
                        "pressable flex min-h-12 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-[15px] font-medium",
                        active
                          ? "border-primary bg-primary/8 text-foreground"
                          : "border-divider bg-card text-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border",
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-divider bg-surface",
                        )}
                      >
                        {active ? <Check size={14} strokeWidth={3} /> : null}
                      </span>
                      {service}
                    </button>
                  );
                })}
              </div>
            </section>

            <section>
              <p className="mb-2 text-[15px] text-text-secondary">How often?</p>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {FREQUENCIES.map((freq) => {
                  const active = booking.frequency === freq;
                  return (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setBooking({ frequency: freq })}
                      className={cn(
                        "pressable shrink-0 rounded-lg px-4 py-2.5 text-[14px] font-semibold",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground",
                      )}
                    >
                      {freq}
                      {freq === "Bi-weekly" ? " · Default" : ""}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-3">
            <Input
              label="Job Address"
              value={booking.address1}
              onChange={(e) => setBooking({ address1: e.target.value })}
              placeholder="Street address"
            />
            <Input
              label="Apt / Suite / Gate (optional)"
              value={booking.address2}
              onChange={(e) => setBooking({ address2: e.target.value })}
              placeholder="Optional"
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="City"
                value={booking.city}
                onChange={(e) => setBooking({ city: e.target.value })}
                placeholder="City"
              />
              <div>
                <span className="mb-1.5 block text-[13px] font-medium text-text-secondary">
                  State
                </span>
                <div className="flex gap-1.5">
                  {STATES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setBooking({ state: st })}
                      className={cn(
                        "pressable h-[50px] flex-1 rounded-xl border text-[14px] font-semibold",
                        booking.state === st
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-divider bg-card text-foreground",
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <Input
                label="ZIP Code"
                inputMode="numeric"
                maxLength={5}
                value={booking.zip}
                onChange={(e) =>
                  setBooking({ zip: e.target.value.replace(/\D/g, "").slice(0, 5) })
                }
                placeholder="20781"
              />
              <div className="mt-2">
                {zipStatus === "covered" ? (
                  <Badge tone="success">Covered service area</Badge>
                ) : null}
                {zipStatus === "uncovered" ? (
                  <Badge tone="warning">We can still quote this address</Badge>
                ) : null}
              </div>
            </div>
            <Input
              label="Preferred Date"
              type="date"
              value={booking.date}
              onChange={(e) => setBooking({ date: e.target.value })}
            />
            <div>
              <span className="mb-1.5 block text-[13px] font-medium text-text-secondary">
                Time Window
              </span>
              <div className="grid grid-cols-3 gap-2">
                {TIME_WINDOWS.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setBooking({ timeWindow: w })}
                    className={cn(
                      "pressable h-11 rounded-xl border text-[14px] font-semibold",
                      booking.timeWindow === w
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-divider bg-card text-foreground",
                    )}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-3">
            <Input
              label="Full Name"
              value={booking.name || user?.name || ""}
              onChange={(e) => setBooking({ name: e.target.value })}
              placeholder="Your name"
            />
            <Input
              label="Email"
              type="email"
              value={booking.email || user?.email || ""}
              onChange={(e) => setBooking({ email: e.target.value })}
              placeholder="you@email.com"
            />
            <Input
              label="Phone"
              type="tel"
              value={booking.phone || user?.phone || ""}
              onChange={(e) => setBooking({ phone: e.target.value })}
              placeholder="(301) 555-0100"
            />
            <div>
              <span className="mb-1.5 block text-[13px] font-medium text-text-secondary">
                Preferred contact
              </span>
              <div className="grid grid-cols-3 gap-2">
                {CONTACT_PREFS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setBooking({ contactPref: p })}
                    className={cn(
                      "pressable h-11 rounded-xl border text-[14px] font-semibold",
                      booking.contactPref === p
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-divider bg-card text-foreground",
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <TextArea
              label="Notes (optional)"
              value={booking.message}
              onChange={(e) => setBooking({ message: e.target.value })}
              placeholder="Gate codes, pets, access notes…"
            />
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-3">
            <Card>
              <ReviewRow label="Property" value={booking.propertyType} onEdit={() => setStep(1)} />
              <ReviewRow
                label="Services"
                value={booking.services.join(", ") || "We'll help you choose"}
                onEdit={() => setStep(1)}
              />
              <ReviewRow label="Frequency" value={booking.frequency} onEdit={() => setStep(1)} />
              <ReviewRow
                label="Address"
                value={
                  [booking.address1, booking.address2, booking.city, booking.state, booking.zip]
                    .filter(Boolean)
                    .join(", ") || "Add address"
                }
                onEdit={() => setStep(2)}
              />
              <ReviewRow
                label="Schedule"
                value={`${booking.date || "Flexible"} · ${booking.timeWindow}`}
                onEdit={() => setStep(2)}
              />
              <ReviewRow
                label="Contact"
                value={`${booking.name || user?.name || "—"} · Prefer ${booking.contactPref}`}
                onEdit={() => setStep(3)}
                last
              />
            </Card>
            <Card className="border-accent/40 bg-accent/10">
              <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-primary">
                Starting estimate
              </p>
              <p className="mt-1 font-display text-[28px] font-semibold text-primary">From $60.00</p>
              <p className="mt-1 text-[14px] text-text-secondary">
                Final quote after a quick property review — no obligation.
              </p>
            </Card>
          </div>
        ) : null}

        {step === 5 ? (
          <div className="space-y-4 py-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Check size={28} strokeWidth={2.5} />
            </div>
            <h2 className="font-display text-[26px] font-bold text-foreground">Ready to send?</h2>
            <p className="mx-auto max-w-[280px] text-[15px] leading-relaxed text-text-secondary">
              We typically reply within 24 hours by {booking.contactPref.toLowerCase()}. You can
              edit anything before submitting.
            </p>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="pressable inline-flex items-center gap-1 text-[15px] font-semibold text-primary"
            >
              Review details <ChevronRight size={16} />
            </button>
          </div>
        ) : null}
      </div>

      <div
        className="absolute inset-x-0 z-40 border-t border-divider/80 bg-surface/95 px-4 pb-3 pt-3 ios-blur"
        style={{
          bottom: "calc(var(--tab-height) + var(--safe-bottom) + 12px)",
        }}
      >
        {step < TOTAL_STEPS ? (
          <Button full className="mb-1" onClick={next}>
            {step === 4 ? "Looks good" : "Continue"}
          </Button>
        ) : (
          <Button full className="mb-1" loading={submitting} onClick={onSubmit}>
            Send My Request
          </Button>
        )}
      </div>
    </ScreenContainer>
  );
}

function ReviewRow({
  label,
  value,
  onEdit,
  last,
}: {
  label: string;
  value: string;
  onEdit: () => void;
  last?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-3 py-3",
        !last && "border-b border-divider/70",
      )}
    >
      <div className="min-w-0">
        <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-text-secondary">
          {label}
        </p>
        <p className="mt-0.5 text-[15px] leading-snug text-foreground">{value}</p>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="pressable shrink-0 text-[15px] font-semibold text-primary"
      >
        Edit
      </button>
    </div>
  );
}
