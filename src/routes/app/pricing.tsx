import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CallTextBar } from "@/components/app/CallTextBar";
import { OfferBanner } from "@/components/app/OfferBanner";
import {
  AppHeader,
  Chip,
  LinkButton,
  ScreenContainer,
  Card,
} from "@/components/app/primitives";
import { PACKAGES, type PricingCategory } from "@/data/content";

export const Route = createFileRoute("/app/pricing")({
  component: PricingScreen,
});

const CHIPS: PricingCategory[] = [
  "Aeration",
  "Mowing",
  "Overseeding",
  "Cleanups",
  "Weeding",
];

function PricingScreen() {
  const [chip, setChip] = useState<PricingCategory>("Aeration");

  const packages = useMemo(
    () => PACKAGES.filter((p) => p.category === chip),
    [chip],
  );

  return (
    <ScreenContainer tabBarPadding callBarPadding>
      <AppHeader title="Plans & Pricing">
        <div className="-mx-1 flex gap-2 overflow-x-auto px-4 pb-3 no-scrollbar">
          {CHIPS.map((c) => (
            <Chip key={c} active={chip === c} onClick={() => setChip(c)}>
              {c}
            </Chip>
          ))}
        </div>
      </AppHeader>

      <div className="space-y-4 px-4 pb-8 pt-3">
        <OfferBanner />

        {packages.map((pkg) => (
          <Card key={pkg.id}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-[17px] font-semibold text-foreground">{pkg.name}</h3>
                <ul className="mt-2 space-y-1.5">
                  {pkg.features.map((f) => (
                    <li key={f} className="text-[14px] leading-snug text-text-secondary">
                      · {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-display text-[28px] font-semibold leading-none text-primary">
                  {pkg.price}
                </p>
                <p className="mt-1 text-[12px] text-text-secondary">/ visit</p>
              </div>
            </div>
            <LinkButton to="/app/book" full className="mt-4 h-11 text-[15px]">
              Book Service
            </LinkButton>
          </Card>
        ))}

        <p className="pb-2 text-center text-[13px] leading-relaxed text-text-secondary">
          Final pricing is customized to property size and service mix.
        </p>
      </div>

      <CallTextBar collapsed />
    </ScreenContainer>
  );
}
