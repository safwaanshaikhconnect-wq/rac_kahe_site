"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ArchivePhoto {
  id: number;
  src: string;
  alt: string;
}

const INITIAL_ORDER = [7, 2, 11, 4, 9, 1, 6, 10, 3, 8, 5];

const BASE_ARCHIVE_PHOTOS: ArchivePhoto[] = INITIAL_ORDER.map((num) => ({
  id: num,
  src: `/assets/group-photos/${num}.webp`,
  alt: "Rotaract Club of KAHE group photograph",
}));

function shufflePhotos(items: ArchivePhoto[]): ArchivePhoto[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function PhotoMarquee() {
  const [photos, setPhotos] = useState<ArchivePhoto[]>(BASE_ARCHIVE_PHOTOS);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    setPhotos(shufflePhotos(BASE_ARCHIVE_PHOTOS));
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx, photos.length]);

  const marqueeItems = [...photos, ...photos];

  return (
    <section
      id="moments"
      className="relative py-20 sm:py-24 border-t border-[var(--border)] overflow-hidden bg-[var(--background)]"
      aria-label="Halcyon Archives — Club Group Photographs"
    >
      {/* Minimal Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 mb-10 sm:mb-12">
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-block w-2 h-2 rounded-full bg-[var(--cranberry)]" />
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--gold)] font-medium">
            // LIFE AT ROTARACT KAHE
          </p>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[var(--foreground)] tracking-tight uppercase">
          HALCYON ARCHIVES.
        </h2>
      </div>

      {/* Marquee Viewport with Edge Fade Masks */}
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[var(--background)] via-[var(--background)]/80 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[var(--background)] via-[var(--background)]/80 to-transparent z-10" />

        <div className="marquee-track py-2">
          {marqueeItems.map((photo, index) => {
            const actualIndex = index % photos.length;
            return (
              <button
                key={`${photo.id}-${index}`}
                type="button"
                onClick={() => setLightboxIdx(actualIndex)}
                aria-label={`View group photograph ${actualIndex + 1} of ${photos.length}`}
                className="w-[320px] sm:w-[400px] md:w-[460px] aspect-[16/10] shrink-0 mx-3 group relative rounded-[4px] overflow-hidden border border-[var(--border)] hover:border-[var(--border-gold)] bg-[var(--surface)] transition-all duration-300 cursor-pointer block"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 320px, (max-width: 768px) 400px, 460px"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle Bottom Hint */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 mt-6 flex items-center justify-between text-xs text-[var(--muted-foreground)]">
        <span className="hidden sm:inline">
          Rotary International District 3206 &bull; Karpagam Academy of Higher Education
        </span>
        <span className="text-[11px] text-[var(--muted-foreground)]/70">
          Hover to pause &middot; Click any photo to expand
        </span>
      </div>

      {/* Minimal Text-Free Photo Lightbox */}
      {lightboxIdx !== null && photos[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Group photograph viewer"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close photograph viewer"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-2.5 rounded-[3px] bg-[var(--surface)]/90 border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx(
                    (prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + photos.length) % photos.length
                  );
                }}
                aria-label="Previous photograph"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-[3px] bg-[var(--surface)]/90 border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors cursor-pointer"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((prev) =>
                    prev === null ? 0 : (prev + 1) % photos.length
                  );
                }}
                aria-label="Next photograph"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-[3px] bg-[var(--surface)]/90 border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors cursor-pointer"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <div
            className="relative w-full max-w-5xl h-[75vh] sm:h-[82vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[lightboxIdx].src}
              alt={photos[lightboxIdx].alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </section>
  );
}
