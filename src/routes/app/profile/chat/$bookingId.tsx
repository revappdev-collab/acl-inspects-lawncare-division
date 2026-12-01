import { createFileRoute, notFound } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  AppHeader,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/profile/chat/$bookingId")({
  component: BookingChatScreen,
});

function BookingChatScreen() {
  useEdgeSwipeBack();
  const { bookingId } = Route.useParams();
  const { bookings, getBookingMessages, sendChatMessage } = useApp();
  const booking = bookings.find((b) => b.id === bookingId);
  if (!booking) throw notFound();

  const messages = getBookingMessages(bookingId);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  const send = () => {
    if (!draft.trim()) return;
    sendChatMessage(bookingId, draft);
    setDraft("");
  };

  return (
    <ScreenContainer scroll={false}>
      <div className="flex h-full min-h-0 flex-col">
        <AppHeader
          title={booking.service}
          back
          fallbackTo="/app/profile/chat"
        />
        <div className="border-b border-divider/70 px-4 pb-2">
          <p className="text-center text-[12px] font-medium text-text-secondary">
            {booking.requestId} · {booking.status}
          </p>
        </div>

        <div
          data-screen-scroll=""
          className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 no-scrollbar"
        >
          {messages.length === 0 ? (
            <div className="rounded-xl bg-muted px-4 py-6 text-center text-[14px] text-text-secondary">
              Start the conversation about this booking. The office typically replies within a few
              hours.
            </div>
          ) : (
            messages.map((msg) => {
              const mine = msg.sender === "user";
              return (
                <div
                  key={msg.id}
                  className={cn("flex flex-col", mine ? "items-end" : "items-start")}
                >
                  <div
                    className={cn(
                      "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-relaxed",
                      mine
                        ? "rounded-br-md bg-primary text-primary-foreground"
                        : "rounded-bl-md bg-muted text-foreground",
                    )}
                  >
                    {msg.text}
                  </div>
                  <p className="mt-1 px-1 text-[11px] text-muted-foreground">{msg.time}</p>
                </div>
              );
            })
          )}
          <div ref={endRef} />
        </div>

        <div
          className="shrink-0 border-t border-divider/80 bg-surface px-3 pt-2"
          style={{ paddingBottom: "max(10px, var(--safe-bottom))" }}
        >
          <div className="flex items-end gap-2">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={1}
              placeholder="Message about this booking…"
              className="max-h-28 min-h-11 flex-1 resize-none rounded-xl border border-divider bg-background px-3.5 py-2.5 text-[15px] text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
            />
            <button
              type="button"
              aria-label="Send"
              onClick={send}
              disabled={!draft.trim()}
              className="pressable flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground disabled:opacity-40"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </ScreenContainer>
  );
}
