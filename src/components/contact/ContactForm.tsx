"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { CLUB } from "@/lib/data";

export function ContactForm() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedSubject = subject.trim() || "Inquiry — Rotaract Club of KAHE";
    const bodyLines = [
      name.trim() ? `Name: ${name.trim()}` : null,
      "",
      message.trim(),
    ].filter((line): line is string => line !== null);

    const mailtoUrl = `mailto:${CLUB.socials.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.location.href = mailtoUrl;
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label
          className="text-xs font-mono uppercase tracking-wider text-[var(--muted-foreground)]"
          htmlFor="contact-name"
        >
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Rtr. Your Name"
          className="bg-[var(--background)] border border-[var(--border)] rounded-[3px] px-4 py-3 text-[var(--foreground)] placeholder-[var(--muted-foreground)]/40 text-sm focus:outline-none focus:border-[var(--gold)] transition-colors"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          className="text-xs font-mono uppercase tracking-wider text-[var(--muted-foreground)]"
          htmlFor="contact-subject"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Membership, Project Collaboration, or General Inquiry"
          className="bg-[var(--background)] border border-[var(--border)] rounded-[3px] px-4 py-3 text-[var(--foreground)] placeholder-[var(--muted-foreground)]/40 text-sm focus:outline-none focus:border-[var(--gold)] transition-colors"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          className="text-xs font-mono uppercase tracking-wider text-[var(--muted-foreground)]"
          htmlFor="contact-message"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here — submitting opens your email app directly to rackahe@gmail.com..."
          className="bg-[var(--background)] border border-[var(--border)] rounded-[3px] px-4 py-3 text-[var(--foreground)] placeholder-[var(--muted-foreground)]/40 text-sm focus:outline-none focus:border-[var(--gold)] transition-colors resize-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 rounded-[3px] bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--background)] transition-colors duration-200 cursor-pointer"
        >
          <Send size={15} />
          <span>Compose Email to Club</span>
        </button>

        <a
          href={`mailto:${CLUB.socials.email}`}
          className="inline-flex items-center justify-center gap-2 text-xs font-mono text-[var(--muted-foreground)] hover:text-[var(--gold)] transition-colors px-3 py-2"
        >
          <Mail size={14} />
          <span>{CLUB.socials.email}</span>
        </a>
      </div>
    </form>
  );
}
