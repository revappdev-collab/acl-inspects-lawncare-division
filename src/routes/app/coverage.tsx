import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { useState } from "react";
import { CallTextInline } from "@/components/app/CallTextBar";
import {
  AppHeader,
  Button,
  Card,
  Input,
  LinkButton,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { COVERAGE } from "@/config/brand";
import { IMAGES } from "@/data/content";

export const Route = createFileRoute("/app/coverage")({
  component: CoverageScreen,
});

type CheckState = "idle" | "loading" | "covered" | "not-covered" | "error";

function CoverageScreen() {
  useEdgeSwipeBack();
  const navigate = useNavigate();
  const [zip, setZip] = useState("");
  const [state, setState] = useState<CheckState>("idle");
  const [checkedZip, setCheckedZip] = useState<string | null>(null);

  const checkZip = () => {
    const cleaned = zip.replace(/\D/g, "").slice(0, 5) || zip.trim();
    setState("loading");
    window.setTimeout(() => {
      const covered = (COVERAGE.coveredZips as readonly string[]).includes(cleaned);
      setCheckedZip(cleaned);
      setState(covered ? "covered" : "not-covered");
    }, 400);
  };

  return (
    <ScreenContainer>
      <AppHeader title="Coverage" back />
      <div className="space-y-5 px-4 pb-10 pt-2">
        <div>
          <h2 className="font-display text-[28px] font-bold leading-tight text-foreground">
            {COVERAGE.headline}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">
            {COVERAGE.description}
          </p>
        </div>

        <div className="flex gap-2">
          <div className="min-w-0 flex-1">
            <Input
              label="ZIP Code"
              inputMode="numeric"
              maxLength={5}
              placeholder="20781"
              value={zip}
              onChange={(e) => {
                setZip(e.target.value.replace(/\D/g, "").slice(0, 5));
                if (state !== "idle" && state !== "loading") setState("idle");
              }}
              clearable
              onClear={() => {
                setZip("");
                setState("idle");
                setCheckedZip(null);
              }}
            />
          </div>
          <Button
            className="mt-[22px] shrink-0 px-5"
            loading={state === "loading"}
            onClick={checkZip}
          >
            Check
          </Button>
        </div>

        {state === "covered" ? (
          <Card className="border-success/30 bg-success/10">
            <p className="text-[17px] font-semibold text-success">You're covered</p>
            <p className="mt-1 text-[15px] text-text-secondary">
              ZIP {checkedZip} is in our service area. Book a visit or request a quote.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <LinkButton to="/app/book" full>
                Book Service
              </LinkButton>
              <LinkButton to="/app/book" variant="outline" full>
                Get a Quote
              </LinkButton>
            </div>
          </Card>
        ) : null}

        {state === "not-covered" ? (
          <Card>
            <p className="text-[17px] font-semibold text-foreground">Not covered yet</p>
            <p className="mt-1 text-[15px] text-text-secondary">
              ZIP {checkedZip} isn't on our active route list. Contact us or join the waitlist
              and we'll reach out as we expand.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button full onClick={() => navigate({ to: "/app/contact" })}>
                Contact Us
              </Button>
              <Button full variant="outline" onClick={() => navigate({ to: "/app/contact" })}>
                Join Waitlist
              </Button>
            </div>
          </Card>
        ) : null}

        <div className="relative overflow-hidden rounded-xl border border-divider">
          <img
            src={IMAGES.coverageMap}
            alt="Service coverage map"
            className="h-52 w-full object-cover"
          />
          {checkedZip && state === "covered" ? (
            <div className="absolute left-1/2 top-[42%] flex -translate-x-1/2 -translate-y-full flex-col items-center">
              <div className="rounded-full bg-primary px-2.5 py-1 text-[12px] font-semibold text-primary-foreground shadow-lg">
                {checkedZip}
              </div>
              <MapPin className="mt-0.5 text-accent drop-shadow" size={28} fill="currentColor" />
            </div>
          ) : (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/35 to-transparent" />
          )}
        </div>

        <div>
          <h3 className="mb-2 text-[13px] font-normal uppercase tracking-[0.02em] text-text-secondary">
            Areas We Serve
          </h3>
          <ul className="overflow-hidden rounded-xl bg-card">
            {COVERAGE.areas.map((area, i) => (
              <li
                key={area}
                className={`flex items-center gap-3 px-4 py-3.5 text-[16px] text-foreground ${
                  i > 0 ? "border-t border-divider/70" : ""
                }`}
              >
                <MapPin size={18} className="shrink-0 text-primary" />
                {area}
              </li>
            ))}
          </ul>
        </div>

        <CallTextInline />
      </div>
    </ScreenContainer>
  );
}
