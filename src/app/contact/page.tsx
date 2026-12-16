import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Award, Mail, MapPin } from "lucide-react";
import { CLUB } from "@/lib/data";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${CLUB.name} — email us directly to join, collaborate, or connect.`,
};

export default function ContactPage() {
  return (
    <div className="pt-28 pb-24 px-4 sm:px-8 lg:px-12 bg-[var(--background)] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--muted-foreground)] hover:text-[var(--gold)] mb-8 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>

        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[var(--gold)] font-bold">
              Contact
            </span>
            <span className="w-8 h-px bg-[var(--border-gold)]" />
            <span className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
              Club ID {CLUB.clubId}
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[var(--foreground)] mb-6 leading-[1.05]">
            Get in Touch
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
            Want to collaborate, join {CLUB.shortName}, or reach our board?
            Write directly to{" "}
            <a
              href={`mailto:${CLUB.socials.email}`}
              className="text-[var(--gold)] hover:text-[var(--gold-light)] underline underline-offset-4"
            >
              {CLUB.socials.email}
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Email Composer */}
          <div className="lg:col-span-7 rounded-[4px] bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-[var(--foreground)] mb-2">
              Write an Email to Us
            </h2>
            <p className="text-xs text-[var(--muted-foreground)] mb-6">
              Draft your inquiry below and click submit to open a pre-filled email straight to{" "}
              <span className="text-[var(--gold)]">{CLUB.socials.email}</span>.
            </p>
            <ContactForm />
          </div>

          {/* Club Touchpoints */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Email */}
            <div className="rounded-[4px] bg-[var(--surface)] border border-[var(--border)] p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-[3px] bg-[var(--surface-2)] border border-[var(--border)] flex items-center justify-center shrink-0 mt-0.5">
                <Mail size={18} className="text-[var(--gold)]" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--gold)] mb-1">
                  Official Email
                </p>
                <a
                  href={`mailto:${CLUB.socials.email}`}
                  className="text-sm sm:text-base font-semibold text-[var(--foreground)] hover:text-[var(--gold)] transition-colors"
                >
                  {CLUB.socials.email}
                </a>
              </div>
            </div>

            {/* Affiliation */}
            <div className="rounded-[4px] bg-[var(--surface)] border border-[var(--border)] p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-[3px] bg-[var(--surface-2)] border border-[var(--border)] flex items-center justify-center shrink-0 mt-0.5">
                <Award size={18} className="text-[var(--gold)]" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--gold)] mb-1">
                  Club Charter Details
                </p>
                <p className="text-sm text-[var(--foreground)] font-medium">
                  Club ID: {CLUB.clubId}
                </p>
                <p className="text-xs text-[var(--muted-foreground)] mt-1">
                  {CLUB.district} &middot; Sponsored by {CLUB.sponsorClub}
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="rounded-[4px] bg-[var(--surface)] border border-[var(--border)] p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-[3px] bg-[var(--surface-2)] border border-[var(--border)] flex items-center justify-center shrink-0 mt-0.5">
                <MapPin size={18} className="text-[var(--gold)]" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--gold)] mb-1">
                  Campus Base
                </p>
                <p className="text-sm text-[var(--foreground)] font-medium">
                  {CLUB.institution}
                </p>
                <p className="text-xs text-[var(--muted-foreground)] mt-1">
                  Pollachi Main Road, Eachanari, {CLUB.location}
                </p>
              </div>
            </div>

            {/* Social */}
            <div className="rounded-[4px] bg-[var(--surface)] border border-[var(--border)] p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--gold)] mb-3">
                Official Social
              </p>
              <a
                href={CLUB.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm text-[var(--foreground)] hover:text-[var(--gold)] transition-colors p-3 rounded-[3px] border border-[var(--border)] bg-[var(--background)] hover:border-[var(--border-gold)]"
              >
                <span>Instagram ({CLUB.socials.instagramHandle})</span>
                <ArrowUpRight size={16} className="text-[var(--gold)]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
