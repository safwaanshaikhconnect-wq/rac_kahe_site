import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { CLUB, TEAM, type TeamMember } from "@/lib/data";

export const metadata: Metadata = {
  title: "Board of Directors",
  description: `Meet the 26 board members, advisors, and directors of ${CLUB.name} for Rotary Year 2026–27.`,
};

function groupByDepartment(
  members: TeamMember[]
): Record<string, TeamMember[]> {
  return members.reduce<Record<string, TeamMember[]>>((acc, m) => {
    if (!acc[m.department]) acc[m.department] = [];
    acc[m.department].push(m);
    return acc;
  }, {});
}

const DEPT_ORDER = [
  "Institutional & Advisory",
  "Secretariat & Executive",
  "Special Portfolios",
  "District Priority Projects",
  "Avenues of Service",
  "Media & PR",
  "Campus Outreach",
];

export default function TeamPage() {
  const grouped = groupByDepartment(TEAM);
  const orderedDepts = [
    ...DEPT_ORDER.filter((d) => grouped[d]),
    ...Object.keys(grouped).filter((d) => !DEPT_ORDER.includes(d)),
  ];

  return (
    <div className="pt-28 pb-24 px-4 sm:px-8 lg:px-12 bg-[var(--background)] min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Back Link */}
        <Link
          href="/#team"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--muted-foreground)] hover:text-[var(--gold)] mb-8 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>

        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[var(--gold)] font-bold">
              Leadership
            </span>
            <span className="w-8 h-px bg-[var(--border-gold)]" />
            <span className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
              Rotary Year {CLUB.rotaryYear}
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[var(--foreground)] mb-6">
            The 2026–27 Board.
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
            The 26 rostered officers, advisors, and avenue directors executing {CLUB.name}&apos;s
            vision across Coimbatore and Rotary District 3206.
          </p>
        </div>

        {/* Departments */}
        <div className="flex flex-col gap-16">
          {orderedDepts.map((dept) => (
            <div key={dept}>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 mb-6">
                <h2 className="text-xs font-mono uppercase tracking-widest text-[var(--gold)] font-bold">
                  {dept}
                </h2>
                <span className="text-[11px] font-mono text-[var(--muted-foreground)]">
                  {grouped[dept].length} Officers
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {grouped[dept].map((member) => (
                  <div
                    key={`${member.name}-${member.role}`}
                    className="group rounded-[4px] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-gold)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
                  >
                    {/* Member Poster / Photo */}
                    {member.image && (
                      <div className="relative w-full aspect-[4/5] bg-[var(--surface-2)] overflow-hidden">
                        <Image
                          src={member.image}
                          alt={`${member.name} - ${member.role}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-transparent to-transparent opacity-40 pointer-events-none" />
                      </div>
                    )}

                    {/* Member Details */}
                    <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[var(--gold)] mb-1.5 font-medium">
                          {member.role}
                        </p>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--foreground)] tracking-tight group-hover:text-[var(--gold-light)] transition-colors">
                          {member.name}
                        </h3>

                        {(member.phone || member.email) && (
                          <div className="mt-4 space-y-2">
                            {member.phone && (
                              <a
                                href={`tel:${member.phone.replace(/\s+/g, "")}`}
                                className="flex items-center gap-2 text-xs font-mono text-[var(--muted-foreground)] hover:text-[var(--gold)] transition-colors"
                              >
                                <Phone
                                  size={13}
                                  className="text-[var(--gold)] shrink-0"
                                />
                                <span>{member.phone}</span>
                              </a>
                            )}
                            {member.email && (
                              <a
                                href={`mailto:${member.email}`}
                                title={member.email}
                                className="flex items-center gap-2 text-xs text-[var(--muted-foreground)] hover:text-[var(--gold)] transition-colors min-w-0"
                              >
                                <Mail
                                  size={13}
                                  className="text-[var(--gold)] shrink-0"
                                />
                                <span className="truncate">{member.email}</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="mt-5 pt-3 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono text-[var(--muted-foreground)]">
                        <span>{member.tenure}</span>
                        <span className="text-[var(--gold)]/80">District 3206</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
