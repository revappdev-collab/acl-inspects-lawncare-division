import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import {
  AppHeader,
  Card,
  EmptyState,
  LinkButton,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app/profile/plan")({
  component: PlanScreen,
});

function PlanScreen() {
  useEdgeSwipeBack();
  const { plan, user, guest } = useApp();

  return (
    <ScreenContainer>
      <AppHeader title="My Plan" back fallbackTo="/app/profile" />
      <div className="px-4 pb-8 pt-3">
        {!plan || guest || !user ? (
          <EmptyState
            title="No active plan"
            body="Sign in and book a service to start a recurring care plan."
            action={
              <LinkButton to="/app/book" full>
                Get a Quote
              </LinkButton>
            }
          />
        ) : (
          <div className="space-y-4">
            <Card className="bg-primary text-primary-foreground">
              <p className="text-[13px] font-medium uppercase tracking-[0.06em] opacity-80">
                Current Program
              </p>
              <h2 className="mt-1 font-display text-[28px] font-bold">{plan.name}</h2>
              <p className="mt-2 text-[15px] opacity-90">{plan.frequency}</p>
              <p className="mt-4 text-[15px]">
                Next visit: <span className="font-semibold">{plan.nextVisit}</span>
              </p>
            </Card>

            <Card>
              <h3 className="text-[16px] font-semibold text-foreground">Included Services</h3>
              <ul className="mt-3 space-y-2.5">
                {plan.services.map((s) => (
                  <li key={s} className="flex items-center gap-2.5 text-[15px] text-foreground">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success/15 text-success">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </Card>

            <LinkButton to="/app/book" full>
              Upgrade / Customize Plan
            </LinkButton>
            <LinkButton to="/app/profile" search={{ tab: "bookings" }} variant="outline" full>
              View My Bookings
            </LinkButton>
          </div>
        )}
      </div>
    </ScreenContainer>
  );
}
