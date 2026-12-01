import { createFileRoute } from "@tanstack/react-router";
import {
  AppHeader,
  EmptyState,
  InsetGroupedList,
  ListItem,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { IMAGES } from "@/data/content";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app/profile/notifications")({
  component: NotificationsScreen,
});

function NotificationsScreen() {
  useEdgeSwipeBack();
  const { notifications, markAllRead, markNotificationRead } = useApp();

  const groups = ["Visits", "Offers", "Quotes"] as const;
  const hasAny = notifications.length > 0;

  return (
    <ScreenContainer>
      <AppHeader
        title="Notifications"
        back
        fallbackTo="/app/profile"
        right={
          hasAny ? (
            <button
              type="button"
              className="pr-2 text-[15px] font-medium text-primary"
              onClick={markAllRead}
            >
              Read all
            </button>
          ) : null
        }
      />
      <div className="space-y-5 pb-10 pt-2">
        {!hasAny ? (
          <EmptyState
            image={IMAGES.emptyNotifications}
            title="You're all caught up"
            body="Visit reminders, offers, and quote replies will appear here."
          />
        ) : (
          groups.map((group) => {
            const items = notifications.filter((n) => n.group === group);
            if (!items.length) return null;
            return (
              <InsetGroupedList key={group} header={group}>
                {items.map((n) => (
                  <ListItem
                    key={n.id}
                    title={n.title}
                    subtitle={n.body}
                    trailing={
                      <span className="flex flex-col items-end gap-1">
                        <span className="text-[12px] text-text-secondary">{n.date}</span>
                        {!n.read ? (
                          <span className="h-2 w-2 rounded-full bg-primary" />
                        ) : null}
                      </span>
                    }
                    onClick={() => markNotificationRead(n.id)}
                  />
                ))}
              </InsetGroupedList>
            );
          })
        )}
      </div>
    </ScreenContainer>
  );
}
