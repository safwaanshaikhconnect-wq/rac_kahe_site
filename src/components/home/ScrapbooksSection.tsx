import { FileDown, ExternalLink, BookOpen } from "lucide-react";
import { SCRAPBOOKS } from "@/lib/data";

export function ScrapbooksSection() {
  return (
    <section
      id="scrapbooks"
      className="relative w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-[var(--background)] border-t border-[var(--border)]"
      aria-label="Annual Club Scrapbooks"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-2 h-2 rounded-full bg-[var(--cranberry)]" />
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-[var(--gold)] font-bold">
                Club Archives
              </span>
              <span className="w-8 h-px bg-[var(--border-gold)]" />
              <span className="text-xs uppercase tracking-widest text-[var(--muted-foreground)] font-medium">
                PDF Editions
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-[var(--foreground)] leading-[1.05]">
              Annual Scrapbooks.
              <br />
              <span className="text-[var(--muted-foreground)]">
                Every year documented.
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[var(--muted-foreground)] max-w-md leading-relaxed">
            Download official Rotary Year scrapbooks archiving club installations,
            community initiatives, district recognitions, and member milestones.
          </p>
        </div>

        {/* Scrapbook Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SCRAPBOOKS.map((item) => (
            <article
              key={item.id}
              className="group rounded-[4px] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-gold)] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-[2px] bg-[var(--surface-2)] text-[var(--gold)] font-bold">
                    {item.year}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--muted-foreground)]">
                    PDF &middot; {item.fileSize}
                  </span>
                </div>

                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-[3px] bg-[var(--surface-2)] text-[var(--gold)] shrink-0 mt-0.5">
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--foreground)] tracking-tight leading-snug group-hover:text-[var(--gold-light)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[var(--muted-foreground)] mt-1">
                      {item.president}
                    </p>
                  </div>
                </div>

                {item.theme && (
                  <p className="text-xs font-mono text-[var(--gold)]/90 tracking-wide mt-4 pt-3 border-t border-[var(--border)]">
                    Theme: &ldquo;{item.theme}&rdquo;
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center gap-3">
                <a
                  href={item.file}
                  download={item.downloadName}
                  className="flex-1 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-[3px] bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--background)] transition-colors duration-200"
                >
                  <FileDown size={14} />
                  <span>Download PDF</span>
                </a>
                <a
                  href={item.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${item.title} in browser`}
                  className="inline-flex items-center justify-center p-2.5 rounded-[3px] border border-[var(--border)] hover:border-[var(--gold)] text-[var(--muted-foreground)] hover:text-[var(--gold)] transition-colors duration-200"
                >
                  <ExternalLink size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
