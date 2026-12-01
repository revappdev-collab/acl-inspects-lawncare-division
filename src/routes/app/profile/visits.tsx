import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CalendarDays, ChevronRight, Users } from "lucide-react";
import { useMemo, useState } from "react";
import {
  AppHeader,
  Badge,
  Button,
  EmptyState,
  LinkButton,
  ScreenContainer,
  SegmentedControl,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { IMAGES } from "@/data/content";
import { useApp, type Visit } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/profile/visits")({
  component: VisitsScreen,
});

function formatVisitDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function VisitsScreen() {
  useEdgeSwipeBack();
  const navigate = useNavigate();
  const { visits, pushToast } = useApp();
  const [tab, setTab] = useState("Upcoming");

  const upcoming = useMemo(
    () => visits.filter((v) => v.status !== "Completed"),
    [visits],
  );
  const history = useMemo(
    () => visits.filter((v) => v.status === "Completed"),
    [visits],
  );
  const list = tab === "Upcoming" ? upcoming : history;

  return (
    <ScreenContainer>
      <AppHeader title="Visits" back fallbackTo="/app/profile" />
      <div className="space-y-5 px-4 pb-8 pt-3">
        <div>
          <SegmentedControl
            options={["Upcoming", "History"]}
            value={tab}
            onChange={setTab}
          />
          <p className="mt-2.5 text-[13px] text-text-secondary">
            {tab === "Upcoming"
              ? `${upcoming.length} scheduled visit${upcoming.length === 1 ? "" : "s"}`
              : `${history.length} completed visit${history.length === 1 ? "" : "s"}`}
          </p>
        </div>

        {!list.length ? (
          <EmptyState
            image={IMAGES.emptyVisits}
            title={tab === "Upcoming" ? "No upcoming visits" : "No visit history yet"}
            body="Book a service and your schedule will show up here with crew status and photo updates."
            action={
              <LinkButton to="/app/book" full>
                Book a Service
              </LinkButton>
            }
          />
        ) : (
          <div className="space-y-3">
            {list.map((visit) => (
              <VisitCard
                key={visit.id}
                visit={visit}
                onOpen={() =>
                  navigate({
                    to: "/app/profile/visits/$visitId",
                    params: { visitId: visit.id },
                  })
                }
                onRebook={() => navigate({ to: "/app/book" })}
                onRate={() => pushToast("Thanks!", "Rating saved for this visit.", "success")}
              />
            ))}
          </div>
        )}
      </div>
    </ScreenContainer>
  );
}

function VisitCard({
  visit,
  onOpen,
  onRebook,
  onRate,
}: {
  visit: Visit;
  onOpen: () => void;
  onRebook: () => void;
  onRate: () => void;
}) {
  const tone =
    visit.status === "Completed"
      ? "success"
      : visit.status === "In progress" || visit.status === "On the way"
        ? "accent"
        : "default";

  return (
    <article
      className={cn(
        "overflow-hidden rounded-xl border border-divider/80 bg-card",
        "shadow-[0_8px_20px_rgba(6,44,29,0.06)]",
      )}
    >
      <button type="button" className="pressable w-full text-left" onClick={onOpen}>
        <div className="flex">
          <div className="w-1.5 shrink-0 bg-primary" />
          <div className="min-w-0 flex-1 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-text-secondary">
                <CalendarDays size={14} className="text-primary" />
                {formatVisitDate(visit.date)}
              </div>
              <Badge tone={tone}>{visit.status}</Badge>
            </div>

            <h3 className="mt-2 font-display text-[22px] font-bold leading-tight text-foreground">
              {visit.service}
            </h3>

            <div className="mt-3 flex items-center justify-between gap-2">
              {visit.crew ? (
                <span className="inline-flex items-center gap-1.5 text-[13px] text-text-secondary">
                  <Users size={14} />
                  {visit.crew}
                </span>
              ) : (
                <span />
              )}
              <span className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-primary">
                Details
                <ChevronRight size={15} />
              </span>
            </div>
          </div>
        </div>
      </button>

      {visit.status === "Completed" ? (
        <div className="border-t border-divider/70 bg-muted/40 px-4 py-3">
          <p className="mb-2.5 text-[12px] text-text-secondary">
            Photo updates after every visit
          </p>
          <div className="flex gap-2">
            <Button className="h-10 flex-1 text-[14px]" variant="outline" onClick={onRebook}>
              Rebook
            </Button>
            <Button className="h-10 flex-1 text-[14px]" variant="tint" onClick={onRate}>
              Rate Visit
            </Button>
          </div>
        </div>
      ) : null}
    </article>
  );
}
