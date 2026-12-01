import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  AppHeader,
  Badge,
  Card,
  LinkButton,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { useApp, type Visit } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/profile/visits/$visitId")({
  component: VisitDetailScreen,
});

const TIMELINE: Visit["status"][] = [
  "Scheduled",
  "On the way",
  "In progress",
  "Completed",
];

function formatVisitDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function VisitDetailScreen() {
  useEdgeSwipeBack();
  const { visitId } = Route.useParams();
  const { visits } = useApp();
  const visit = visits.find((v) => v.id === visitId);
  if (!visit) throw notFound();

  const activeIndex = TIMELINE.indexOf(visit.status);

  return (
    <ScreenContainer>
      <AppHeader title="Visit Detail" back fallbackTo="/app/profile/visits" />
      <div className="space-y-5 px-4 pb-10 pt-2">
        <div>
          <div className="flex items-center gap-2">
            <Badge
              tone={visit.status === "Completed" ? "success" : "accent"}
            >
              {visit.status}
            </Badge>
          </div>
          <h2 className="mt-2 text-[22px] font-semibold text-foreground">{visit.service}</h2>
          <p className="mt-1 text-[15px] text-text-secondary">{formatVisitDate(visit.date)}</p>
        </div>

        <Card>
          <h3 className="mb-4 text-[13px] font-normal uppercase tracking-[0.02em] text-text-secondary">
            Status Timeline
          </h3>
          <ol className="space-y-0">
            {TIMELINE.map((step, i) => {
              const done = i <= activeIndex;
              const current = i === activeIndex;
              const last = i === TIMELINE.length - 1;
              return (
                <li key={step} className="relative flex gap-3 pb-5 last:pb-0">
                  {!last ? (
                    <span
                      className={cn(
                        "absolute left-[11px] top-6 bottom-0 w-0.5",
                        i < activeIndex ? "bg-success" : "bg-divider",
                      )}
                    />
                  ) : null}
                  <span
                    className={cn(
                      "relative z-[1] mt-0.5 h-[22px] w-[22px] shrink-0 rounded-full border-2",
                      done
                        ? "border-success bg-success"
                        : "border-divider bg-surface",
                      current && "ring-4 ring-success/20",
                    )}
                  />
                  <div>
                    <div
                      className={cn(
                        "text-[16px] font-medium",
                        done ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {step}
                    </div>
                    {current && visit.status === "Completed" ? (
                      <p className="mt-0.5 text-[13px] text-text-secondary">
                        Completion notification sent
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </Card>

        {visit.crew ? (
          <Card>
            <h3 className="text-[13px] text-text-secondary">Crew</h3>
            <p className="mt-1 text-[17px] font-semibold text-foreground">{visit.crew}</p>
          </Card>
        ) : null}

        {visit.notes ? (
          <Card>
            <h3 className="text-[13px] text-text-secondary">Notes</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-foreground">{visit.notes}</p>
          </Card>
        ) : null}

        <Card>
          <h3 className="text-[16px] font-semibold text-foreground">Before / After Photos</h3>
          <p className="mt-1 text-[14px] text-text-secondary">
            Photo updates appear here after every completed visit.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-[13px] text-text-secondary">
              Before
            </div>
            <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-[13px] text-text-secondary">
              After
            </div>
          </div>
        </Card>

        <LinkButton to="/app/book" full>
          Rebook This Service
        </LinkButton>
      </div>
    </ScreenContainer>
  );
}
