import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  CalendarPlus,
  ChevronRight,
  FileText,
  MapPin,
  MessageSquare,
  Phone,
  Star,
  Tag,
  UserRound,
} from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { CallTextBar, CallTextInline } from "@/components/app/CallTextBar";
import { OfferBanner } from "@/components/app/OfferBanner";
import {
  Badge,
  Button,
  Card,
  AppHeader,
  IconButton,
  Input,
  LinkButton,
  ScreenContainer,
  Sheet,
} from "@/components/app/primitives";
import { BRAND, CONTACT, COVERAGE, STATS } from "@/config/brand";
import {
  CORE_CATEGORIES,
  FAQS,
  FEATURED_PRICING,
  HOW_WE_WORK,
  IMAGES,
  SHOWCASE,
  TESTIMONIALS,
  WHO_WE_SERVE,
} from "@/data/content";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/home")({
  component: HomeScreen,
});

const QUICK_ACTIONS = [
  { id: "book", label: "Book Service", icon: CalendarPlus, to: "/app/book" },
  { id: "quote", label: "Get a Quote", icon: FileText, to: "/app/book" },
  { id: "zip", label: "Check ZIP", icon: MapPin, to: "/app/coverage" },
  { id: "call", label: "Call / Text", icon: Phone, action: "call" as const },
  { id: "pricing", label: "Pricing", icon: Tag, to: "/app/pricing" },
  { id: "plan", label: "My Plan", icon: UserRound, to: "/app/profile/plan" },
] as const;

function HomeScreen() {
  const { user, guest, notifications } = useApp();
  const navigate = useNavigate();
  const [zip, setZip] = useState("");
  const [zipResult, setZipResult] = useState<"idle" | "covered" | "uncovered">("idle");
  const [callSheet, setCallSheet] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const name = user?.name?.split(" ")[0] || (guest ? "Guest" : "Guest");
  const unread = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const checkZip = () => {
    const cleaned = zip.trim();
    if (cleaned.length < 5) {
      setZipResult("idle");
      return;
    }
    const covered = (COVERAGE.coveredZips as readonly string[]).includes(cleaned);
    setZipResult(covered ? "covered" : "uncovered");
  };

  return (
    <ScreenContainer tabBarPadding callBarPadding>
      <AppHeader
        title={`Hello, ${name}`}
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

      <div className="space-y-7 px-4 pb-6">
        {/* Hero */}
        <Card padded={false} className="overflow-hidden">
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={IMAGES.homeHero}
              alt="Professionally striped lawn"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-primary-foreground">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">
                {BRAND.heroOverline}
              </p>
              <h2 className="mt-1 font-display text-[26px] font-semibold leading-tight">
                {BRAND.heroHeading}
              </h2>
            </div>
          </div>
          <div className="space-y-3 p-4">
            <p className="text-[15px] leading-relaxed text-text-secondary">{BRAND.heroSubtext}</p>
            <div className="grid grid-cols-2 gap-2">
              <LinkButton to="/app/book" full>
                Book Your Service
              </LinkButton>
              <LinkButton to="/app/book" variant="outline" full>
                Get a Quote
              </LinkButton>
            </div>
          </div>
        </Card>

        <OfferBanner />

        {/* Quick Actions */}
        <section>
          <SectionLabel>Quick Actions</SectionLabel>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;
              const content = (
                <>
                  <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={22} strokeWidth={1.9} />
                  </span>
                  <span className="text-center text-[12px] font-semibold leading-tight text-foreground">
                    {action.label}
                  </span>
                </>
              );
              if ("action" in action && action.action === "call") {
                return (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => setCallSheet(true)}
                    className="pressable flex min-h-[96px] flex-col items-center justify-center rounded-xl border border-divider/80 bg-card px-2 py-3 shadow-[0_6px_18px_rgba(6,44,29,0.05)]"
                  >
                    {content}
                  </button>
                );
              }
              return (
                <Link
                  key={action.id}
                  to={(action as { to: string }).to as "/"}
                  className="pressable flex min-h-[96px] flex-col items-center justify-center rounded-xl border border-divider/80 bg-card px-2 py-3 shadow-[0_6px_18px_rgba(6,44,29,0.05)]"
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </section>

        {/* ZIP check */}
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[17px] font-semibold text-foreground">Check Your ZIP Code</h3>
              <p className="mt-1 text-[14px] text-text-secondary">{COVERAGE.headline}</p>
            </div>
            <MapPin className="mt-0.5 shrink-0 text-primary" size={22} />
          </div>
          <div className="mt-3 flex gap-2">
            <Input
              inputMode="numeric"
              maxLength={5}
              placeholder="e.g. 20781"
              value={zip}
              onChange={(e) => {
                setZip(e.target.value.replace(/\D/g, "").slice(0, 5));
                setZipResult("idle");
              }}
              className="h-11"
            />
            <Button className="h-11 shrink-0 px-4 text-[15px]" onClick={checkZip}>
              Check
            </Button>
          </div>
          {zipResult === "covered" ? (
            <Badge tone="success" className="mt-3">
              We cover this ZIP
            </Badge>
          ) : null}
          {zipResult === "uncovered" ? (
            <Badge tone="warning" className="mt-3">
              Outside current coverage — request a quote
            </Badge>
          ) : null}
          <Link
            to="/app/coverage"
            className="mt-3 inline-flex items-center gap-1 text-[15px] font-semibold text-primary"
          >
            Full coverage map <ChevronRight size={16} />
          </Link>
        </Card>

        {/* Our Services */}
        <section>
          <div className="mb-3 flex items-end justify-between">
            <SectionLabel className="mb-0">Our Services</SectionLabel>
            <Link to="/app/services" className="text-[15px] font-semibold text-primary">
              See All
            </Link>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 no-scrollbar">
            {CORE_CATEGORIES.map((service) => (
              <Link
                key={service.id}
                to="/app/services/$serviceId"
                params={{ serviceId: service.id }}
                className="pressable w-[210px] shrink-0 snap-start overflow-hidden rounded-xl border border-divider/80 bg-card shadow-[0_8px_20px_rgba(6,44,29,0.06)]"
              >
                <img
                  src={service.image}
                  alt=""
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-3">
                  <p className="line-clamp-2 text-[15px] font-semibold leading-snug text-foreground">
                    {service.title}
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-primary">{service.priceFrom}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Why ACL stats */}
        <section>
          <SectionLabel>Why ACL Inspects</SectionLabel>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {STATS.map((stat) => (
              <Card key={stat.label} className="bg-primary text-primary-foreground">
                <p className="font-display text-[32px] font-semibold leading-none text-accent">
                  {stat.value}
                </p>
                <p className="mt-2 text-[14px] font-medium text-primary-foreground/85">
                  {stat.label}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* How We Work */}
        <section>
          <div className="mb-3 flex items-end justify-between">
            <SectionLabel className="mb-0">How We Work</SectionLabel>
            <Link to="/app/how-we-work" className="text-[15px] font-semibold text-primary">
              Details
            </Link>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 no-scrollbar">
            {HOW_WE_WORK.map((step) => (
              <Card key={step.step} className="w-[220px] shrink-0 snap-start">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Step {step.step}
                </p>
                <h3 className="mt-1 text-[17px] font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-text-secondary">{step.text}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Who We Serve */}
        <section>
          <SectionLabel>Who We Serve</SectionLabel>
          <div className="mt-3 space-y-2.5">
            {WHO_WE_SERVE.map((audience) => (
              <Link
                key={audience.id}
                to="/app/serve/$audience"
                params={{ audience: audience.id }}
                className="pressable flex overflow-hidden rounded-xl border border-divider/80 bg-card shadow-[0_6px_18px_rgba(6,44,29,0.05)]"
              >
                <img
                  src={audience.image}
                  alt=""
                  className="h-[92px] w-[92px] shrink-0 object-cover"
                />
                <div className="flex min-w-0 flex-1 items-center justify-between gap-2 p-3">
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-semibold text-foreground">{audience.title}</h3>
                    <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-text-secondary">
                      {audience.blurb}
                    </p>
                  </div>
                  <ChevronRight size={18} className="shrink-0 text-muted-foreground" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Pricing */}
        <section>
          <div className="mb-3 flex items-end justify-between">
            <SectionLabel className="mb-0">Featured Pricing</SectionLabel>
            <Link to="/app/pricing" className="text-[15px] font-semibold text-primary">
              All plans
            </Link>
          </div>
          <div className="space-y-2.5">
            {FEATURED_PRICING.map((pkg) => (
              <Card key={pkg.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Badge tone="default">{pkg.category}</Badge>
                    <h3 className="mt-2 text-[17px] font-semibold text-foreground">{pkg.name}</h3>
                    <ul className="mt-2 space-y-1">
                      {pkg.features.slice(0, 2).map((f) => (
                        <li key={f} className="text-[14px] text-text-secondary">
                          · {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-[28px] font-semibold leading-none text-primary">
                      {pkg.price}
                    </p>
                    <p className="mt-1 text-[12px] text-text-secondary">/ visit</p>
                  </div>
                </div>
                <LinkButton to="/app/book" full className="mt-3 h-11 text-[15px]">
                  Book Service
                </LinkButton>
              </Card>
            ))}
          </div>
        </section>

        {/* Showcase */}
        <section>
          <div className="mb-3 flex items-end justify-between">
            <SectionLabel className="mb-0">Visual Showcase</SectionLabel>
            <Link to="/app/showcase" className="text-[15px] font-semibold text-primary">
              Gallery
            </Link>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 no-scrollbar">
            {SHOWCASE.map((item) => (
              <Link
                key={item.id}
                to="/app/showcase"
                className="relative w-[240px] shrink-0 snap-start overflow-hidden rounded-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                  <p className="text-[16px] font-semibold">{item.title}</p>
                  <p className="text-[13px] text-white/80">{item.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section>
          <SectionLabel>What Clients Say</SectionLabel>
          <div
            className="-mx-4 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 no-scrollbar"
            onScroll={(e) => {
              const el = e.currentTarget;
              const idx = Math.round(el.scrollLeft / Math.max(el.clientWidth * 0.85, 1));
              setTestimonialIdx(Math.min(TESTIMONIALS.length - 1, Math.max(0, idx)));
            }}
          >
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="w-[85%] shrink-0 snap-center">
                <div className="mb-2 flex gap-0.5 text-warning">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-[15px] leading-relaxed text-foreground">“{t.quote}”</p>
                <p className="mt-3 text-[15px] font-semibold text-foreground">{t.name}</p>
                <p className="text-[13px] text-text-secondary">{t.role}</p>
              </Card>
            ))}
          </div>
          <div className="mt-3 flex justify-center gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === testimonialIdx ? "w-4 bg-primary" : "w-1.5 bg-muted-foreground/35",
                )}
              />
            ))}
          </div>
        </section>

        {/* FAQ preview */}
        <section>
          <div className="mb-3 flex items-end justify-between">
            <SectionLabel className="mb-0">FAQ</SectionLabel>
            <Link to="/app/faq" className="text-[15px] font-semibold text-primary">
              View all
            </Link>
          </div>
          <div className="overflow-hidden rounded-xl border border-divider/80 bg-card">
            {FAQS.slice(0, 3).map((faq, i) => {
              const open = faqOpen === i;
              return (
                <div key={faq.q} className={cn(i > 0 && "border-t border-divider/70")}>
                  <button
                    type="button"
                    className="pressable flex min-h-11 w-full items-center justify-between gap-3 px-4 py-3 text-left"
                    onClick={() => setFaqOpen(open ? null : i)}
                    aria-expanded={open}
                  >
                    <span className="text-[15px] font-semibold text-foreground">{faq.q}</span>
                    <ChevronRight
                      size={18}
                      className={cn(
                        "shrink-0 text-muted-foreground transition-transform",
                        open && "rotate-90",
                      )}
                    />
                  </button>
                  {open ? (
                    <p className="px-4 pb-3 text-[15px] leading-relaxed text-text-secondary">
                      {faq.a}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact strip */}
        <Card>
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-text-secondary">
            Contact
          </p>
          <div className="mt-3 space-y-2 text-[15px]">
            <a href={`tel:${CONTACT.callTel}`} className="flex items-center gap-2 text-primary">
              <Phone size={16} /> {CONTACT.callDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 text-primary">
              <MessageSquare size={16} /> {CONTACT.email}
            </a>
            <p className="text-text-secondary">{CONTACT.officeOneLine}</p>
            <p className="text-[13px] text-text-secondary">{CONTACT.hours}</p>
          </div>
          <div className="mt-3">
            <CallTextInline />
          </div>
        </Card>

        <p className="pb-2 text-center text-[13px] leading-relaxed text-text-secondary">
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

function SectionLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2 className={cn("text-[20px] font-semibold tracking-tight text-foreground", className)}>
      {children}
    </h2>
  );
}
