import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

/** Visit detail merged into Booking Detail — map known ids, else My Bookings. */
export const Route = createFileRoute("/app/profile/visits/$visitId")({
  component: VisitRedirect,
});

const VISIT_TO_BOOKING: Record<string, string> = {
  v1: "b1",
  v2: "b3",
};

function VisitRedirect() {
  const navigate = useNavigate();
  const { visitId } = Route.useParams();

  useEffect(() => {
    const bookingId = VISIT_TO_BOOKING[visitId];
    if (bookingId) {
      void navigate({
        to: "/app/profile/bookings/$bookingId",
        params: { bookingId },
        replace: true,
      });
      return;
    }
    void navigate({
      to: "/app/profile",
      search: { tab: "bookings" },
      replace: true,
    });
  }, [navigate, visitId]);

  return <div className="h-full min-h-0 flex-1 bg-background" aria-hidden />;
}
