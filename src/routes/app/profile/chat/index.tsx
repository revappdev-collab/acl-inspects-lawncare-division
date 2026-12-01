import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronRight, MessageSquare } from "lucide-react";
import {
  AppHeader,
  Badge,
  LinkButton,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/profile/chat/")({
  component: ChatInboxScreen,
});

function ChatInboxScreen() {
  useEdgeSwipeBack();
  const navigate = useNavigate();
  const { bookings, chatMessages, user, guest } = useApp();
  const isGuest = guest || !user;

  const threads = bookings.map((booking) => {
    const messages = chatMessages.filter((m) => m.bookingId === booking.id);
    const last = messages[messages.length - 1];
    return { booking, last, count: messages.length };
  });

  return (
    <ScreenContainer>
      <AppHeader title="Chat" back fallbackTo="/app/profile" />

      <div className="space-y-4 px-4 pb-8 pt-3">
        <p className="text-[14px] leading-relaxed text-text-secondary">
          Message the office about any booking — scheduling, gate access, or visit notes.
        </p>

        {isGuest ? (
          <div className="rounded-xl border border-divider/80 bg-card p-5 text-center">
            <h3 className="text-[17px] font-semibold text-foreground">Sign in to chat</h3>
            <p className="mt-1 text-[14px] text-text-secondary">
              Booking chats are available after you log in.
            </p>
            <LinkButton to="/login" full className="mt-4">
              Log In
            </LinkButton>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-divider/80 bg-card shadow-[0_6px_16px_rgba(6,44,29,0.05)]">
            {threads.map(({ booking, last, count }, i) => (
              <button
                key={booking.id}
                type="button"
                onClick={() =>
                  navigate({
                    to: "/app/profile/chat/$bookingId",
                    params: { bookingId: booking.id },
                  })
                }
                className={cn(
                  "pressable flex w-full items-start gap-3 px-4 py-3.5 text-left",
                  i > 0 && "border-t border-divider/70",
                )}
              >
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MessageSquare size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="truncate text-[16px] font-semibold text-foreground">
                      {booking.service}
                    </h3>
                    <Badge
                      tone={
                        booking.status === "Confirmed"
                          ? "accent"
                          : booking.status === "Completed"
                            ? "success"
                            : "default"
                      }
                    >
                      {booking.status}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-[12px] font-medium text-text-secondary">
                    {booking.requestId}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[14px] text-text-secondary">
                    {last?.text || "No messages yet — say hello to the office."}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {last?.time || `${count} messages`}
                  </p>
                </div>
                <ChevronRight size={18} className="mt-3 shrink-0 text-muted-foreground/70" />
              </button>
            ))}
          </div>
        )}
      </div>
    </ScreenContainer>
  );
}
