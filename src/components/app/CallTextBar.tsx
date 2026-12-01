import { MessageSquare, Phone } from "lucide-react";
import { useState } from "react";
import { CONTACT } from "@/config/brand";
import { Button, Sheet } from "./primitives";

export function CallTextBar({
  collapsed = true,
  className,
}: {
  collapsed?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  if (!collapsed) {
    return (
      <div className={className}>
        <p className="mb-2 text-center text-[13px] font-medium text-text-secondary">
          {CONTACT.callTextLabel}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <a href={`tel:${CONTACT.callTel}`}>
            <Button full variant="primary" className="gap-2">
              <Phone size={18} /> Call Now
            </Button>
          </a>
          <a href={`sms:${CONTACT.textSms}`}>
            <Button full variant="outline" className="gap-2">
              <MessageSquare size={18} /> Text Us
            </Button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`pressable absolute left-1/2 z-[55] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-primary-foreground shadow-lg ${className ?? ""}`}
        style={{ bottom: "calc(var(--tab-height) + env(safe-area-inset-bottom) + 10px)" }}
        aria-label={CONTACT.callTextLabel}
      >
        <Phone size={16} />
        <span className="text-[13px] font-semibold">Call / Text</span>
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title={CONTACT.callTextLabel}>
        <div className="space-y-3 pb-2">
          <a href={`tel:${CONTACT.callTel}`} className="block">
            <Button full>
              <Phone size={18} /> Call Now: {CONTACT.callDisplay}
            </Button>
          </a>
          <a href={`sms:${CONTACT.textSms}`} className="block">
            <Button full variant="outline">
              <MessageSquare size={18} /> Text Us: {CONTACT.textDisplay}
            </Button>
          </a>
        </div>
      </Sheet>
    </>
  );
}

export function CallTextInline() {
  return (
    <div className="grid grid-cols-2 gap-2">
      <a href={`tel:${CONTACT.callTel}`}>
        <Button full className="h-11 text-[15px]">
          <Phone size={16} /> Call
        </Button>
      </a>
      <a href={`sms:${CONTACT.textSms}`}>
        <Button full variant="outline" className="h-11 text-[15px]">
          <MessageSquare size={16} /> Text
        </Button>
      </a>
    </div>
  );
}
