import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  AppHeader,
  Badge,
  Button,
  Card,
  EmptyState,
  LinkButton,
  ScreenContainer,
  SegmentedControl,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { IMAGES } from "@/data/content";
import { useApp, type Visit } from "@/lib/store";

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
      <div className="space-y-4 px-4 pb-10 pt-2">
        <SegmentedControl
          options={["Upcoming", "History"]}
          value={tab}
          onChange={setTab}
        />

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
    <Card>
      <button type="button" className="pressable w-full text-left" onClick={onOpen}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[13px] text-text-secondary">{formatVisitDate(visit.date)}</div>
            <h3 className="mt-0.5 text-[17px] font-semibold text-foreground">{visit.service}</h3>
            {visit.crew ? (
              <p className="mt-1 text-[14px] text-text-secondary">Crew: {visit.crew}</p>
            ) : null}
          </div>
          <Badge tone={tone}>{visit.status}</Badge>
        </div>
      </button>
      {visit.status === "Completed" ? (
        <div className="mt-3 space-y-2">
          <p className="text-[13px] text-text-secondary">Photo updates after every visit</p>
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
    </Card>
  );
}
