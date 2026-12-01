import { createFileRoute } from "@tanstack/react-router";
import {
  AppHeader,
  Badge,
  Card,
  EmptyState,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { PAYMENTS } from "@/config/brand";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app/profile/invoices")({
  component: InvoicesScreen,
});

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function InvoicesScreen() {
  useEdgeSwipeBack();
  const { invoices } = useApp();

  return (
    <ScreenContainer>
      <AppHeader title="Invoices" back fallbackTo="/app/profile" />
      <div className="space-y-5 px-4 pb-10 pt-2">
        {!invoices.length ? (
          <EmptyState
            title="No invoices yet"
            body="After your first completed service, invoices will show Paid or Pending status here."
          />
        ) : (
          <div className="space-y-3">
            {invoices.map((inv) => (
              <Card key={inv.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[17px] font-semibold text-foreground">{inv.title}</h3>
                    <p className="mt-0.5 text-[14px] text-text-secondary">{formatDate(inv.date)}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-[17px] font-semibold text-foreground">{inv.amount}</div>
                    <div className="mt-1">
                      <Badge tone={inv.status === "Paid" ? "success" : "warning"}>
                        {inv.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        <Card>
          <h3 className="text-[16px] font-semibold text-foreground">Payment Methods</h3>
          <p className="mt-1 text-[14px] text-text-secondary">
            Deposits and balances can be paid with {PAYMENTS.methods.join(", ")}.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {PAYMENTS.methods.map((m) => (
              <li
                key={m}
                className="rounded-full bg-muted px-3 py-1.5 text-[13px] font-medium text-foreground"
              >
                {m}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[13px] leading-relaxed text-text-secondary">
            {PAYMENTS.paypalFeeNote}
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-text-secondary">
            {PAYMENTS.balanceNote}
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-text-secondary">{PAYMENTS.tipNote}</p>
        </Card>
      </div>
    </ScreenContainer>
  );
}
