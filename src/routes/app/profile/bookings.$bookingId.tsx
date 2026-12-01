import { createFileRoute, notFound, useNavigate } from "@tanstack/react-router";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Phone,
  Receipt,
  RefreshCw,
  MessageSquare,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  AppHeader,
  Badge,
  Button,
  LinkButton,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { CONTACT } from "@/config/brand";
import { useApp, type Booking } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/profile/bookings/$bookingId")({
  component: BookingDetailScreen,
});

function formatBookingDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function statusTone(status: Booking["status"]) {
  if (status === "Confirmed") return "accent" as const;
  if (status === "Completed") return "success" as const;
  if (status === "Cancelled") return "danger" as const;
  return "default" as const;
}

function BookingDetailScreen() {
  useEdgeSwipeBack(true, "/app/profile");
  const navigate = useNavigate();
  const { bookingId } = Route.useParams();
  const { bookings, pushToast } = useApp();
  const booking = bookings.find((b) => b.id === bookingId);
  if (!booking) throw notFound();

  const canManage = booking.status === "Confirmed" || booking.status === "Pending";

  return (
    <ScreenContainer>
      <AppHeader
        title="Booking Detail"
        back
        fallbackTo="/app/profile"
        fallbackSearch={{ tab: "bookings" }}
      />

      <div className="space-y-5 px-4 pb-10 pt-3">
        {/* Hero */}
        <section className="overflow-hidden rounded-xl bg-primary p-5 text-primary-foreground shadow-[0_14px_32px_rgba(6,44,29,0.28)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
                {booking.requestId}
              </p>
              <h1 className="mt-1 font-display text-[28px] font-bold leading-tight">
                {booking.service}
              </h1>
            </div>
            <Badge
              tone={statusTone(booking.status)}
              className={cn(
                booking.status === "Confirmed" && "bg-accent text-accent-foreground",
                booking.status === "Pending" && "bg-white/15 text-white",
              )}
            >
              {booking.status}
            </Badge>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/10 px-3 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                Date
              </p>
              <p className="mt-0.5 text-[14px] font-semibold">{formatBookingDate(booking.date)}</p>
            </div>
            <div className="rounded-lg bg-white/10 px-3 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                Window
              </p>
              <p className="mt-0.5 text-[14px] font-semibold">{booking.timeWindow}</p>
            </div>
          </div>
        </section>

        {/* Details */}
        <section className="overflow-hidden rounded-xl border border-divider/80 bg-card shadow-[0_6px_16px_rgba(6,44,29,0.05)]">
          <DetailRow
            icon={<CalendarDays size={18} />}
            label="Service date"
            value={formatBookingDate(booking.date)}
          />
          <DetailRow
            icon={<Clock3 size={18} />}
            label="Time window"
            value={booking.timeWindow}
          />
          {booking.frequency ? (
            <DetailRow
              icon={<RefreshCw size={18} />}
              label="Frequency"
              value={booking.frequency}
            />
          ) : null}
          <DetailRow
            icon={<MapPin size={18} />}
            label="Service address"
            value={booking.address}
          />
          <DetailRow
            icon={<Receipt size={18} />}
            label="Estimated total"
            value={booking.amount}
            last
            emphasize
          />
        </section>

        <section className="rounded-xl border border-divider/80 bg-card p-4 shadow-[0_6px_16px_rgba(6,44,29,0.05)]">
          <h2 className="text-[17px] font-semibold text-foreground">What happens next</h2>
          <ol className="mt-3 space-y-3">
            {[
              "We confirm crew availability for your selected window.",
              "You get a reminder the day before service.",
              "After the visit, photo updates and invoice appear in your profile.",
            ].map((step, i) => (
              <li key={step} className="flex gap-3 text-[14px] leading-relaxed text-text-secondary">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        <Button
          full
          className="h-12"
          onClick={() =>
            navigate({
              to: "/app/profile/chat/$bookingId",
              params: { bookingId: booking.id },
            })
          }
        >
          <MessageSquare size={16} /> Chat about this booking
        </Button>

        {canManage ? (
          <div className="grid grid-cols-2 gap-2">
            <Button
              full
              variant="outline"
              className="h-12"
              onClick={() =>
                pushToast("Reschedule requested", "We’ll confirm a new window shortly.", "success")
              }
            >
              Reschedule
            </Button>
            <Button
              full
              variant="outline"
              className="h-12"
              onClick={() =>
                pushToast("Cancellation noted", "Your request was sent to the office.", "default")
              }
            >
              Cancel
            </Button>
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-2">
          <a href={`tel:${CONTACT.callTel}`} className="block">
            <Button full variant="secondary" className="h-12">
              <Phone size={16} /> Call
            </Button>
          </a>
          <a href={`sms:${CONTACT.textSms}`} className="block">
            <Button full variant="secondary" className="h-12">
              <MessageSquare size={16} /> Text
            </Button>
          </a>
        </div>

        <LinkButton to="/app/book" full className="h-12">
          Book Similar Service
        </LinkButton>

        <button
          type="button"
          onClick={() =>
            navigate({ to: "/app/profile", search: { tab: "bookings" } })
          }
          className="pressable w-full py-2 text-center text-[14px] font-semibold text-primary"
        >
          Back to My Bookings
        </button>
      </div>
    </ScreenContainer>
  );
}

function DetailRow({
  icon,
  label,
  value,
  last,
  emphasize,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  last?: boolean;
  emphasize?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 px-4 py-3.5",
        !last && "border-b border-divider/70",
      )}
    >
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-medium text-text-secondary">{label}</p>
        <p
          className={cn(
            "mt-0.5 text-[15px] leading-snug text-foreground",
            emphasize && "font-display text-[22px] font-bold text-primary",
          )}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
