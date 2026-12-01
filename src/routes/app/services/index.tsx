import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CallTextBar } from "@/components/app/CallTextBar";
import {
  AppHeader,
  Badge,
  Chip,
  ScreenContainer,
} from "@/components/app/primitives";
import { CORE_CATEGORIES, getService } from "@/data/content";

export const Route = createFileRoute("/app/services/")({
  component: ServicesScreen,
});

const FILTERS = ["All", "Mowing", "Turf", "Mulching", "Cleanup", "Irrigation", "Snow"] as const;

function ServicesScreen() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const treeShrub = getService("tree-shrub");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CORE_CATEGORIES.filter((s) => {
      const matchesFilter = filter === "All" || s.categoryChip === filter;
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.blurb.toLowerCase().includes(q) ||
        s.shortTitle.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  const showTree =
    !!treeShrub &&
    (filter === "All" || treeShrub.categoryChip === filter) &&
    (!query.trim() ||
      treeShrub.title.toLowerCase().includes(query.trim().toLowerCase()) ||
      treeShrub.blurb.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <ScreenContainer tabBarPadding callBarPadding>
      <AppHeader title="Services">
        <div className="px-4 pb-3">
          <label className="relative block">
            <Search
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services"
              className="h-11 w-full rounded-lg border border-divider bg-surface pl-10 pr-4 text-[16px] text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </label>
          <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1 no-scrollbar">
            {FILTERS.map((chip) => (
              <Chip key={chip} active={filter === chip} onClick={() => setFilter(chip)}>
                {chip}
              </Chip>
            ))}
          </div>
        </div>
      </AppHeader>

      <div className="space-y-3 px-4 pb-8 pt-3">
        <section className="space-y-2.5">
          {filtered.map((service) => (
            <Link
              key={service.id}
              to="/app/services/$serviceId"
              params={{ serviceId: service.id }}
              className="pressable flex overflow-hidden rounded-xl border border-divider/80 bg-card shadow-[0_6px_18px_rgba(6,44,29,0.05)]"
            >
              <div className="relative h-[104px] w-[96px] shrink-0">
                <img src={service.image} alt="" className="h-full w-full object-cover" />
                <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[12px] font-bold text-primary-foreground">
                  {service.number}
                </span>
              </div>
              <div className="flex min-w-0 flex-1 items-center gap-2 p-3">
                <div className="min-w-0 flex-1">
                  <h3 className="text-[16px] font-semibold leading-snug text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-text-secondary">
                    {service.blurb}
                  </p>
                  <p className="mt-1.5 text-[13px] font-semibold text-primary">{service.priceFrom}</p>
                </div>
                <ChevronRight size={18} className="shrink-0 text-muted-foreground" />
              </div>
            </Link>
          ))}
          {filtered.length === 0 && !showTree ? (
            <p className="py-8 text-center text-[15px] text-text-secondary">
              No services match your search.
            </p>
          ) : null}
        </section>

        {showTree && treeShrub ? (
          <section>
            <h2 className="mb-2 text-[13px] font-normal uppercase tracking-[0.02em] text-text-secondary">
              Landscape Specialty
            </h2>
            <Link
              to="/app/services/$serviceId"
              params={{ serviceId: treeShrub.id }}
              className="pressable flex overflow-hidden rounded-xl border border-divider/80 bg-card shadow-[0_6px_18px_rgba(6,44,29,0.05)]"
            >
              <img
                src={treeShrub.image}
                alt=""
                className="h-[104px] w-[96px] shrink-0 object-cover"
              />
              <div className="flex min-w-0 flex-1 items-center gap-2 p-3">
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <h3 className="text-[16px] font-semibold text-foreground">{treeShrub.title}</h3>
                    <Badge tone="accent">Custom</Badge>
                  </div>
                  <p className="line-clamp-2 text-[13px] leading-snug text-text-secondary">
                    {treeShrub.blurb}
                  </p>
                  <p className="mt-1.5 text-[13px] font-semibold text-primary">
                    {treeShrub.priceFrom}
                  </p>
                </div>
                <ChevronRight size={18} className="shrink-0 text-muted-foreground" />
              </div>
            </Link>
          </section>
        ) : null}

        <Link
          to="/app/program"
          className="pressable relative block overflow-hidden rounded-xl bg-primary p-5 text-primary-foreground shadow-[0_12px_28px_rgba(6,44,29,0.22)]"
        >
          <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-accent/20" />
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
            Year-round care
          </p>
          <h3 className="mt-1 font-display text-[24px] font-semibold leading-tight">
            Complete Property Care Program
          </h3>
          <p className="mt-2 text-[14px] text-primary-foreground/85">
            One accountable team for mowing, turf health, cleanups, and winter response.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-[15px] font-semibold text-accent">
            View program <ChevronRight size={16} />
          </span>
        </Link>
      </div>

      <CallTextBar collapsed />
    </ScreenContainer>
  );
}
