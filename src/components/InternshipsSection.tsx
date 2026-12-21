"use client";

import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  FileText,
  MapPin,
  Maximize2,
  UserCheck,
  X,
} from "lucide-react";
import { InternshipItem, portfolioData } from "@/data/portfolio";

type ModalState =
  | { type: "certificate"; item: InternshipItem }
  | { type: "offerLetter"; item: InternshipItem }
  | null;

export function InternshipsSection() {
  const [modal, setModal] = useState<ModalState>(null);
  const [visibleIds, setVisibleIds] = useState<Record<string, boolean>>({});
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      const allVisible: Record<string, boolean> = {};
      for (const item of portfolioData.internships) {
        allVisible[item.id] = true;
      }
      setVisibleIds(allVisible);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.internshipId;
            if (id) {
              setVisibleIds((prev) => ({ ...prev, [id]: true }));
              observer.unobserve(entry.target);
            }
          }
        }
      },
      { threshold: 0.01 }
    );

    for (const el of Object.values(cardRefs.current)) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!modal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modal]);

  return (
    <section id="internships" className="scroll-mt-20 py-20 bg-white">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-3">
            Internships
          </h2>
          <p className="text-sand-600 text-sm md:text-base">
            Verified hands-on experience in site reliability engineering and cybersecurity investigation.
          </p>
        </div>

        <div className="relative space-y-8 md:pl-8 md:before:content-[''] md:before:absolute md:before:left-2.5 md:before:top-6 md:before:bottom-6 md:before:w-0.5 md:before:bg-emerald-100">
          {portfolioData.internships.map((item, idx) => {
            const isVisible = Boolean(visibleIds[item.id]);
            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[item.id] = el;
                }}
                data-internship-id={item.id}
                style={{ transitionDelay: `${idx * 80}ms` }}
                className={`relative transition-all duration-700 ease-out motion-reduce:transition-none ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4 motion-reduce:opacity-100 motion-reduce:translate-y-0"
                }`}
              >
                {/* Timeline node on md+ */}
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -left-[29px] top-8 h-3.5 w-3.5 rounded-full bg-emerald-600 ring-4 ring-emerald-100"
                />

                <article className="bg-white rounded-xl shadow-md p-6 md:p-8 border border-slate-200 transition-all duration-300 hover:shadow-xl hover:border-emerald-200">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="shrink-0 mx-auto md:mx-0">
                      <img
                        src={item.image}
                        alt={`${item.organization} logo`}
                        className="h-20 w-20 rounded-xl border border-slate-200 object-contain bg-white shadow-sm p-1"
                      />
                    </div>

                    <div className="flex-1 min-w-0 w-full">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-navy-900">
                            {item.role}
                          </h3>
                          <p className="text-sm font-semibold text-emerald-700 mt-0.5">
                            {item.organization}
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                          <BadgeCheck className="h-3.5 w-3.5" />
                          {item.badge}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-600 mb-4">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          {item.period}
                        </span>
                        {item.duration && (
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            {item.duration}
                          </span>
                        )}
                        {item.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            {item.location}
                          </span>
                        )}
                        {item.hrManager && (
                          <span className="inline-flex items-center gap-1.5">
                            <UserCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            HR Manager: {item.hrManager}
                          </span>
                        )}
                      </div>

                      <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {item.highlights.length > 0 && (
                        <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
                          {item.highlights.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}

                      {/* Original Completion Certificate Preview */}
                      {item.certificatePreviewUrl && (
                        <div className="mt-6 pt-5 border-t border-slate-100">
                          <div className="rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden">
                            <div className="px-4 py-2.5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 text-xs font-semibold text-navy-900">
                                <BadgeCheck className="h-4 w-4 text-emerald-700 shrink-0" />
                                <span>
                                  Original Completion Certificate
                                  {item.certificateId
                                    ? ` (${item.certificateId})`
                                    : ""}
                                </span>
                              </div>
                              {item.signedDate && (
                                <span className="text-xs text-slate-500">
                                  Signed: {item.signedDate}
                                </span>
                              )}
                            </div>

                            <div className="p-4">
                              <button
                                type="button"
                                onClick={() =>
                                  setModal({ type: "certificate", item })
                                }
                                aria-label={`Enlarge ${item.organization} completion certificate`}
                                className="relative block w-full max-w-2xl mx-auto rounded-lg overflow-hidden border border-slate-200 bg-white shadow-sm group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                              >
                                <img
                                  src={item.certificatePreviewUrl}
                                  alt={`${item.organization} Internship Completion Certificate (${item.certificateId ?? ""})`}
                                  className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                                />
                                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-slate-900/85 text-white text-xs font-medium px-3 py-1.5 rounded-full shadow opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                                  <Maximize2 className="h-3.5 w-3.5" />
                                  Click to Enlarge
                                </span>
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Supporting Document: Separate Offer Letter */}
                      {item.offerLetterPdfUrl && (
                        <div className="mt-4 rounded-lg border border-slate-200 bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="p-2 rounded-lg bg-slate-100 text-slate-700 shrink-0">
                              <FileText className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-navy-900">
                                Supporting Document: Internship Offer Letter
                              </p>
                              <p className="text-xs text-slate-500">
                                {item.organization}
                                {item.offerLetterDate
                                  ? ` · Issued ${item.offerLetterDate}`
                                  : ""}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setModal({ type: "offerLetter", item })
                              }
                              className="inline-flex items-center gap-1.5 border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-medium min-h-[44px] px-3.5 py-2 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                            >
                              <FileText className="h-3.5 w-3.5" />
                              View Offer Letter
                            </button>

                            <a
                              href={item.offerLetterPdfUrl}
                              download={
                                item.offerLetterDownloadName ??
                                "Offer_Letter.pdf"
                              }
                              aria-label="Download Offer Letter PDF"
                              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800 min-h-[44px] px-3 py-2 rounded-md hover:bg-emerald-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                            >
                              <Download className="h-3.5 w-3.5" />
                              PDF
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {modal?.type === "certificate" && modal.item.certificatePreviewUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Completion Certificate Preview"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-5xl w-full overflow-hidden border border-slate-200 flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-base text-navy-900">
                  {modal.item.organization} — Completion Certificate
                </h4>
                <p className="text-xs text-slate-500">
                  {modal.item.role}
                  {modal.item.certificateId
                    ? ` · Certificate ID: ${modal.item.certificateId}`
                    : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close certificate preview"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-100 flex-1 overflow-auto flex items-center justify-center">
              <img
                src={modal.item.certificatePreviewUrl}
                alt={`${modal.item.organization} Internship Completion Certificate`}
                className="max-h-[70vh] w-auto max-w-full rounded-md shadow-lg object-contain"
              />
            </div>

            <div className="px-5 py-3 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
              <a
                href={modal.item.certificatePreviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] py-2 px-2 -ml-2 rounded-md text-xs sm:text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                Open Image in New Tab
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              {modal.item.certificatePdfUrl && (
                <a
                  href={modal.item.certificatePdfUrl}
                  download={
                    modal.item.certificateDownloadName ?? "Certificate.pdf"
                  }
                  className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-medium min-h-[44px] px-4 py-2 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <Download className="h-4 w-4" />
                  Download Certificate (PDF)
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Offer Letter Modal (Separate Supporting Document) */}
      {modal?.type === "offerLetter" && modal.item.offerLetterPdfUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Internship Offer Letter Preview"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-4xl w-full overflow-hidden border border-slate-200 flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-base text-navy-900">
                  {modal.item.organization} — Internship Offer Letter
                </h4>
                <p className="text-xs text-slate-500">
                  Supporting Document
                  {modal.item.offerLetterDate
                    ? ` · Issued ${modal.item.offerLetterDate}`
                    : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close offer letter preview"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 bg-slate-100 min-h-[60vh]">
              <iframe
                src={modal.item.offerLetterPdfUrl}
                title={`${modal.item.organization} Internship Offer Letter`}
                className="w-full h-[68vh] border-0"
              />
            </div>

            <div className="px-5 py-3 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
              <a
                href={modal.item.offerLetterPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] py-2 px-2 -ml-2 rounded-md text-xs sm:text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                Open PDF in New Tab
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={modal.item.offerLetterPdfUrl}
                download={
                  modal.item.offerLetterDownloadName ?? "Offer_Letter.pdf"
                }
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-medium min-h-[44px] px-4 py-2 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Download className="h-4 w-4" />
                Download Offer Letter (PDF)
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
