import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Bell,
  CalendarPlus,
  MapPin,
  MessageSquare,
  Phone,
  Star,
  Tag,
} from "lucide-react";
import { useMemo, useState } from "react";
import { CallTextBar } from "@/components/app/CallTextBar";
import { OfferBanner } from "@/components/app/OfferBanner";
import {
  AppHeader,
  Button,
  IconButton,
  LinkButton,
  ScreenContainer,
  Sheet,
} from "@/components/app/primitives";
import { BRAND, CONTACT, STATS } from "@/config/brand";
import {
  CORE_CATEGORIES,
  FEATURED_PRICING,
  IMAGES,
  TESTIMONIALS,
} from "@/data/content";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app/home")({
  component: HomeScreen,
});

function HomeScreen() {
  const { user, guest, notifications } = useApp();
  const navigate = useNavigate();
  const [callSheet, setCallSheet] = useState(false);

  const name = user?.name?.split(" ")[0] || (guest ? "there" : "there");
  const unread = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );
  const spotlight = TESTIMONIALS[0];
  const featured = FEATURED_PRICING[0];

  return (
    <ScreenContainer tabBarPadding callBarPadding>
      <AppHeader
        title="ACL Lawncare"
        right={
          <>
            <div className="relative">
              <IconButton
                icon={Bell}
                label="Notifications"
                onClick={() => navigate({ to: "/app/profile/notifications" })}
              />
              {unread > 0 ? (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent ring-2 ring-background" />
              ) : null}
            </div>
            <IconButton
              icon={Phone}
              label="Call"
              onClick={() => {
                window.location.href = `tel:${CONTACT.callTel}`;
              }}
            />
          </>
        }
      />

      <div className="space-y-5 px-4 pb-8 pt-3">
        {/* Greeting + hero */}
        <section className="relative overflow-hidden rounded-xl">
          <img
            src={IMAGES.homeHero}
            alt="Striped residential lawn"
            className="aspect-[5/4] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041f14] via-[#062c1d]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            <p className="text-[13px] font-medium text-accent">Hello, {name}</p>
            <h1 className="mt-1 max-w-[16ch] font-display text-[30px] font-bold leading-[1.1]">
              Your property, cared for year-round.
            </h1>
            <p className="mt-2 max-w-[28ch] text-[14px] leading-relaxed text-white/85">
              Inspector-level lawn care across DC & Maryland.
            </p>
            <div className="mt-4 flex gap-2">
              <LinkButton to="/app/book" className="h-11 flex-1 bg-accent text-accent-foreground">
                Book now
              </LinkButton>
              <LinkButton
                to="/app/services"
                variant="outline"
                className="h-11 flex-1 border-white/35 bg-white/10 text-white"
              >
                Services
              </LinkButton>
            </div>
          </div>
        </section>

        {/* Smart action rail */}
        <section className="grid grid-cols-4 gap-2">
          <ActionTile
            icon={<CalendarPlus size={20} />}
            label="Book"
            onClick={() => navigate({ to: "/app/book" })}
          />
          <ActionTile
            icon={<MapPin size={20} />}
            label="Coverage"
            onClick={() => navigate({ to: "/app/coverage" })}
          />
          <ActionTile
            icon={<Tag size={20} />}
            label="Pricing"
            onClick={() => navigate({ to: "/app/pricing" })}
          />
          <ActionTile
            icon={<MessageSquare size={20} />}
            label="Text"
            onClick={() => setCallSheet(true)}
          />
        </section>

        <OfferBanner />

        {/* Services spotlight */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[17px] font-semibold text-foreground">Popular services</h2>
            <Link to="/app/services" className="text-[14px] font-semibold text-primary">
              See all
            </Link>
          </div>
          <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 no-scrollbar">
            {CORE_CATEGORIES.slice(0, 5).map((service) => (
              <Link
                key={service.id}
                to="/app/services/$serviceId"
                params={{ serviceId: service.id }}
                className="pressable w-[168px] shrink-0 overflow-hidden rounded-xl bg-card shadow-[0_8px_20px_rgba(6,44,29,0.07)] ring-1 ring-divider/70"
              >
                <img src={service.image} alt="" className="aspect-[1/1] w-full object-cover" />
                <div className="p-3">
                  <p className="line-clamp-2 text-[14px] font-semibold leading-snug text-foreground">
                    {service.shortTitle}
                  </p>
                  <p className="mt-1 text-[12px] font-semibold text-primary">{service.priceFrom}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Trust strip + featured package */}
        <section className="grid grid-cols-2 gap-2">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-primary px-3 py-4 text-primary-foreground"
            >
              <p className="font-display text-[28px] font-bold leading-none text-accent">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[12px] font-medium text-primary-foreground/80">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        <section className="overflow-hidden rounded-xl border border-divider/80 bg-card">
          <div className="flex items-stretch">
            <div className="min-w-0 flex-1 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-secondary">
                Starting at
              </p>
              <h3 className="mt-1 text-[17px] font-semibold text-foreground">{featured.name}</h3>
              <p className="mt-1 text-[13px] text-text-secondary">
                {featured.features.slice(0, 2).join(" · ")}
              </p>
              <Link
                to="/app/book"
                className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-primary"
              >
                Book this plan <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="flex w-[96px] flex-col items-center justify-center bg-muted px-2 text-center">
              <p className="font-display text-[26px] font-bold text-primary">{featured.price}</p>
              <p className="text-[11px] text-text-secondary">/ visit</p>
            </div>
          </div>
        </section>

        {/* One social proof card */}
        <section className="rounded-xl bg-primary p-4 text-primary-foreground">
          <div className="mb-2 flex gap-0.5 text-accent">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} fill="currentColor" />
            ))}
          </div>
          <p className="text-[15px] leading-relaxed text-primary-foreground/95">
            “{spotlight.quote.slice(0, 140)}…”
          </p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <div>
              <p className="text-[14px] font-semibold">{spotlight.name}</p>
              <p className="text-[12px] text-primary-foreground/70">{spotlight.role}</p>
            </div>
            <Link
              to="/app/testimonials"
              className="pressable rounded-lg bg-white/12 px-3 py-2 text-[12px] font-semibold"
            >
              More reviews
            </Link>
          </div>
        </section>

        <p className="pb-1 text-center text-[12px] leading-relaxed text-text-secondary">
          {BRAND.footerLine}
        </p>
      </div>

      <CallTextBar collapsed />

      <Sheet open={callSheet} onClose={() => setCallSheet(false)} title={CONTACT.callTextLabel}>
        <div className="space-y-3 pb-2">
          <a href={`tel:${CONTACT.callTel}`} className="block">
            <Button full>
              <Phone size={18} /> Call Now: {CONTACT.callDisplay}
            </Button>
          </a>
          <a href={`sms:${CONTACT.textSms}`} className="block">
            <Button full variant="outline">
              <MessageSquare size={18} /> Text Us: {CONTACT.textDisplay}
            </Button>
          </a>
        </div>
      </Sheet>
    </ScreenContainer>
  );
}

function ActionTile({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="pressable flex flex-col items-center gap-1.5 rounded-xl border border-divider/70 bg-card px-1 py-3"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <span className="text-[11px] font-semibold text-foreground">{label}</span>
    </button>
  );
}
