import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  AppHeader,
  ScreenContainer,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { SHOWCASE } from "@/data/content";

export const Route = createFileRoute("/app/showcase")({
  component: ShowcaseScreen,
});

function ShowcaseScreen() {
  useEdgeSwipeBack();
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  return (
    <ScreenContainer>
      <AppHeader title="Visual Showcase" back />
      <div className="grid grid-cols-2 gap-3 px-4 pb-10 pt-2">
        {SHOWCASE.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setViewerIndex(i)}
            className="pressable overflow-hidden rounded-xl border border-divider/80 bg-card text-left"
          >
            <img src={item.image} alt={item.title} className="aspect-[4/5] w-full object-cover" />
            <div className="p-3">
              <div className="text-[15px] font-semibold text-foreground">{item.title}</div>
              <div className="mt-0.5 text-[12px] leading-snug text-text-secondary">
                {item.subtitle}
              </div>
            </div>
          </button>
        ))}
      </div>

      {viewerIndex != null ? (
        <FullscreenViewer
          index={viewerIndex}
          onChange={setViewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      ) : null}
    </ScreenContainer>
  );
}

function FullscreenViewer({
  index,
  onChange,
  onClose,
}: {
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const startX = useRef<number | null>(null);
  const item = SHOWCASE[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onChange(Math.max(0, index - 1));
      if (e.key === "ArrowRight") onChange(Math.min(SHOWCASE.length - 1, index + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onChange, onClose]);

  return (
    <div
      className="absolute inset-0 z-[70] flex flex-col bg-black"
      onTouchStart={(e) => {
        startX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (startX.current == null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - startX.current;
        if (dx > 60) onChange(Math.max(0, index - 1));
        else if (dx < -60) onChange(Math.min(SHOWCASE.length - 1, index + 1));
        startX.current = null;
      }}
    >
      <div
        className="flex items-center justify-between px-2"
        style={{ paddingTop: "var(--safe-top)" }}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center text-white"
        >
          <X size={24} />
        </button>
        <span className="text-[15px] font-medium text-white/90">
          {index + 1} / {SHOWCASE.length}
        </span>
        <div className="w-11" />
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2">
        <button
          type="button"
          aria-label="Previous"
          disabled={index === 0}
          onClick={() => onChange(Math.max(0, index - 1))}
          className="absolute left-1 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white disabled:opacity-30"
        >
          <ChevronLeft size={22} />
        </button>
        <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
        <button
          type="button"
          aria-label="Next"
          disabled={index === SHOWCASE.length - 1}
          onClick={() => onChange(Math.min(SHOWCASE.length - 1, index + 1))}
          className="absolute right-1 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white disabled:opacity-30"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div
        className="px-5 pb-6 pt-3 text-center"
        style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}
      >
        <div className="text-[18px] font-semibold text-white">{item.title}</div>
        <div className="mt-1 text-[14px] text-white/70">{item.subtitle}</div>
      </div>
    </div>
  );
}
