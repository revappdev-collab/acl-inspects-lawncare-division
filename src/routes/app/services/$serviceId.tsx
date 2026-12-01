import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  AppHeader,
  Badge,
  Button,
  Card,
  LinkButton,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { getService, type ServiceId } from "@/data/content";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/services/$serviceId")({
  component: ServiceDetailScreen,
});

function ServiceDetailScreen() {
  const { serviceId } = Route.useParams();
  const service = getService(serviceId);
  const navigate = useNavigate();
  const { pushToast, setBooking } = useApp();
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [heroOffset, setHeroOffset] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEdgeSwipeBack(true);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => setHeroOffset(el.scrollTop);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  if (!service) {
    return (
      <ScreenContainer>
        <AppHeader title="Service" back />
        <div className="px-4 py-10 text-center">
          <p className="text-[16px] text-text-secondary">This service could not be found.</p>
          <LinkButton to="/app/services" className="mt-4" full>
            Back to Services
          </LinkButton>
        </div>
      </ScreenContainer>
    );
  }

  const related = service.related
    .map((id) => getService(id))
    .filter(Boolean);

  const bookService = () => {
    setBooking({ services: [service.shortTitle] });
    navigate({ to: "/app/book" });
  };

  const addToPlan = () => {
    pushToast("Added to My Plan", `${service.shortTitle} saved for your care plan.`, "success");
  };

  const parallax = Math.min(heroOffset * 0.35, 48);
  const fade = Math.max(0, 1 - heroOffset / 180);

  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col bg-background">
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain no-scrollbar [-webkit-overflow-scrolling:touch]"
      >
        <div className="relative h-[280px] overflow-hidden">
          <img
            src={service.image}
            alt=""
            className="h-[120%] w-full object-cover"
            style={{ transform: `translateY(${parallax}px) scale(1.05)`, opacity: 0.35 + fade * 0.65 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-black/25" />
          <div className="absolute inset-x-0 top-0">
            <AppHeader title="" back transparent fallbackTo="/app/services" />
          </div>
        </div>

        <div className="relative z-10 -mt-10 space-y-6 px-4 pb-[120px]">
          <div>
            <Badge tone="default">{service.categoryChip}</Badge>
            <h1 className="mt-2 font-display text-[32px] font-bold leading-tight tracking-tight text-foreground">
              {service.title}
            </h1>
            <p className="mt-1 text-[17px] font-semibold text-primary">{service.priceFrom}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
              {service.description}
            </p>
          </div>

          <Card>
            <h2 className="text-[17px] font-semibold text-foreground">What&apos;s Included</h2>
            <ul className="mt-3 space-y-2.5">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Card>

          {service.packages.length > 0 ? (
            <section>
              <h2 className="mb-3 text-[20px] font-semibold text-foreground">Packages</h2>
              <div className="space-y-2.5">
                {service.packages.map((pkg) => (
                  <Card key={pkg.id}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-[16px] font-semibold text-foreground">{pkg.name}</h3>
                        <ul className="mt-2 space-y-1">
                          {pkg.features.map((f) => (
                            <li key={f} className="text-[14px] text-text-secondary">
                              · {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p className="font-display text-[26px] font-semibold leading-none text-primary">
                        {pkg.price}
                      </p>
                    </div>
                    <Button full className="mt-3 h-11 text-[15px]" onClick={bookService}>
                      Book
                    </Button>
                  </Card>
                ))}
              </div>
            </section>
          ) : (
            <Card className="bg-muted/60">
              <h3 className="text-[16px] font-semibold text-foreground">Custom Quote</h3>
              <p className="mt-1 text-[14px] text-text-secondary">
                Pricing depends on property size and system scope. Send a request and we&apos;ll
                respond within 24 hours.
              </p>
              <Button full className="mt-3 h-11 text-[15px]" onClick={bookService}>
                Request Quote
              </Button>
            </Card>
          )}

          {service.frequencies?.length ? (
            <section>
              <h2 className="mb-2 text-[17px] font-semibold text-foreground">Frequency Options</h2>
              <div className="flex flex-wrap gap-2">
                {service.frequencies.map((f) => (
                  <Badge key={f} tone={f === "Bi-weekly" ? "accent" : "default"}>
                    {f}
                  </Badge>
                ))}
              </div>
            </section>
          ) : null}

          <section>
            <h2 className="mb-3 text-[20px] font-semibold text-foreground">How It Works</h2>
            <ol className="space-y-3">
              {service.howItWorks.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-[15px] leading-relaxed text-text-secondary">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {service.faq.length > 0 ? (
            <section>
              <h2 className="mb-3 text-[20px] font-semibold text-foreground">FAQ</h2>
              <div className="overflow-hidden rounded-xl border border-divider/80 bg-card">
                {service.faq.map((faq, i) => {
                  const open = faqOpen === i;
                  return (
                    <div key={faq.q} className={cn(i > 0 && "border-t border-divider/70")}>
                      <button
                        type="button"
                        className="pressable flex min-h-11 w-full items-center justify-between gap-3 px-4 py-3 text-left"
                        onClick={() => setFaqOpen(open ? null : i)}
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
          ) : null}

          {related.length > 0 ? (
            <section>
              <h2 className="mb-3 text-[20px] font-semibold text-foreground">Related Services</h2>
              <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 no-scrollbar">
                {related.map((rel) =>
                  rel ? (
                    <Link
                      key={rel.id}
                      to="/app/services/$serviceId"
                      params={{ serviceId: rel.id as ServiceId }}
                      className="pressable w-[180px] shrink-0 overflow-hidden rounded-xl border border-divider/80 bg-card"
                    >
                      <img src={rel.image} alt="" className="aspect-[4/3] w-full object-cover" />
                      <div className="p-3">
                        <p className="line-clamp-2 text-[14px] font-semibold text-foreground">
                          {rel.shortTitle}
                        </p>
                        <p className="mt-1 text-[12px] font-medium text-primary">{rel.priceFrom}</p>
                      </div>
                    </Link>
                  ) : null,
                )}
              </div>
            </section>
          ) : null}
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 z-40 border-t border-divider/80 bg-surface/95 px-4 pt-3 ios-blur"
        style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
      >
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" full className="h-12 text-[15px]" onClick={addToPlan}>
            Add to My Plan
          </Button>
          <Button full className="h-12 text-[15px]" onClick={bookService}>
            Book Service
          </Button>
        </div>
      </div>
    </div>
  );
}
