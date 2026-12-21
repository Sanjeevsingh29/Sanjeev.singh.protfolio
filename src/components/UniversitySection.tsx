"use client";

import { useEffect, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import {
  Activity,
  Award,
  Blocks,
  BookOpen,
  Brain,
  Calculator,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code,
  Cpu,
  Crosshair,
  Database,
  ExternalLink,
  FileSearch,
  FileText,
  GitBranch,
  GraduationCap,
  KeyRound,
  Lock,
  MapPin,
  MessageSquare,
  Network,
  Play,
  Scale,
  Server,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  portfolioData,
  UniversityCourseItem,
  UniversityTab,
} from "@/data/portfolio";

const tabIconMap: Record<UniversityTab["icon"], typeof MapPin> = {
  MapPin,
  BookOpen,
  ShieldCheck,
  Award,
  Calendar,
  Sparkles,
};

const highlightIconMap: Record<string, typeof BookOpen> = {
  BookOpen,
  Users,
  Award,
};

const courseIconMap: Record<UniversityCourseItem["icon"], typeof Code> = {
  Network,
  FileSearch,
  Lock,
  Scale,
  Cloud,
  Crosshair,
  Code,
  Shield,
  Calculator,
  Cpu,
  MessageSquare,
  GitBranch,
  Server,
  Blocks,
  Database,
  Brain,
  KeyRound,
  Activity,
  FileText,
  ShieldCheck,
};

function YouTubeEmbed({
  embedUrl,
  title,
}: {
  embedUrl: string;
  title: string;
}) {
  return (
    <iframe
      src={embedUrl}
      title={title}
      className="w-full h-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  );
}

function TabbedShowcase({
  tabs,
  activeTabId,
  onTabChange,
  tabPrefix,
  tabListLabel,
  videoAnchorId,
  embedded = false,
  renderBanner,
}: {
  tabs: UniversityTab[];
  activeTabId: string;
  onTabChange: (id: string) => void;
  tabPrefix: string;
  tabListLabel: string;
  videoAnchorId?: string;
  embedded?: boolean;
  renderBanner?: (tab: UniversityTab) => ReactNode;
}) {
  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];
  const [selectedCaption, setSelectedCaption] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const customBanner = renderBanner?.(activeTab);
  const selectedItem = activeTab.gallery.find(
    (item) => item.caption === selectedCaption && item.description
  );
  const photoItems = activeTab.gallery.filter(
    (item) => !item.videoEmbedUrl && !item.description
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft" && photoItems.length > 1) {
        setLightboxIndex(
          (prev) => (prev === null ? null : (prev - 1 + photoItems.length) % photoItems.length)
        );
      } else if (e.key === "ArrowRight" && photoItems.length > 1) {
        setLightboxIndex(
          (prev) => (prev === null ? null : (prev + 1) % photoItems.length)
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, photoItems.length]);
  const hasMixedAspects = activeTab.gallery.some((item) => item.aspect);
  const landscapeItems = activeTab.gallery.filter(
    (item) => item.aspect === "landscape"
  );
  const portraitItems = activeTab.gallery.filter(
    (item) => item.aspect === "portrait"
  );
  const landscapeGridClass =
    landscapeItems.length === 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  const landscapeAspectClass =
    landscapeItems.length === 2 ? "aspect-[2/1]" : "aspect-[3/2]";
  const portraitGridClass = activeTab.banner.localVideoUrl
    ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
    : portraitItems.length === 9
      ? "grid-cols-2 sm:grid-cols-3"
      : portraitItems.length >= 8
        ? "grid-cols-2 sm:grid-cols-4"
        : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";
  const gridColsClass =
    activeTab.gallery.length >= 6
      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
      : activeTab.gallery.length === 5
        ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
        : "grid-cols-1 md:grid-cols-3";

  const portraitFirst = activeTab.gallery[0]?.aspect === "portrait";
  const openPhotoLightbox = (caption: string) => {
    const idx = photoItems.findIndex((p) => p.caption === caption);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const landscapeBlock = landscapeItems.length > 0 && (
    <div className={`grid ${landscapeGridClass} gap-4`}>
      {landscapeItems.map((item) => (
        <button
          key={item.caption}
          type="button"
          onClick={() => openPhotoLightbox(item.caption)}
          className={`relative ${landscapeAspectClass} w-full rounded-xl overflow-hidden group cursor-pointer shadow-sm border border-slate-200 text-left bg-slate-100`}
        >
          <img
            src={item.image}
            alt={item.caption}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-3 opacity-90 group-hover:opacity-100 transition-opacity">
            <span className="text-xs font-medium text-white">
              {item.caption}
            </span>
          </div>
        </button>
      ))}
    </div>
  );

  const portraitBlock = (portraitItems.length > 0 ||
    activeTab.banner.localVideoUrl) && (
    <div className={`grid ${portraitGridClass} gap-4`}>
      {portraitItems.map((item) => (
        <button
          key={item.caption}
          type="button"
          onClick={() => openPhotoLightbox(item.caption)}
          className="relative aspect-[3/4] w-full rounded-xl overflow-hidden group cursor-pointer shadow-sm border border-slate-200 text-left bg-slate-100"
        >
          <img
            src={item.image}
            alt={item.caption}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-2.5 opacity-90 group-hover:opacity-100 transition-opacity">
            <span className="text-[11px] font-medium text-white leading-tight block">
              {item.caption}
            </span>
          </div>
        </button>
      ))}

      {activeTab.banner.localVideoUrl && (
        <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden shadow-sm border border-purple-200 bg-black">
          <video
            src={activeTab.banner.localVideoUrl}
            controls
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      )}
    </div>
  );

  const handleSelectTab = (id: string) => {
    setSelectedCaption(null);
    setLightboxIndex(null);
    onTabChange(id);
  };

  const handleTabKeyDown = (
    e: ReactKeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIndex =
      e.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length;
    handleSelectTab(tabs[nextIndex].id);
  };

  const mobileTabGridClass =
    tabs.length === 4
      ? "grid grid-cols-2 sm:flex sm:flex-wrap"
      : tabs.length === 3
        ? "grid grid-cols-3 sm:flex sm:flex-wrap"
        : "flex flex-wrap";

  return (
    <div
      className={
        embedded
          ? "border-t border-purple-100 bg-slate-50/40"
          : "bg-white rounded-xl shadow-md overflow-hidden mb-10 border border-slate-200"
      }
    >
      <div
        role="tablist"
        aria-label={tabListLabel}
        className={`${mobileTabGridClass} border-b border-slate-200 bg-white`}
      >
        {tabs.map((tab, index) => {
          const Icon = tabIconMap[tab.icon];
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tabPrefix}-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tabPrefix}-${tab.id}`}
              onClick={() => handleSelectTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 min-h-[44px] px-2.5 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-purple-600 ${
                isActive
                  ? "text-purple-700 border-b-2 border-purple-700 bg-purple-50/50"
                  : "text-sand-600 hover:text-purple-700 hover:bg-purple-50"
              }`}
            >
              <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${tabPrefix}-${activeTab.id}`}
        aria-labelledby={`tab-${tabPrefix}-${activeTab.id}`}
        className="p-5 sm:p-6 md:p-8"
      >
        <h3 className="text-xl font-bold text-purple-800 mb-2">
          {activeTab.heading}
        </h3>
        <p className="text-sand-600 text-sm mb-6 leading-relaxed">
          {activeTab.description}
        </p>

        {activeTab.courses && activeTab.courses.length > 0 && (
          <div className="mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-purple-700 mb-3">
              {activeTab.coursesHeading ?? "Core Subjects & Specialized Coursework"}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {activeTab.courses.map((course) => {
                const CourseIcon = courseIconMap[course.icon];
                return (
                  <div
                    key={course.title}
                    className="rounded-lg border border-purple-100 bg-purple-50/40 p-3.5 sm:p-4 hover:bg-purple-50/80 hover:border-purple-200 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="p-2 rounded-md bg-purple-100 text-purple-700 shrink-0">
                        <CourseIcon className="h-4 w-4" />
                      </div>
                      <h5 className="font-bold text-sm text-navy-900 leading-snug">
                        {course.title}
                      </h5>
                    </div>
                    <p className="text-xs text-sand-600 leading-relaxed">
                      {course.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab.gallery.length > 0 && hasMixedAspects ? (
          <div
            className={`space-y-4 ${
              customBanner || activeTab.banner.image || activeTab.banner.videoEmbedUrl
                ? "mb-6"
                : ""
            }`}
          >
            {portraitFirst ? portraitBlock : landscapeBlock}
            {portraitFirst ? landscapeBlock : portraitBlock}
          </div>
        ) : (
          activeTab.gallery.length > 0 && (
            <div className={`grid ${gridColsClass} gap-4 mb-6`}>
              {activeTab.gallery.map((item) =>
                item.videoEmbedUrl ? (
                  <div
                    key={item.caption}
                    className="relative h-44 rounded-lg overflow-hidden shadow-sm bg-slate-950 border border-slate-200"
                  >
                    <YouTubeEmbed
                      embedUrl={item.videoEmbedUrl}
                      title={item.caption}
                    />
                  </div>
                ) : item.description ? (
                  <button
                    key={item.caption}
                    type="button"
                    onClick={() =>
                      setSelectedCaption((prev) =>
                        prev === item.caption ? null : item.caption
                      )
                    }
                    aria-expanded={selectedCaption === item.caption}
                    className={`relative aspect-[3/4] w-full rounded-lg overflow-hidden group cursor-pointer shadow-md text-left transition-all ${
                      selectedCaption === item.caption
                        ? "ring-2 ring-purple-600 ring-offset-2"
                        : "hover:ring-2 hover:ring-purple-300"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm">
                      {selectedCaption === item.caption ? "Hide info" : "Click for info"}
                    </span>
                  </button>
                ) : (
                  <button
                    key={item.caption}
                    type="button"
                    onClick={() => openPhotoLightbox(item.caption)}
                    className="relative h-44 rounded-lg overflow-hidden group cursor-pointer shadow-sm text-left"
                  >
                    <img
                      src={item.image}
                      alt={item.caption}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                )
              )}
            </div>
          )
        )}

        {selectedItem && (
          <div className="mb-6 rounded-lg border border-purple-200 bg-purple-50/80 p-4 flex items-start justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-purple-900 mb-1">
                {selectedItem.caption}
              </h4>
              <p className="text-sm text-sand-700 leading-relaxed">
                {selectedItem.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCaption(null)}
              aria-label="Close subject description"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md text-purple-700 hover:bg-purple-100 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {customBanner ? (
          customBanner
        ) : activeTab.banner.localVideoUrl && !hasMixedAspects ? (
          <div className="max-w-3xl mx-auto rounded-xl border border-purple-200 bg-gradient-to-br from-purple-50/70 via-white to-slate-50 p-4 md:p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-800 bg-purple-100 px-3 py-1 rounded-full">
                <Play className="h-3.5 w-3.5 fill-purple-700 text-purple-700" />
                {activeTab.banner.videoBadge ?? "Campus Memories Video"}
              </span>
              <span className="text-xs text-sand-600 font-medium">
                {activeTab.banner.caption}
              </span>
            </div>
            <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg border border-slate-200 bg-black">
              <video
                src={activeTab.banner.localVideoUrl}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        ) : activeTab.banner.videoEmbedUrl ? (
          <div id={videoAnchorId} className="scroll-mt-24">
            <div className="relative w-full aspect-video max-h-[460px] rounded-lg overflow-hidden shadow-md bg-slate-950 border border-slate-200">
              <YouTubeEmbed
                embedUrl={activeTab.banner.videoEmbedUrl}
                title={activeTab.banner.caption}
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-sand-600">
              <span className="font-medium text-purple-800">
                {activeTab.banner.caption}
              </span>
              {activeTab.banner.videoUrl && (
                <a
                  href={activeTab.banner.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] py-2 px-2.5 -mr-2.5 rounded-md text-purple-700 hover:text-purple-900 hover:bg-purple-50 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
                >
                  Watch on YouTube
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        ) : activeTab.banner.image ? (
          <div className="relative h-56 md:h-72 rounded-lg overflow-hidden group shadow-sm">
            <img
              src={activeTab.banner.image}
              alt={activeTab.banner.caption}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-3 left-4 bg-black/60 text-white text-xs font-medium px-3 py-1 rounded-full">
              {activeTab.banner.caption}
            </div>
          </div>
        ) : null}
        {lightboxIndex !== null && photoItems[lightboxIndex] && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={photoItems[lightboxIndex].caption}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo preview"
                className="fixed top-4 right-4 sm:absolute sm:-top-12 sm:right-0 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white z-10"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative w-full flex items-center justify-center">
                {photoItems.length > 1 && (
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + photoItems.length) % photoItems.length
                      )
                    }
                    className="absolute left-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                )}

                <img
                  src={photoItems[lightboxIndex].image}
                  alt={photoItems[lightboxIndex].caption}
                  className="max-h-[80vh] w-auto rounded-lg shadow-2xl object-contain"
                />

                {photoItems.length > 1 && (
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % photoItems.length)
                    }
                    className="absolute right-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                )}
              </div>

              <p className="mt-3 text-sm text-white/90 font-medium">
                {photoItems[lightboxIndex].caption} ({lightboxIndex + 1} / {photoItems.length})
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function UniversitySection() {
  const { university, juniorCollege } = portfolioData;
  const [activeTabId, setActiveTabId] = useState(university.tabs[0].id);
  const [activeJrTabId, setActiveJrTabId] = useState(juniorCollege.tabs[0].id);

  return (
    <section
      id="university"
      className="scroll-mt-20 py-20 bg-gradient-to-b from-emerald-50/50 to-teal-50/30"
    >
      <div className="container px-4 md:px-6 mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
            <GraduationCap className="h-4 w-4" />
            Academic Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            Education &amp; University Experience
          </h2>
          <p className="text-sand-600">
            Exploring my academic journey at {university.name} and foundational schooling in Mumbai.
          </p>
        </div>

        {/* University Overview Card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-10 border border-purple-100">
          <div className="md:flex">
            <div className="md:w-1/3 relative h-64 md:h-auto bg-purple-950">
              <img
                src={university.image}
                alt={university.name}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="p-6 md:w-2/3 md:p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-purple-800 mb-3">
                {university.name}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 text-sm text-sand-700">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-purple-600 shrink-0" />
                  <span>{university.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-purple-600 shrink-0" />
                  <span>{university.degree}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-purple-600 shrink-0" />
                  <span>{university.period}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-purple-600 shrink-0" />
                  <span>
                    {university.specialization}
                  </span>
                </div>
              </div>

              <p className="text-sand-600 mb-6 leading-relaxed text-sm md:text-base">
                {university.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={university.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-purple-700 hover:bg-purple-800 text-white font-medium min-h-[44px] px-5 py-2.5 rounded-md transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2"
                >
                  Visit University Website
                  <ChevronRight className="h-4 w-4" />
                </a>
                <a
                  href="#lpu-campus-video"
                  onClick={() => setActiveTabId("campus")}
                  className="inline-flex items-center gap-2 border border-purple-200 bg-purple-50 hover:bg-purple-100 text-purple-800 font-medium min-h-[44px] px-5 py-2.5 rounded-md transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
                >
                  <Play className="h-4 w-4 fill-purple-700 text-purple-700" />
                  Watch Campus Video
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Tabbed Showcase (LPU) */}
        <TabbedShowcase
          tabs={university.tabs}
          activeTabId={activeTabId}
          onTabChange={setActiveTabId}
          tabPrefix="lpu"
          tabListLabel="Lovely Professional University sections"
          videoAnchorId="lpu-campus-video"
        />

        {/* 12th - Sanskruti Jr. College Section with Subjects / Events / Memories */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-10 border border-purple-100">
          <div className="px-6 py-4 md:px-8 bg-gradient-to-r from-purple-50 to-white border-b border-purple-100 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-purple-800">
                {juniorCollege.name}
              </h3>
              <p className="text-xs md:text-sm text-sand-600">
                {juniorCollege.degree} · {juniorCollege.qualification} · {juniorCollege.location}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
              <Calendar className="h-3.5 w-3.5" />
              {juniorCollege.period}
            </span>
          </div>

          <TabbedShowcase
            tabs={juniorCollege.tabs}
            activeTabId={activeJrTabId}
            onTabChange={setActiveJrTabId}
            tabPrefix="jr"
            tabListLabel="Sanskruti Jr. College sections"
            embedded
            renderBanner={(tab) => {
              if (tab.id !== "subjects") return null;
              return (
                <div className="bg-white rounded-xl shadow-md overflow-hidden border border-purple-100">
                  <div className="md:flex">
                    <div className="md:w-5/12 bg-slate-950 flex items-center justify-center">
                      <div className="w-full aspect-video">
                        <YouTubeEmbed
                          embedUrl={juniorCollege.videoEmbedUrl}
                          title={juniorCollege.name}
                        />
                      </div>
                    </div>

                    <div className="p-6 md:w-7/12 md:p-8 flex flex-col justify-center">
                      <h4 className="text-2xl font-bold text-purple-800 mb-3">
                        {juniorCollege.name}
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 text-sm text-sand-700">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-purple-600 shrink-0" />
                          <span>{juniorCollege.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-purple-600 shrink-0" />
                          <span>{juniorCollege.degree}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-purple-600 shrink-0" />
                          <span>{juniorCollege.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-purple-600 shrink-0" />
                          <span>{juniorCollege.qualification}</span>
                        </div>
                      </div>

                      <p className="text-sand-600 mb-6 leading-relaxed text-sm md:text-base">
                        {juniorCollege.bio}
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={juniorCollege.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-purple-700 hover:bg-purple-800 text-white font-medium min-h-[44px] px-5 py-2.5 rounded-md transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2"
                        >
                          <Play className="h-4 w-4 fill-white" />
                          Watch on YouTube
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }}
          />
        </div>

        {/* Earlier Education & Academic Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {university.earlierEducation.map((edu) => (
            <div
              key={edu.institution}
              className="bg-white rounded-lg p-5 shadow-md border border-purple-100 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full">
                  {edu.period}
                </span>
                {edu.score && (
                  <span className="text-xs font-semibold text-emerald-700">
                    {edu.score}
                  </span>
                )}
              </div>
              <h4 className="font-bold text-navy-900 text-base mb-1">
                {edu.institution}
              </h4>
              <p className="text-sm text-sand-700 font-medium">{edu.degree}</p>
              {edu.specialization && (
                <p className="text-xs text-purple-700 mt-0.5">
                  {edu.specialization}
                </p>
              )}
              <p className="text-xs text-sand-500 mt-2 flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {edu.location}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Bottom Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {university.highlights.map((item) => {
            const Icon = highlightIconMap[item.icon] ?? BookOpen;
            return (
              <div
                key={item.title}
                className="bg-white rounded-lg p-6 shadow-md border border-purple-100 hover:shadow-lg transition-shadow"
              >
                <div className="p-3 bg-purple-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-purple-700" />
                </div>
                <h4 className="font-bold text-lg text-navy-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-sand-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
