import { createFileRoute } from "@tanstack/react-router";
import {
  AppHeader,
  LinkButton,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { HOW_WE_WORK } from "@/data/content";

export const Route = createFileRoute("/app/how-we-work")({
  component: HowWeWorkScreen,
});

function HowWeWorkScreen() {
  useEdgeSwipeBack();

  return (
    <ScreenContainer>
      <AppHeader title="How We Work" back />
      <div className="space-y-6 px-4 pb-10 pt-2">
        <p className="text-[16px] leading-relaxed text-text-secondary">
          Trust our lawn care experts in the District of Columbia and Prince George's County, MD.
        </p>

        <ol className="relative space-y-0 pl-2">
          {HOW_WE_WORK.map((step, i) => {
            const last = i === HOW_WE_WORK.length - 1;
            return (
              <li key={step.step} className="relative flex gap-4 pb-8 last:pb-0">
                {!last ? (
                  <span className="absolute left-[17px] top-10 bottom-0 w-px bg-divider" />
                ) : null}
                <div className="relative z-[1] flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-bold text-primary-foreground">
                  {step.step}
                </div>
                <div className="min-w-0 flex-1 pt-1">
                  <h3 className="text-[18px] font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-text-secondary">
                    {step.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <LinkButton to="/app/book" full>
          Get a Quote
        </LinkButton>
      </div>
    </ScreenContainer>
  );
}
