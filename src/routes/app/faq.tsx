import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { CallTextInline } from "@/components/app/CallTextBar";
import {
  AppHeader,
  LinkButton,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { FAQS } from "@/data/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/faq")({
  component: FaqScreen,
});

function FaqScreen() {
  useEdgeSwipeBack();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ScreenContainer>
      <AppHeader title="FAQ" back />
      <div className="space-y-5 px-4 pb-10 pt-2">
        <p className="text-[15px] text-text-secondary">
          Answers to the questions we hear most from DC and Maryland property owners.
        </p>

        <div className="overflow-hidden rounded-xl bg-card shadow-[0_1px_0_var(--hairline)]">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={cn(i > 0 && "border-t border-divider/70")}>
                <button
                  type="button"
                  className="pressable flex w-full items-center gap-3 px-4 py-4 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="min-w-0 flex-1 text-[16px] font-semibold text-foreground">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={cn(
                      "shrink-0 text-muted-foreground transition-transform",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                {isOpen ? (
                  <div className="px-4 pb-4 text-[15px] leading-relaxed whitespace-pre-line text-text-secondary">
                    {item.a}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <CallTextInline />
        <LinkButton to="/app/contact" variant="outline" full>
          Still have questions? Contact us
        </LinkButton>
      </div>
    </ScreenContainer>
  );
}
