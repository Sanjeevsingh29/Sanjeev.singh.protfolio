"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Compass,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  Settings2,
  TrendingUp,
  Users,
  Wallet,
  X,
} from "lucide-react";
import {
  EntrepreneurshipHighlight,
  EntrepreneurshipVenture,
  portfolioData,
} from "@/data/portfolio";

const highlightIconMap: Record<
  EntrepreneurshipHighlight["icon"],
  typeof TrendingUp
> = {
  TrendingUp,
  Wallet,
  Settings2,
  Cpu,
  Users,
  Layers,
};

function RevealBlock({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 motion-reduce:opacity-100 motion-reduce:translate-y-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function EntrepreneurshipSection() {
  const { entrepreneurship } = portfolioData;
  const [selectedVenture, setSelectedVenture] =
    useState<EntrepreneurshipVenture | null>(null);

  useEffect(() => {
    if (!selectedVenture) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedVenture(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedVenture]);

  return (
    <section
      id="entrepreneurship"
      className="scroll-mt-20 py-20 bg-gradient-to-b from-slate-50 via-white to-emerald-50/30"
    >
      <div className="container px-4 md:px-6 mx-auto">
        {/* 1. Section Heading */}
        <RevealBlock className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
            <Briefcase className="h-4 w-4" />
            {entrepreneurship.badge}
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-3">
            {entrepreneurship.title}
          </h2>

          <p className="text-lg md:text-xl text-emerald-700 font-medium mb-4">
            {entrepreneurship.subtitle}
          </p>

          <p className="text-sand-600 leading-relaxed text-sm md:text-base">
            {entrepreneurship.introduction}
          </p>
        </RevealBlock>

        {/* 2. Company Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-14">
          {entrepreneurship.ventures.map((venture, index) => (
            <RevealBlock key={venture.id} delayMs={index * 100}>
              <article className="h-full bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 hover:border-emerald-200 group flex flex-col">
                <div
                  className={`h-1.5 w-full bg-gradient-to-r ${venture.accentGradient}`}
                />

                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="h-14 w-14 rounded-xl overflow-hidden shadow-sm border border-slate-200 shrink-0 bg-white">
                      <img
                        src={venture.logo}
                        alt={`${venture.name} logo`}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-navy-900 group-hover:text-emerald-700 transition-colors mb-1.5">
                        {venture.name}
                      </h3>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {venture.role}
                        </span>

                        {venture.websiteLabel && (
                          <span className="inline-flex items-center gap-1 text-xs text-sand-500">
                            <Globe className="h-3.5 w-3.5 text-emerald-600" />
                            {venture.websiteLabel}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-5">
                    {venture.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {venture.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700"
                      >
                        {area}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    {venture.showcaseImages ? (
                      <button
                        type="button"
                        onClick={() => setSelectedVenture(venture)}
                        className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-emerald-700 text-white text-sm font-medium min-h-[44px] px-4 py-2.5 rounded-md transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                      >
                        {venture.ctaLabel}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    ) : (
                      <a
                        href={venture.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium min-h-[44px] px-4 py-2.5 rounded-md transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                      >
                        {venture.ctaLabel}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}

                    {venture.websiteUrl && (
                      <a
                        href={venture.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[44px] py-2 px-2.5 -mr-2.5 rounded-md text-xs font-medium text-sand-600 hover:text-emerald-700 hover:bg-emerald-50/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                      >
                        {venture.websiteLabel}
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>

        {/* 3. Entrepreneurial Highlights */}
        <RevealBlock className="max-w-6xl mx-auto mb-14" delayMs={100}>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-navy-900 mb-2">
              Entrepreneurial Responsibilities &amp; Strengths
            </h3>
            <p className="text-sm text-sand-600">
              Hands-on leadership across strategy, operations, finance, technology, and brand growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {entrepreneurship.highlights.map((item) => {
              const Icon = highlightIconMap[item.icon];
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300 flex items-start gap-4 group"
                >
                  <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-900 text-base mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </RevealBlock>

        {/* 4. Vision Section */}
        <RevealBlock className="max-w-4xl mx-auto" delayMs={150}>
          <div className="bg-gradient-to-br from-emerald-50 via-white to-slate-50 rounded-xl border border-emerald-200 shadow-md p-6 md:p-10 text-center">
            <div className="p-3 bg-emerald-100 text-emerald-700 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold text-navy-900 mb-3">
              {entrepreneurship.vision.heading}
            </h3>
            <p className="text-base md:text-lg text-sand-700 leading-relaxed max-w-3xl mx-auto">
              &ldquo;{entrepreneurship.vision.content}&rdquo;
            </p>
          </div>
        </RevealBlock>
      </div>

      {/* Venture Showcase Modal for Explore Venture */}
      {selectedVenture && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedVenture.name}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedVenture(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={selectedVenture.logo}
                  alt={selectedVenture.name}
                  className="h-10 w-10 rounded-lg border border-slate-200"
                />
                <div>
                  <h4 className="font-bold text-lg text-navy-900">
                    {selectedVenture.name}
                  </h4>
                  <p className="text-xs font-medium text-emerald-700">
                    {selectedVenture.role}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVenture(null)}
                aria-label="Close venture details"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md text-sand-600 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedVenture.description}
              </p>

              {selectedVenture.showcaseImages && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedVenture.showcaseImages.map((img) => (
                    <div
                      key={img.caption}
                      className="rounded-lg overflow-hidden border border-slate-200 bg-slate-50"
                    >
                      <img
                        src={img.image}
                        alt={img.caption}
                        className="w-full h-64 object-cover object-top"
                      />
                      <p className="p-2.5 text-xs font-medium text-sand-700">
                        {img.caption}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5">
                  {selectedVenture.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-100"
                    >
                      {area}
                    </span>
                  ))}
                </div>
                {selectedVenture.websiteUrl && (
                  <a
                    href={selectedVenture.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold min-h-[44px] px-4 py-2 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    Visit {selectedVenture.websiteLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
