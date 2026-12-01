import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import {
  AppHeader,
  Card,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { TESTIMONIALS } from "@/data/content";

export const Route = createFileRoute("/app/testimonials")({
  component: TestimonialsScreen,
});

function TestimonialsScreen() {
  useEdgeSwipeBack();

  return (
    <ScreenContainer>
      <AppHeader title="Testimonials" back />
      <div className="space-y-4 px-4 pb-10 pt-2">
        <p className="text-[15px] text-text-secondary">
          Real feedback from homeowners, commercial clients, and property managers we serve.
        </p>
        {TESTIMONIALS.map((t) => (
          <Card key={t.name}>
            <div className="mb-2 flex gap-0.5 text-warning">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="text-[15px] leading-relaxed text-foreground">“{t.quote}”</p>
            <div className="mt-4">
              <div className="text-[15px] font-semibold text-foreground">{t.name}</div>
              <div className="text-[13px] text-text-secondary">{t.role}</div>
            </div>
          </Card>
        ))}
      </div>
    </ScreenContainer>
  );
}
