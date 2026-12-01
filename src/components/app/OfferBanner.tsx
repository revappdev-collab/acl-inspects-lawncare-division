import { ArrowDownRight, MessageSquare, Phone } from "lucide-react";
import { OFFER, CONTACT } from "@/config/brand";
import { Badge } from "./primitives";

export function OfferBanner({ className }: { className?: string }) {
  if (!OFFER.enabled) return null;
  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-primary p-4 text-primary-foreground shadow-[0_10px_28px_rgba(6,44,29,0.22)] ${className ?? ""}`}
    >
      <div className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-accent/25" />
      <div className="pointer-events-none absolute -bottom-10 left-10 h-24 w-24 rounded-full bg-accent/15" />
      <Badge tone="accent" className="mb-2">
        {OFFER.badge}
      </Badge>
      <h3 className="font-display text-[22px] font-semibold leading-tight">{OFFER.title}</h3>
      <p className="mt-1 text-[14px] text-primary-foreground/85">{OFFER.subtext}</p>
      <div className="mt-3 flex items-center gap-2">
        <ArrowDownRight className="shrink-0 text-accent" size={22} aria-hidden />
        <div className="flex flex-1 gap-2">
          <a
            href={`tel:${CONTACT.callTel}`}
            className="pressable inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-accent text-[14px] font-semibold text-accent-foreground"
          >
            <Phone size={15} /> Call
          </a>
          <a
            href={`sms:${CONTACT.textSms}`}
            className="pressable inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-white/12 text-[14px] font-semibold text-primary-foreground ring-1 ring-white/25"
          >
            <MessageSquare size={15} /> Text
          </a>
        </div>
      </div>
    </div>
  );
}
