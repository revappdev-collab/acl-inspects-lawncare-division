import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  LinkButton,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import {
  getService,
  getServiceGallery,
  type ServiceId,
} from "@/data/content";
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
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);

  useEdgeSwipeBack(true);

  const gallery = useMemo(() => getServiceGallery(serviceId), [serviceId]);

  if (!service) {
    return (
      <div className="flex h-full flex-col bg-background">
        <div className="px-4 py-10 text-center">
          <p className="text-[16px] text-text-secondary">This service could not be found.</p>
          <LinkButton to="/app/services" className="mt-4" full>
            Back to Services
          </LinkButton>
        </div>
      </div>
    );
  }

  const related = service.related.map((id) => getService(id)).filter(Boolean);

  const bookService = (packageName?: string) => {
    setBooking({
      services: [packageName ? `${service.shortTitle} – ${packageName}` : service.shortTitle],
    });
    navigate({ to: "/app/book" });
  };

  const addToPlan = () => {
    pushToast("Added to My Plan", `${service.shortTitle} saved for your care plan.`, "success");
  };

  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col bg-background">
      <div
        data-screen-scroll=""
        className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain no-scrollbar [-webkit-overflow-scrolling:touch]"
      >
        {/* Hero */}
        <div className="relative">
          <button
            type="button"
            className="block w-full"
            onClick={() => {
              setGalleryIndex(0);
              setViewerOpen(true);
            }}
            aria-label="Open gallery"
          >
            <img
              src={gallery[0]?.src || service.image}
              alt={service.title}
              className="aspect-[4/3] w-full object-cover"
            />
          </button>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/35" />

          <div
            className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-2"
            style={{ paddingTop: "var(--safe-top)" }}
          >
            <button
              type="button"
              aria-label="Back"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                void navigate({ to: "/app/services" });
              }}
              className="pressable m-1 flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-black/35 text-white shadow-sm backdrop-blur-md active:bg-black/50"
            >
              <ChevronLeft size={26} strokeWidth={2.5} />
            </button>
            <Badge tone="accent" className="mr-3">
              {service.categoryChip}
            </Badge>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-4">
            <p className="text-[13px] font-semibold text-primary">{service.priceFrom}</p>
            <h1 className="mt-0.5 font-display text-[30px] font-bold leading-tight text-foreground">
              {service.title}
            </h1>
          </div>
        </div>

        <div className="space-y-6 px-4 pb-[120px] pt-2">
          <p className="text-[15px] leading-relaxed text-text-secondary">{service.description}</p>

          {/* Image gallery */}
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[17px] font-semibold text-foreground">Photo gallery</h2>
              <span className="text-[12px] text-text-secondary">{gallery.length} photos</span>
            </div>
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar">
              {gallery.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => {
                    setGalleryIndex(i);
                    setViewerOpen(true);
                  }}
                  className="pressable w-[112px] shrink-0 overflow-hidden rounded-lg ring-1 ring-divider/70"
                >
                  <img src={item.src} alt={item.label} className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>
          </section>

          {/* What's included */}
          <section className="rounded-xl border border-divider/80 bg-card p-4">
            <h2 className="text-[17px] font-semibold text-foreground">What&apos;s included</h2>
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
          </section>

          {/* Packages */}
          {service.packages.length > 0 ? (
            <section>
              <h2 className="mb-3 text-[17px] font-semibold text-foreground">Pricing packages</h2>
              <div className="space-y-2.5">
                {service.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="rounded-xl border border-divider/80 bg-card p-4 shadow-[0_6px_16px_rgba(6,44,29,0.05)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-[16px] font-semibold text-foreground">{pkg.name}</h3>
                        <ul className="mt-2 space-y-1">
                          {pkg.features.map((f) => (
                            <li key={f} className="text-[13px] text-text-secondary">
                              · {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-[26px] font-bold leading-none text-primary">
                          {pkg.price}
                        </p>
                        <p className="mt-1 text-[11px] text-text-secondary">/ visit</p>
                      </div>
                    </div>
                    <Button
                      full
                      className="mt-3 h-11 text-[15px]"
                      onClick={() => bookService(pkg.name)}
                    >
                      Book {pkg.name}
                    </Button>
                  </div>
                ))}
              </div>
            </section>
          ) : (
            <section className="rounded-xl bg-primary p-4 text-primary-foreground">
              <h3 className="text-[17px] font-semibold">Custom quote</h3>
              <p className="mt-1 text-[14px] text-primary-foreground/85">
                Pricing depends on property size and scope. We respond within 24 hours.
              </p>
              <Button
                full
                className="mt-3 h-11 bg-accent text-[15px] text-accent-foreground"
                onClick={() => bookService()}
              >
                Request Quote
              </Button>
            </section>
          )}

          {service.frequencies?.length ? (
            <section>
              <h2 className="mb-2 text-[17px] font-semibold text-foreground">Visit frequency</h2>
              <div className="flex flex-wrap gap-2">
                {service.frequencies.map((f) => (
                  <span
                    key={f}
                    className={cn(
                      "rounded-lg px-3 py-2 text-[13px] font-semibold",
                      f.toLowerCase().includes("bi-weekly")
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-foreground",
                    )}
                  >
                    {f}
                    {f.toLowerCase().includes("bi-weekly") ? " · Default" : ""}
                  </span>
                ))}
              </div>
            </section>
          ) : null}

          {/* How it works */}
          <section>
            <h2 className="mb-3 text-[17px] font-semibold text-foreground">How it works</h2>
            <ol className="space-y-0">
              {service.howItWorks.map((step, i) => (
                <li key={step} className="relative flex gap-3 pb-5 last:pb-0">
                  {i < service.howItWorks.length - 1 ? (
                    <span className="absolute left-[15px] top-8 h-[calc(100%-20px)] w-px bg-divider" />
                  ) : null}
                  <span className="relative z-[1] flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-[12px] font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <p className="pt-1.5 text-[15px] leading-relaxed text-text-secondary">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQ */}
          {service.faq.length > 0 ? (
            <section>
              <h2 className="mb-3 text-[17px] font-semibold text-foreground">FAQ</h2>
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

          {/* Related */}
          {related.length > 0 ? (
            <section>
              <h2 className="mb-3 text-[17px] font-semibold text-foreground">Related services</h2>
              <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 no-scrollbar">
                {related.map((rel) =>
                  rel ? (
                    <Link
                      key={rel.id}
                      to="/app/services/$serviceId"
                      params={{ serviceId: rel.id as ServiceId }}
                      className="pressable w-[160px] shrink-0 overflow-hidden rounded-xl border border-divider/80 bg-card"
                    >
                      <img src={rel.image} alt="" className="aspect-[4/3] w-full object-cover" />
                      <div className="p-3">
                        <p className="line-clamp-2 text-[13px] font-semibold text-foreground">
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

      {/* Sticky CTA */}
      <div
        className="absolute inset-x-0 bottom-0 z-40 border-t border-divider/80 bg-surface/95 px-4 pt-3 ios-blur"
        style={{ paddingBottom: "max(12px, var(--safe-bottom))" }}
      >
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" full className="h-12 text-[15px]" onClick={addToPlan}>
            Add to Plan
          </Button>
          <Button full className="h-12 text-[15px]" onClick={() => bookService()}>
            {service.customQuote ? "Get Quote" : "Book Service"}
          </Button>
        </div>
      </div>

      {/* Fullscreen gallery viewer */}
      {viewerOpen ? (
        <div className="absolute inset-0 z-[70] flex flex-col bg-black">
          <div
            className="flex items-center justify-between px-2"
            style={{ paddingTop: "var(--safe-top)" }}
          >
            <button
              type="button"
              aria-label="Close gallery"
              onClick={() => setViewerOpen(false)}
              className="pressable flex h-11 w-11 items-center justify-center text-white"
            >
              <X size={22} />
            </button>
            <p className="text-[14px] font-medium text-white/85">
              {galleryIndex + 1} / {gallery.length}
            </p>
            <div className="w-11" />
          </div>

          <div className="relative flex min-h-0 flex-1 items-center">
            <button
              type="button"
              aria-label="Previous"
              className="pressable absolute left-1 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white"
              onClick={() =>
                setGalleryIndex((i) => (i === 0 ? gallery.length - 1 : i - 1))
              }
            >
              <ChevronLeft size={22} />
            </button>
            <img
              src={gallery[galleryIndex]?.src}
              alt={gallery[galleryIndex]?.label || ""}
              className="max-h-full w-full object-contain"
            />
            <button
              type="button"
              aria-label="Next"
              className="pressable absolute right-1 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white"
              onClick={() =>
                setGalleryIndex((i) => (i === gallery.length - 1 ? 0 : i + 1))
              }
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <p className="px-4 pb-[max(16px,var(--safe-bottom))] pt-2 text-center text-[14px] text-white/80">
            {gallery[galleryIndex]?.label}
          </p>
        </div>
      ) : null}
    </div>
  );
}
