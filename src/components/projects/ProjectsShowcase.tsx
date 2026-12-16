"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  Users,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/data";

const AVENUES = [
  "All",
  "Community Service",
  "District Priority Projects",
  "Club Service",
  "Professional Development",
] as const;

type AvenueFilter = (typeof AVENUES)[number];

export function ProjectsShowcase() {
  const [activeAvenue, setActiveAvenue] = useState<AvenueFilter>("All");
  const [flagshipIdx, setFlagshipIdx] = useState(0);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [modalPhotoIdx, setModalPhotoIdx] = useState(0);

  const flagship = useMemo(
    () => PROJECTS.find((p) => p.isFlagship) ?? PROJECTS[0],
    []
  );

  const showFlagship =
    flagship &&
    (activeAvenue === "All" || activeAvenue === flagship.avenue);

  const gridProjects = useMemo(() => {
    const rest = PROJECTS.filter((p) => p.id !== flagship?.id);
    if (activeAvenue === "All") return rest;
    return rest.filter((p) => p.avenue === activeAvenue);
  }, [activeAvenue, flagship?.id]);

  const openModal = (project: ProjectItem, startIndex = 0) => {
    setModalProject(project);
    setModalPhotoIdx(startIndex);
  };

  const closeModal = () => {
    setModalProject(null);
  };

  useEffect(() => {
    if (!modalProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowRight") {
        setModalPhotoIdx((prev) => (prev + 1) % modalProject.photos.length);
      } else if (e.key === "ArrowLeft") {
        setModalPhotoIdx(
          (prev) =>
            (prev - 1 + modalProject.photos.length) % modalProject.photos.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalProject]);

  return (
    <>
      {/* 65+ Projects Banner + Filter Bar */}
      <div className="mb-12 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-5">
          <div className="shrink-0 pr-5 border-r border-[var(--border)]">
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--gold)] leading-none">
              65+
            </p>
            <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted-foreground)] mt-1.5">
              Completed
            </p>
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--foreground)] font-semibold mb-1">
              {PROJECTS.length} Curated Signature Highlights
            </p>
            <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed max-w-xl">
              Selected flagship and avenue highlights from over 65+ service initiatives
              delivered across Coimbatore and Rotary District 3206.
            </p>
          </div>
        </div>

        {/* Avenue Filters */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by avenue"
        >
          {AVENUES.map((avenue) => {
            const count =
              avenue === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.avenue === avenue).length;
            const isActive = activeAvenue === avenue;
            return (
              <button
                key={avenue}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveAvenue(avenue)}
                className={`px-3.5 py-2 rounded-[3px] text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer border ${
                  isActive
                    ? "bg-[var(--gold)] text-[var(--background)] border-[var(--gold)] font-bold"
                    : "bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:border-[var(--border-gold)] hover:text-[var(--foreground)]"
                }`}
              >
                {avenue} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Flagship Spotlight: Project FlowControl */}
      {showFlagship && flagship && (
        <section
          aria-label={`Flagship Project: ${flagship.title}`}
          className="mb-14 rounded-[4px] border border-[var(--border-gold)] bg-[var(--surface)] overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Narrative & Metadata (6 cols) */}
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-[2px] bg-[var(--gold)] text-[var(--background)] font-extrabold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--cranberry)]" />
                    Flagship Commitment
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-[2px] bg-[var(--surface-2)] text-[var(--gold)] font-semibold">
                    {flagship.avenue}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                    {flagship.status}
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[var(--foreground)] leading-[1.08] mb-2">
                  {flagship.title}
                </h2>
                <p className="text-sm font-mono uppercase tracking-wider text-[var(--gold)] mb-5">
                  {flagship.subtitle}
                </p>

                <p className="text-sm sm:text-base text-[var(--foreground)]/90 leading-relaxed mb-4">
                  {flagship.summary}
                </p>
                <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed mb-5">
                  {flagship.description}
                </p>

                <div className="p-4 rounded-[3px] bg-[var(--background)]/70 border border-[var(--border)] mb-6">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--gold)] font-bold mb-1.5">
                    Measured Impact
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {flagship.impact}
                  </p>
                </div>
              </div>

              <div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[var(--border)] mb-6">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                      Cadence
                    </p>
                    <p className="text-xs font-semibold text-[var(--foreground)]">
                      {flagship.metric}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                      Junction
                    </p>
                    <p className="text-xs font-semibold text-[var(--foreground)]">
                      {flagship.location}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                      In Coordination With
                    </p>
                    <p className="text-xs font-semibold text-[var(--foreground)]">
                      {flagship.partners}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openModal(flagship, flagshipIdx)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-[3px] bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--background)] transition-colors cursor-pointer"
                >
                  <Images size={15} />
                  <span>Open Full Gallery ({flagship.photos.length} Photos)</span>
                </button>
              </div>
            </div>

            {/* Lead Photo + 6-Thumbnail Strip (6 cols) */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:pl-0 flex flex-col justify-between gap-4 bg-[var(--background)]/30 lg:bg-transparent">
              <button
                type="button"
                onClick={() => openModal(flagship, flagshipIdx)}
                className="group relative w-full aspect-[16/10] rounded-[3px] overflow-hidden border border-[var(--border)] bg-[var(--surface-2)] cursor-pointer text-left"
                aria-label={`Inspect ${flagship.title} photo ${flagshipIdx + 1}`}
              >
                <Image
                  src={flagship.photos[flagshipIdx]}
                  alt={`${flagship.title} deployment photo ${flagshipIdx + 1}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[var(--foreground)]">
                  <span className="px-2 py-0.5 rounded-[2px] bg-[var(--background)]/85 border border-[var(--border)]">
                    Photo {flagshipIdx + 1} / {flagship.photos.length}
                  </span>
                  <span className="text-[var(--gold-light)] uppercase tracking-wider">
                    Click to expand
                  </span>
                </div>
              </button>

              <div className="grid grid-cols-6 gap-2.5">
                {flagship.photos.map((photo, idx) => {
                  const isSelected = idx === flagshipIdx;
                  return (
                    <button
                      key={photo}
                      type="button"
                      onClick={() => setFlagshipIdx(idx)}
                      aria-label={`Preview ${flagship.title} photo ${idx + 1}`}
                      className={`relative aspect-[4/3] rounded-[2px] overflow-hidden border transition-all cursor-pointer ${
                        isSelected
                          ? "border-[var(--gold)] ring-1 ring-[var(--gold)]"
                          : "border-[var(--border)] opacity-65 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={photo}
                        alt={`${flagship.title} thumbnail ${idx + 1}`}
                        fill
                        sizes="120px"
                        className="object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Signature Highlights Grid (2-column asymmetric editorial cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {gridProjects.map((project, index) => (
          <article
            key={project.id}
            className="group rounded-[4px] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-gold)] transition-colors duration-200 overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Cover Image */}
              <button
                type="button"
                onClick={() => openModal(project, 0)}
                className="relative w-full aspect-[16/10] bg-[var(--surface-2)] overflow-hidden block cursor-pointer text-left"
                aria-label={`View gallery for ${project.title}`}
              >
                <Image
                  src={project.coverImage}
                  alt={`${project.title} — ${project.subtitle}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-[var(--background)]/20 to-transparent pointer-events-none" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-[2px] bg-[var(--background)]/85 backdrop-blur-sm border border-[var(--border)] text-[var(--gold)] font-bold">
                    {project.avenue}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-[2px] bg-[var(--background)]/85 backdrop-blur-sm border border-[var(--border)] text-[var(--foreground)]">
                    <Images size={12} className="text-[var(--gold)]" />
                    {project.photos.length} Photos
                  </span>
                </div>
              </button>

              {/* Card Body */}
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--muted-foreground)] mb-3">
                  <span>
                    // {String(index + (showFlagship ? 2 : 1)).padStart(2, "0")}
                    {project.date ? ` · ${project.date}` : ` · ${project.year}`}
                  </span>
                  {project.metric && (
                    <span className="text-[var(--gold)] font-semibold">
                      {project.metric}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold text-[var(--foreground)] tracking-tight uppercase leading-tight mb-1 group-hover:text-[var(--gold-light)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--gold)]/90 mb-4">
                  {project.subtitle}
                </p>

                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-4">
                  {project.summary}
                </p>

                <p className="text-xs text-[var(--foreground)]/80 leading-relaxed pt-3 border-t border-[var(--border)]">
                  <span className="font-mono uppercase tracking-wider text-[var(--gold)] mr-2">
                    Impact:
                  </span>
                  {project.impact}
                </p>
              </div>
            </div>

            {/* Thumbnail Preview Strip + Action */}
            <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {project.photos.map((photo, pIdx) => (
                  <button
                    key={photo}
                    type="button"
                    onClick={() => openModal(project, pIdx)}
                    aria-label={`Open ${project.title} photo ${pIdx + 1}`}
                    className="relative w-12 h-9 rounded-[2px] overflow-hidden border border-[var(--border)] hover:border-[var(--gold)] transition-colors cursor-pointer"
                  >
                    <Image
                      src={photo}
                      alt={`${project.title} photo ${pIdx + 1}`}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => openModal(project, 0)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors cursor-pointer shrink-0"
              >
                <span>View Report &amp; Photos</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom 65+ Archive Callout */}
      <div className="mt-14 p-6 sm:p-8 rounded-[4px] border border-dashed border-[var(--border)] bg-[var(--surface)]/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-[var(--gold)] font-bold mb-1.5">
            65+ Projects &amp; Counting
          </p>
          <p className="text-sm text-[var(--muted-foreground)] max-w-2xl leading-relaxed">
            These 10 projects represent signature highlights from our club&apos;s broader
            record of over 65+ executed initiatives. Complete multi-year documentation is
            archived in our Annual Scrapbooks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/#scrapbooks"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-[3px] border border-[var(--border-gold)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--background)] transition-colors"
          >
            <span>Download Scrapbooks</span>
            <ArrowUpRight size={14} />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-[3px] bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--background)] transition-colors"
          >
            <span>Partner With Us</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      {/* Project Detail & Photo Gallery Modal */}
      {modalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${modalProject.title} details and photo gallery`}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl rounded-[4px] bg-[var(--surface)] border border-[var(--border-gold)] overflow-hidden my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="px-5 py-4 border-b border-[var(--border)] flex items-center justify-between gap-4 bg-[var(--background)]">
              <div className="min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--gold)] truncate">
                  {modalProject.avenue} &middot; {modalProject.year}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--foreground)] uppercase truncate">
                  {modalProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close project modal"
                className="p-2 rounded-[3px] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--gold)] transition-colors cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="overflow-y-auto">
              {/* Uncropped Gallery Viewer */}
              <div className="relative w-full h-[260px] sm:h-[380px] bg-[var(--background)] border-b border-[var(--border)]">
                <Image
                  src={modalProject.photos[modalPhotoIdx]}
                  alt={`${modalProject.title} photo ${modalPhotoIdx + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain p-2"
                />

                {modalProject.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setModalPhotoIdx(
                          (prev) =>
                            (prev - 1 + modalProject.photos.length) %
                            modalProject.photos.length
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-[3px] bg-[var(--background)]/85 border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setModalPhotoIdx(
                          (prev) => (prev + 1) % modalProject.photos.length
                        )
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-[3px] bg-[var(--background)]/85 border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors cursor-pointer"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}

                <span className="absolute bottom-3 right-3 text-[11px] font-mono px-2.5 py-1 rounded-[2px] bg-[var(--background)]/90 border border-[var(--border)] text-[var(--foreground)]">
                  {modalPhotoIdx + 1} / {modalProject.photos.length}
                </span>
              </div>

              {/* Modal Thumbnails */}
              {modalProject.photos.length > 1 && (
                <div className="px-5 py-3 bg-[var(--background)]/60 border-b border-[var(--border)] flex items-center gap-2 overflow-x-auto">
                  {modalProject.photos.map((photo, idx) => (
                    <button
                      key={photo}
                      type="button"
                      onClick={() => setModalPhotoIdx(idx)}
                      aria-label={`Select photo ${idx + 1}`}
                      className={`relative w-16 h-11 shrink-0 rounded-[2px] overflow-hidden border transition-all cursor-pointer ${
                        idx === modalPhotoIdx
                          ? "border-[var(--gold)] ring-1 ring-[var(--gold)]"
                          : "border-[var(--border)] opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={photo}
                        alt={`${modalProject.title} thumbnail ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Full Report Content */}
              <div className="p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap gap-4 text-xs font-mono text-[var(--muted-foreground)] pb-4 border-b border-[var(--border)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--foreground)]">
                    <MapPin size={14} className="text-[var(--gold)]" />
                    {modalProject.location}
                  </span>
                  {modalProject.date && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={14} className="text-[var(--gold)]" />
                      {modalProject.date}
                    </span>
                  )}
                  {modalProject.partners && (
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={14} className="text-[var(--gold)]" />
                      {modalProject.partners}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--gold)] font-bold mb-2">
                      About This Event
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--foreground)]/90 leading-relaxed">
                      {modalProject.summary}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--gold)] font-bold mb-2">
                      Execution &amp; Highlights
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                      {modalProject.description}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--gold)] font-bold mb-2">
                      Impact of Event
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                      {modalProject.impact}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
