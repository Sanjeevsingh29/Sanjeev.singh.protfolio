"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Medal,
  Rocket,
  Shield,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import {
  AchievementCategory,
  AchievementItem,
  portfolioData,
} from "@/data/portfolio";

const iconMap: Record<AchievementItem["icon"], typeof Trophy> = {
  Trophy,
  Award,
  Shield,
  Medal,
  Rocket,
  Users,
  Sparkles,
};

const categoryIconMap: Record<AchievementCategory, typeof Shield> = {
  technical: Shield,
  entrepreneurial: Rocket,
  personal: Trophy,
};

type FilterValue = "all" | AchievementCategory;

function AchievementCard({ item }: { item: AchievementItem }) {
  const Icon = iconMap[item.icon];

  return (
    <article
      className={`h-full rounded-xl shadow-md border overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col group ${
        item.featured
          ? "bg-gradient-to-br from-emerald-50/70 via-white to-white border-emerald-200 hover:border-emerald-300"
          : "bg-white border-slate-200 hover:border-emerald-200"
      }`}
    >
      <div className="p-5 flex flex-col flex-1">
        {/* Card Header: Icon, Tag & Featured Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`p-2.5 rounded-lg shrink-0 transition-colors ${
                item.featured
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-emerald-700"
              }`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full leading-snug">
              {item.tag}
            </span>
          </div>

          {item.featured && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-700 text-white shrink-0">
              Featured
            </span>
          )}
        </div>

        {/* Title */}
        <h4 className="font-bold text-lg text-navy-900 group-hover:text-emerald-700 transition-colors mb-2 leading-snug">
          {item.title}
        </h4>

        {/* Verified Ranking / Metric Callout */}
        {item.statHighlight && (
          <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/90 px-3 py-2 text-xs sm:text-sm font-semibold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>{item.statHighlight}</span>
          </div>
        )}

        {/* Description */}
        <p className="text-sm text-slate-600 leading-relaxed mb-4">
          {item.description}
        </p>

        {/* Footer Metadata: Issuer & Date */}
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span
            title={item.issuer}
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 min-w-0"
          >
            <Building2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">{item.issuer}</span>
          </span>

          {item.date && (
            <span className="inline-flex items-center gap-1 font-medium text-slate-600 shrink-0 whitespace-nowrap">
              <Calendar className="h-3 w-3 text-emerald-600 shrink-0" />
              {item.date}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function AchievementsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const categories = portfolioData.achievementCategories;
  const visibleCategories =
    activeFilter === "all"
      ? categories
      : categories.filter((cat) => cat.id === activeFilter);

  const countFor = (catId: FilterValue) =>
    catId === "all"
      ? portfolioData.achievements.length
      : portfolioData.achievements.filter((a) => a.category === catId).length;

  return (
    <section
      id="achievements"
      className="scroll-mt-20 py-20 bg-gradient-to-b from-slate-50 to-white"
    >
      <div
        ref={sectionRef}
        className={`container px-4 md:px-6 mx-auto max-w-6xl transition-all duration-700 ease-out motion-reduce:transition-none ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 motion-reduce:opacity-100 motion-reduce:translate-y-0"
        }`}
      >
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
            <Trophy className="h-4 w-4" />
            Verified Recognition &amp; Milestones
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-3">
            Achievements
          </h2>
          <p className="text-sand-600 text-sm md:text-base leading-relaxed">
            Verified milestones across cybersecurity rankings, entrepreneurial showcases and personal leadership backed by original records and certificates.
          </p>
        </div>

        {/* Interactive Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter achievements by category"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-sm font-medium transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
              activeFilter === "all"
                ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                : "bg-white text-sand-700 border-slate-200 hover:border-emerald-300 hover:text-emerald-700"
            }`}
          >
            <span>All Achievements</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                activeFilter === "all"
                  ? "bg-emerald-800 text-emerald-100"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {countFor("all")}
            </span>
          </button>

          {categories.map((cat) => {
            const CatIcon = categoryIconMap[cat.id];
            const isActive = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(cat.id)}
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-sm font-medium transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                  isActive
                    ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                    : "bg-white text-sand-700 border-slate-200 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                <CatIcon className="h-4 w-4 shrink-0" />
                <span>{cat.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    isActive
                      ? "bg-emerald-800 text-emerald-100"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {countFor(cat.id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Categorized Achievement Groups */}
        <div className="space-y-14">
          {visibleCategories.map((category) => {
            const CatIcon = categoryIconMap[category.id];
            const items = portfolioData.achievements.filter(
              (item) => item.category === category.id
            );
            const gridColsClass =
              items.length === 3
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1 md:grid-cols-2";

            return (
              <div key={category.id}>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-6 border-b border-slate-200">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 shrink-0 mt-0.5">
                      <CatIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-navy-900">
                        {category.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-sand-600 mt-0.5">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full self-start sm:self-auto shrink-0">
                    {items.length} Verified
                  </span>
                </div>

                <div className={`grid ${gridColsClass} gap-6`}>
                  {items.map((item) => (
                    <AchievementCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
