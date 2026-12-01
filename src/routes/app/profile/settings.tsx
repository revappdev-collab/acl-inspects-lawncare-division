import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  AppHeader,
  InsetGroupedList,
  ScreenContainer,
  Toggle,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app/profile/settings")({
  component: NotificationSettingsScreen,
});

function ToggleRow({
  title,
  checked,
  onChange,
  label,
}: {
  title: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <div className="flex min-h-11 items-center gap-3 bg-card px-4 py-3">
      <div className="min-w-0 flex-1 text-[17px] text-foreground">{title}</div>
      <Toggle checked={checked} onChange={onChange} label={label} />
    </div>
  );
}

function NotificationSettingsScreen() {
  useEdgeSwipeBack();
  const { pushEnabled, setPushEnabled, pushToast } = useApp();
  const [visits, setVisits] = useState(true);
  const [offers, setOffers] = useState(true);
  const [quotes, setQuotes] = useState(true);
  const [email, setEmail] = useState(true);
  const [sms, setSms] = useState(true);

  return (
    <ScreenContainer>
      <AppHeader title="Notification Settings" back fallbackTo="/app/profile" />
      <div className="space-y-5 pb-10 pt-2">
        <InsetGroupedList
          header="Push"
          footer="Master switch for visit reminders, offers, and quote replies on this device."
        >
          <ToggleRow
            title="Push Notifications"
            checked={pushEnabled}
            onChange={(v) => {
              setPushEnabled(v);
              if (v) pushToast("Notifications on", undefined, "success");
            }}
            label="Push notifications"
          />
        </InsetGroupedList>

        <InsetGroupedList header="Categories">
          <ToggleRow
            title="Visit Reminders"
            checked={visits && pushEnabled}
            onChange={setVisits}
            label="Visits"
          />
          <ToggleRow
            title="Offers & Promotions"
            checked={offers && pushEnabled}
            onChange={setOffers}
            label="Offers"
          />
          <ToggleRow
            title="Quote Replies"
            checked={quotes && pushEnabled}
            onChange={setQuotes}
            label="Quotes"
          />
        </InsetGroupedList>

        <InsetGroupedList header="Channels">
          <ToggleRow title="Email Updates" checked={email} onChange={setEmail} label="Email" />
          <ToggleRow title="SMS Alerts" checked={sms} onChange={setSms} label="SMS" />
        </InsetGroupedList>
      </div>
    </ScreenContainer>
  );
}
