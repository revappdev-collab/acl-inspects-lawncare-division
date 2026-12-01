import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CallTextBar } from "@/components/app/CallTextBar";
import {
  AppHeader,
  Card,
  LinkButton,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { PROGRAM } from "@/data/content";

export const Route = createFileRoute("/app/program")({
  component: ProgramScreen,
});

function ProgramScreen() {
  useEdgeSwipeBack(true);

  return (
    <ScreenContainer callBarPadding>
      <AppHeader title="Program" back fallbackTo="/app/services" />

      <div className="space-y-6 px-4 pb-8">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-primary">
            Complete care
          </p>
          <h1 className="mt-1 font-display text-[32px] font-bold leading-tight tracking-tight text-foreground">
            {PROGRAM.title}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">{PROGRAM.intro}</p>
        </div>

        <Card>
          <h2 className="text-[17px] font-semibold text-foreground">What&apos;s Included</h2>
          <ul className="mt-3 space-y-2.5">
            {PROGRAM.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[15px] text-foreground">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                  <Check size={12} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="bg-primary text-primary-foreground">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
            Flagship plan
          </p>
          <h2 className="mt-1 font-display text-[26px] font-semibold leading-tight">
            {PROGRAM.yearRound.title}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-primary-foreground/85">
            {PROGRAM.yearRound.text}
          </p>
          <p className="mt-3 text-[14px] font-medium text-accent">{PROGRAM.yearRound.note}</p>
        </Card>

        <div className="grid gap-2.5">
          <Card>
            <h3 className="text-[16px] font-semibold text-foreground">Why it matters</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">
              {PROGRAM.whyItMatters}
            </p>
          </Card>
          <Card>
            <h3 className="text-[16px] font-semibold text-foreground">The Result</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">{PROGRAM.result}</p>
          </Card>
        </div>

        <section>
          <h2 className="mb-3 text-[20px] font-semibold text-foreground">Built for Results</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {PROGRAM.benefits.map((b) => (
              <Card key={b.title} className="min-h-[108px]">
                <h3 className="text-[15px] font-semibold text-foreground">{b.title}</h3>
                <p className="mt-1.5 text-[13px] leading-snug text-text-secondary">{b.text}</p>
              </Card>
            ))}
          </div>
        </section>

        <LinkButton to="/app/book" full>
          Get Your Custom Quote
        </LinkButton>
      </div>

      <CallTextBar collapsed />
    </ScreenContainer>
  );
}
