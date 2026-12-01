import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import {
  AppHeader,
  LinkButton,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { WHO_WE_SERVE, getService } from "@/data/content";

export const Route = createFileRoute("/app/serve/$audience")({
  component: ServeAudienceScreen,
});

const RECOMMENDED: Record<string, string[]> = {
  homeowners: ["mowing", "weed-control", "tree-shrub"],
  commercial: ["mowing", "cleanup", "mulching"],
  hoa: ["mowing", "cleanup", "irrigation"],
};

function ServeAudienceScreen() {
  useEdgeSwipeBack();
  const { audience } = Route.useParams();
  const item = WHO_WE_SERVE.find((a) => a.id === audience);
  if (!item) throw notFound();

  const recommended = (RECOMMENDED[item.id] ?? []).map((id) => getService(id)).filter(Boolean);

  return (
    <ScreenContainer>
      <AppHeader title={item.title} back />
      <div className="pb-10">
        <div className="relative h-52 overflow-hidden">
          <img src={item.image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
          <div className="absolute inset-x-4 bottom-4">
            <h2 className="font-display text-[28px] font-bold text-white">{item.title}</h2>
          </div>
        </div>

        <div className="space-y-6 px-4 pt-5">
          <p className="text-[16px] leading-relaxed text-text-secondary">{item.blurb}</p>

          <div>
            <h3 className="mb-3 text-[13px] font-normal uppercase tracking-[0.02em] text-text-secondary">
              Benefits
            </h3>
            <ul className="space-y-2.5">
              {item.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[16px] text-foreground">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {recommended.length ? (
            <div>
              <h3 className="mb-3 text-[13px] font-normal uppercase tracking-[0.02em] text-text-secondary">
                Recommended Services
              </h3>
              <div className="space-y-3">
                {recommended.map((svc) =>
                  svc ? (
                    <Link
                      key={svc.id}
                      to="/app/services/$serviceId"
                      params={{ serviceId: svc.id }}
                      className="pressable flex gap-3 overflow-hidden rounded-xl border border-divider/80 bg-card"
                    >
                      <img src={svc.image} alt="" className="h-20 w-24 object-cover" />
                      <div className="min-w-0 flex-1 py-3 pr-3">
                        <div className="truncate text-[16px] font-semibold text-foreground">
                          {svc.shortTitle}
                        </div>
                        <div className="mt-0.5 text-[14px] text-text-secondary">{svc.priceFrom}</div>
                      </div>
                    </Link>
                  ) : null,
                )}
              </div>
            </div>
          ) : null}

          <LinkButton to="/app/book" full>
            Get a Quote
          </LinkButton>
        </div>
      </div>
    </ScreenContainer>
  );
}
