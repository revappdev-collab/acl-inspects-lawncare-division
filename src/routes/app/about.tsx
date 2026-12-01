import { createFileRoute } from "@tanstack/react-router";
import { BrandLogo } from "@/components/app/BrandLogo";
import {
  AppHeader,
  Badge,
  Card,
  LinkButton,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { BRAND, STATS } from "@/config/brand";
import { IMAGES, WHY_CHOOSE } from "@/data/content";

export const Route = createFileRoute("/app/about")({
  component: AboutScreen,
});

function AboutScreen() {
  useEdgeSwipeBack();

  return (
    <ScreenContainer>
      <AppHeader title="About" back />
      <div className="space-y-6 px-4 pb-10 pt-2">
        <div className="flex flex-col items-center text-center">
          <BrandLogo variant="color" className="h-16 w-auto" />
          <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.08em] text-text-secondary">
            {BRAND.division}
          </p>
        </div>

        <div>
          <h2 className="font-display text-[26px] font-bold text-foreground">The ACL Standard</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
            In the DC and Maryland areas, lawn care is more than just cutting grass. It's about
            property value, curb appeal and community standards. ACL Inspects – Lawncare Division
            was founded to bring inspector-level precision to every blade of grass.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
            We serve homeowners who value their time, commercial properties that require pristine
            appearances, and HOAs that demand unwavering consistency. From the first spring cut to
            the final winter snow removal, we are your property's primary guardian.
          </p>
          <div className="mt-4">
            <Badge tone="accent">Guaranteed – Consistency in Every Visit</Badge>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl">
          <img
            src={IMAGES.aboutCrew}
            alt="ACL Inspects crew"
            className="h-48 w-full object-cover"
          />
        </div>

        <div>
          <h3 className="mb-3 text-[13px] font-normal uppercase tracking-[0.02em] text-text-secondary">
            Why Choose Us
          </h3>
          <div className="space-y-3">
            {WHY_CHOOSE.map((item) => (
              <Card key={item.title}>
                <h4 className="text-[16px] font-semibold text-foreground">{item.title}</h4>
                <p className="mt-1 text-[14px] leading-relaxed text-text-secondary">{item.text}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {STATS.map((s) => (
            <Card key={s.label} className="text-center">
              <div className="font-display text-[32px] font-bold text-primary">{s.value}</div>
              <div className="mt-1 text-[13px] text-text-secondary">{s.label}</div>
            </Card>
          ))}
        </div>

        <p className="text-center text-[14px] leading-relaxed text-text-secondary">
          Fully licensed and insured. A local, family-based company serving DC and Maryland with
          inspector-level precision.
        </p>

        <LinkButton to="/app/book" full>
          Get a Quote
        </LinkButton>
      </div>
    </ScreenContainer>
  );
}
