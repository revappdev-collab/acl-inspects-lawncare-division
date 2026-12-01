import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  CalendarDays,
  ChevronRight,
  CreditCard,
  FileText,
  HelpCircle,
  LogOut,
  MapPin,
  MessageSquare,
  Pencil,
  Phone,
  Shield,
  Star,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import {
  AppHeader,
  Badge,
  Button,
  LinkButton,
  ScreenContainer,
  SegmentedControl,
  Sheet,
  Toggle,
} from "@/components/app/primitives";
import { CONTACT, PAYMENTS, STATS } from "@/config/brand";
import { useApp, type Booking } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/profile/")({
  validateSearch: (search: Record<string, unknown>) => ({
    tab: search.tab === "bookings" ? ("bookings" as const) : undefined,
  }),
  component: ProfileScreen,
});

function formatBookingDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function ProfileScreen() {
  const navigate = useNavigate();
  const { tab: tabSearch } = Route.useSearch();
  const {
    user,
    guest,
    plan,
    pushEnabled,
    setPushEnabled,
    logout,
    pushToast,
    bookings,
    notifications,
  } = useApp();
  const [tab, setTab] = useState(tabSearch === "bookings" ? "My Bookings" : "Overview");
  const [paymentsOpen, setPaymentsOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const isGuest = guest || !user;
  const initials = (user?.name ?? "G")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const unread = notifications.filter((n) => !n.read).length;
  const upcoming = bookings.filter(
    (b) => b.status === "Confirmed" || b.status === "Pending",
  ).length;

  const go = (to: string) => navigate({ to: to as "/app/home" });

  const restartAuthFlow = () => {
    logout();
    void navigate({ to: "/splash", replace: true });
  };

  return (
    <ScreenContainer tabBarPadding>
      <AppHeader
        title="Profile"
        right={
          !isGuest ? (
            <button
              type="button"
              aria-label="Edit profile"
              onClick={() => go("/app/profile/edit")}
              className="pressable flex h-12 w-12 items-center justify-center text-primary"
            >
              <Pencil size={20} />
            </button>
          ) : undefined
        }
      />

      <div className="space-y-5 px-4 pb-8 pt-3">
        <SegmentedControl
          options={["Overview", "My Bookings"]}
          value={tab}
          onChange={(value) => {
            setTab(value);
            void navigate({
              to: "/app/profile",
              search: value === "My Bookings" ? { tab: "bookings" } : {},
              replace: true,
            });
          }}
        />

        {tab === "My Bookings" ? (
          <MyBookingsPanel
            bookings={bookings}
            isGuest={isGuest}
            onBook={() => go("/app/book")}
            onLogin={() => go("/login")}
          />
        ) : (
          <>
            {/* Hero identity card */}
            <div className="relative overflow-hidden rounded-xl bg-primary p-5 text-primary-foreground shadow-[0_14px_32px_rgba(6,44,29,0.28)]">
              <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-accent/20" />
              <div className="pointer-events-none absolute -bottom-12 left-16 h-28 w-28 rounded-full bg-white/10" />

              <div className="relative flex items-center gap-4">
                <div className="flex h-[72px] w-[72px] items-center justify-center rounded-xl bg-accent text-[24px] font-bold text-accent-foreground shadow-md">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">
                    {isGuest ? "Guest mode" : user?.propertyType || "Member"}
                  </p>
                  <h2 className="mt-0.5 truncate font-display text-[28px] font-bold leading-tight">
                    {user?.name ?? "Guest"}
                  </h2>
                  <p className="mt-1 truncate text-[14px] text-primary-foreground/80">
                    {user?.email ?? "Browse services without an account"}
                  </p>
                </div>
              </div>

              {!isGuest && plan ? (
                <div className="relative mt-4 rounded-lg bg-white/10 px-3 py-2.5 backdrop-blur-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                        Current plan
                      </p>
                      <p className="text-[15px] font-semibold">{plan.name}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => go("/app/profile/plan")}
                      className="pressable rounded-lg bg-accent px-3 py-2 text-[13px] font-semibold text-accent-foreground"
                    >
                      Manage
                    </button>
                  </div>
                  <p className="mt-1 text-[13px] text-primary-foreground/75">
                    Next visit · {plan.nextVisit} · {plan.frequency}
                  </p>
                </div>
              ) : null}
            </div>

            {isGuest ? (
              <div className="rounded-xl border border-divider bg-card p-4 shadow-[0_6px_16px_rgba(6,44,29,0.05)]">
                <h3 className="text-[17px] font-semibold text-foreground">
                  Unlock your lawn dashboard
                </h3>
                <p className="mt-1 text-[14px] leading-relaxed text-text-secondary">
                  Sign in to track visits, save properties, and manage invoices.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <LinkButton to="/login" full>
                    Log In
                  </LinkButton>
                  <LinkButton to="/register" variant="outline" full>
                    Register
                  </LinkButton>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                <StatTile label="Reliability" value={STATS[0].value} />
                <StatTile label="Upcoming" value={String(upcoming)} />
                <StatTile label="Alerts" value={String(unread)} />
              </div>
            )}

            <section>
              <h3 className="mb-2 px-0.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-text-secondary">
                Quick actions
              </h3>
              <div className="grid grid-cols-4 gap-2">
                <QuickAction
                  icon={<CalendarDays size={20} />}
                  label="Bookings"
                  onClick={() => {
                    setTab("My Bookings");
                    void navigate({
                      to: "/app/profile",
                      search: { tab: "bookings" },
                      replace: true,
                    });
                  }}
                />
                <QuickAction
                  icon={<MessageSquare size={20} />}
                  label="Chat"
                  onClick={() => go("/app/profile/chat")}
                />
                <QuickAction
                  icon={<MapPin size={20} />}
                  label="Properties"
                  onClick={() => go("/app/profile/properties")}
                />
                <QuickAction
                  icon={<FileText size={20} />}
                  label="Invoices"
                  onClick={() => go("/app/profile/invoices")}
                />
              </div>
            </section>

            <MenuGroup title="Account">
              <MenuRow
                icon={<Pencil size={18} />}
                title="Edit Profile"
                onClick={() => go("/app/profile/edit")}
              />
              <MenuRow
                icon={<MessageSquare size={18} />}
                title="Chat"
                trailing={`${bookings.length} threads`}
                onClick={() => go("/app/profile/chat")}
              />
              <MenuRow
                icon={<Bell size={18} />}
                title="Notifications"
                trailing={unread > 0 ? `${unread} new` : undefined}
                onClick={() => go("/app/profile/notifications")}
              />
              <MenuRow
                icon={<CreditCard size={18} />}
                title="Payment Methods"
                onClick={() => setPaymentsOpen(true)}
              />
            </MenuGroup>

            <MenuGroup title="Support">
              <MenuRow
                icon={<Phone size={18} />}
                title="Call Us"
                trailing={CONTACT.callDisplay}
                onClick={() => {
                  window.location.href = `tel:${CONTACT.callTel}`;
                }}
              />
              <MenuRow
                icon={<MessageSquare size={18} />}
                title="Text Us"
                onClick={() => {
                  window.location.href = `sms:${CONTACT.textSms}`;
                }}
              />
              <MenuRow
                icon={<HelpCircle size={18} />}
                title="FAQ & Help"
                onClick={() => go("/app/faq")}
              />
              <MenuRow
                icon={<Star size={18} />}
                title="Rate the App"
                onClick={() => pushToast("Thanks!", "Rating prompt coming soon.")}
              />
            </MenuGroup>

            <MenuGroup title="Preferences">
              <div className="flex min-h-12 items-center gap-3 px-3.5 py-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Bell size={18} />
                </span>
                <div className="min-w-0 flex-1 text-[16px] font-medium text-foreground">
                  Push Notifications
                </div>
                <Toggle checked={pushEnabled} onChange={setPushEnabled} label="Push" />
              </div>
              <MenuRow
                icon={<Shield size={18} />}
                title="Privacy & Terms"
                onClick={() => pushToast("Legal", "Policies open here.")}
              />
            </MenuGroup>

            <div className="space-y-2 pt-1">
              <Button full variant="outline" onClick={restartAuthFlow}>
                <LogOut size={18} /> Log Out
              </Button>
              <button
                type="button"
                onClick={() => setDeleteOpen(true)}
                className="pressable w-full py-3 text-center text-[15px] font-semibold text-destructive"
              >
                Delete Account
              </button>
            </div>
          </>
        )}
      </div>

      <Sheet open={paymentsOpen} onClose={() => setPaymentsOpen(false)} title="Payment Methods">
        <ul className="mb-3 space-y-2">
          {PAYMENTS.methods.map((m) => (
            <li
              key={m}
              className="rounded-lg bg-muted px-4 py-3 text-[16px] font-medium text-foreground"
            >
              {m}
            </li>
          ))}
        </ul>
        <p className="text-[13px] leading-relaxed text-text-secondary">{PAYMENTS.paypalFeeNote}</p>
        <p className="mt-2 text-[13px] leading-relaxed text-text-secondary">{PAYMENTS.balanceNote}</p>
        <p className="mt-2 pb-2 text-[13px] leading-relaxed text-text-secondary">{PAYMENTS.tipNote}</p>
      </Sheet>

      <Sheet open={deleteOpen} onClose={() => setDeleteOpen(false)} title="Delete Account">
        <p className="mb-4 text-center text-[15px] text-text-secondary">
          This permanently removes your profile data from this device.
        </p>
        <div className="space-y-2 pb-2">
          <Button
            full
            variant="destructive"
            onClick={() => {
              logout();
              setDeleteOpen(false);
              pushToast("Account deleted", undefined, "success");
              void navigate({ to: "/splash", replace: true });
            }}
          >
            Delete Account
          </Button>
          <Button full variant="secondary" onClick={() => setDeleteOpen(false)}>
            Cancel
          </Button>
        </div>
      </Sheet>
    </ScreenContainer>
  );
}

function MyBookingsPanel({
  bookings,
  isGuest,
  onBook,
  onLogin,
}: {
  bookings: Booking[];
  isGuest: boolean;
  onBook: () => void;
  onLogin: () => void;
}) {
  if (isGuest) {
    return (
      <div className="rounded-xl border border-divider/80 bg-card p-5 text-center shadow-[0_6px_16px_rgba(6,44,29,0.05)]">
        <h3 className="text-[17px] font-semibold text-foreground">Sign in to view bookings</h3>
        <p className="mt-1 text-[14px] leading-relaxed text-text-secondary">
          Your confirmed and pending service requests will appear here.
        </p>
        <Button full className="mt-4" onClick={onLogin}>
          Log In
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h3 className="text-[17px] font-semibold text-foreground">My Bookings</h3>
          <p className="mt-0.5 text-[13px] text-text-secondary">
            {bookings.length} service request{bookings.length === 1 ? "" : "s"}
          </p>
        </div>
        <Button className="h-10 px-3 text-[14px]" onClick={onBook}>
          Book again
        </Button>
      </div>

      <div className="space-y-3">
        {bookings.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
      </div>
    </div>
  );
}

function BookingCard({ booking }: { booking: Booking }) {
  const navigate = useNavigate();
  const tone =
    booking.status === "Confirmed"
      ? "accent"
      : booking.status === "Completed"
        ? "success"
        : booking.status === "Cancelled"
          ? "danger"
          : "default";

  return (
    <button
      type="button"
      onClick={() =>
        navigate({
          to: "/app/profile/bookings/$bookingId",
          params: { bookingId: booking.id },
        })
      }
      className="pressable w-full overflow-hidden rounded-xl border border-divider/80 bg-card text-left shadow-[0_8px_20px_rgba(6,44,29,0.06)]"
    >
      <div className="flex">
        <div
          className={cn(
            "w-1.5 shrink-0",
            booking.status === "Confirmed" && "bg-accent",
            booking.status === "Pending" && "bg-warning",
            booking.status === "Completed" && "bg-success",
            booking.status === "Cancelled" && "bg-destructive",
          )}
        />
        <div className="min-w-0 flex-1 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-text-secondary">
                {booking.requestId}
              </p>
              <h4 className="mt-1 font-display text-[22px] font-bold leading-tight text-foreground">
                {booking.service}
              </h4>
            </div>
            <Badge tone={tone}>{booking.status}</Badge>
          </div>

          <div className="mt-3 space-y-1.5 text-[13px] text-text-secondary">
            <p>
              <span className="font-medium text-foreground">{formatBookingDate(booking.date)}</span>
              {" · "}
              {booking.timeWindow}
              {booking.frequency ? ` · ${booking.frequency}` : ""}
            </p>
            <p className="line-clamp-2">{booking.address}</p>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-divider/70 pt-3">
            <span className="text-[13px] text-text-secondary">Estimated total</span>
            <span className="inline-flex items-center gap-2">
              <span className="font-display text-[22px] font-bold text-primary">
                {booking.amount}
              </span>
              <span className="text-[13px] font-semibold text-primary">Details</span>
              <ChevronRight size={15} className="text-primary" />
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-divider/80 bg-card px-2 py-3 text-center shadow-[0_4px_12px_rgba(6,44,29,0.04)]">
      <div className="font-display text-[22px] font-bold text-primary">{value}</div>
      <div className="mt-0.5 text-[11px] font-medium text-text-secondary">{label}</div>
    </div>
  );
}

function QuickAction({
  icon,
  label,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="pressable flex flex-col items-center gap-1.5 rounded-xl border border-divider/80 bg-card px-1 py-3 shadow-[0_4px_12px_rgba(6,44,29,0.04)]"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <span className="text-[11px] font-semibold text-foreground">{label}</span>
    </button>
  );
}

function MenuGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="mb-2 px-0.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-text-secondary">
        {title}
      </h3>
      <div className="overflow-hidden rounded-xl border border-divider/80 bg-card shadow-[0_4px_12px_rgba(6,44,29,0.04)] [&>*+*]:border-t [&>*+*]:border-divider/70">
        {children}
      </div>
    </section>
  );
}

function MenuRow({
  icon,
  title,
  trailing,
  onClick,
}: {
  icon: ReactNode;
  title: string;
  trailing?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="pressable flex min-h-12 w-full items-center gap-3 px-3.5 py-2.5 text-left"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <span className="min-w-0 flex-1 text-[16px] font-medium text-foreground">{title}</span>
      {trailing ? (
        <span className={cn("max-w-[110px] truncate text-[13px] capitalize text-text-secondary")}>
          {trailing}
        </span>
      ) : null}
      <ChevronRight size={18} className="shrink-0 text-muted-foreground/70" />
    </button>
  );
}
