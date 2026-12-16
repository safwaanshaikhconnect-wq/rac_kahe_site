import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CLUB } from "@/lib/data";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";

export const metadata: Metadata = {
  title: "Projects & Initiatives",
  description: `Explore 65+ completed projects and flagship initiatives including Project FlowControl by ${CLUB.name}.`,
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-24 px-4 sm:px-8 lg:px-12 bg-[var(--background)] min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--muted-foreground)] hover:text-[var(--gold)] mb-8 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>

        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[var(--gold)] font-bold">
              Initiatives
            </span>
            <span className="w-8 h-px bg-[var(--border-gold)]" />
            <span className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
              Rotary Year {CLUB.rotaryYear}
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[var(--foreground)] mb-6">
            65+ Projects.
            <br />
            <span className="text-[var(--gold)]">Action Driven by Purpose.</span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
            With over 65+ projects finished across community service, youth
            leadership, and district priority campaigns, here are our flagship
            highlights embodying the Rotary ideal of &ldquo;{CLUB.motto}&rdquo;.
          </p>
        </div>

        <ProjectsShowcase />
      </div>
    </div>
  );
}
