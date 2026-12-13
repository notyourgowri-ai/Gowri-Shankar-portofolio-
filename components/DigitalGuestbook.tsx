"use client";

import React, { useState } from "react";
import { CheckCircle2, Lock, MessageSquarePlus, ShieldCheck } from "lucide-react";
import { guestbookConfig } from "@/data/upgradeCommunity";
import { IS_STATIC_EXPORT } from "@/lib/basePath";
import { SectionHeader } from "./MotionPrimitives";

interface PendingPreviewEntry {
  entryId: string;
  displayName: string;
  message: string;
  link: string | null;
  submittedAt: string;
}

export function DigitalGuestbook() {
  const [displayName, setDisplayName] = useState("");
  const [message, setMessage] = useState("");
  const [link, setLink] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [localPending, setLocalPending] = useState<PendingPreviewEntry[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setErrorBanner(null);
    setStatusBanner(null);

    const trimmedName = displayName.trim();
    const trimmedMessage = message.trim();
    const trimmedLink = link.trim();
    const localErrors: Record<string, string> = {};

    if (trimmedName.length < 2) {
      localErrors.displayName = "Display name must be at least 2 characters.";
    }
    if (trimmedMessage.length < 10 || /(.)\1{9,}/.test(trimmedMessage)) {
      localErrors.message =
        "Please enter a genuine message between 10 and 400 characters.";
    }
    if (trimmedLink.length > 0) {
      try {
        const parsed = new URL(trimmedLink);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          localErrors.link = "Optional URL must begin with https:// or http://.";
        }
      } catch {
        localErrors.link = "Optional URL must begin with https:// or http://.";
      }
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setErrorBanner("Please resolve the highlighted guestbook fields.");
      return;
    }

    if (IS_STATIC_EXPORT) {
      if (honeypot.trim().length > 0) {
        setStatusBanner("Submission received for moderation review.");
        return;
      }
      const entryId = `GB-STATIC-${Date.now().toString(36).toUpperCase()}`;
      setStatusBanner(
        "Validated in static GitHub Pages preview mode and held locally pending moderation."
      );
      setLocalPending((prev) => [
        {
          entryId,
          displayName: trimmedName,
          message: trimmedMessage,
          link: trimmedLink || null,
          submittedAt: new Date().toISOString(),
        },
        ...prev,
      ]);
      setDisplayName("");
      setMessage("");
      setLink("");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: trimmedName,
          message: trimmedMessage,
          link: trimmedLink,
          website: honeypot,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setErrorBanner(data.error || "Unable to validate your submission.");
      } else {
        setStatusBanner(
          data.message || "Submitted for owner moderation."
        );
        if (data.sanitizedPreview) {
          setLocalPending((prev) => [data.sanitizedPreview, ...prev]);
        }
        setDisplayName("");
        setMessage("");
        setLink("");
      }
    } catch {
      setErrorBanner("Network error submitting guestbook entry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="guestbook"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#F3EDFF] text-[#32145F]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <SectionHeader
          tone="light"
          kicker="Moderation-First Note Wall"
          title="DIGITAL GUESTBOOK"
          subtitle="Leave feedback or connect professionally. Entries are server-validated, sanitized, rate-limited, and held pending moderation before public listing."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Guestbook Submission Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-6 rounded-3xl bg-[#FFFFFF] border border-[#8055D9]/25 p-6 sm:p-9 shadow-[0_22px_60px_rgba(50,20,95,0.08)] space-y-5"
          >
            <div className="flex items-center justify-between border-b border-[#8055D9]/15 pb-4">
              <span className="inline-flex items-center gap-2 type-micro text-[#8055D9]">
                <MessageSquarePlus className="h-3.5 w-3.5" />
                Submit Moderated Entry
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#32145F]/70">
                <ShieldCheck className="h-3.5 w-3.5 text-[#8055D9]" />
                No Private Info Exposed
              </span>
            </div>

            {/* Hidden Anti-Spam Honeypot */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="guestbook-website">Website Honeypot</label>
              <input
                id="guestbook-website"
                type="text"
                tabIndex={-1}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label
                  htmlFor="gb-display-name"
                  className="type-micro text-[#8055D9]"
                >
                  Display Name *
                </label>
                <span className="font-mono text-[11px] text-[#32145F]/60">
                  {displayName.length}/{guestbookConfig.maxNameLength}
                </span>
              </div>
              <input
                id="gb-display-name"
                type="text"
                maxLength={guestbookConfig.maxNameLength}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name or handle"
                className="w-full rounded-2xl border border-[#8055D9]/30 bg-[#F3EDFF]/55 px-4 py-3 text-sm text-[#32145F] placeholder:text-[#32145F]/45 focus:outline-none focus:border-[#8055D9]"
              />
              {fieldErrors.displayName && (
                <p className="mt-1.5 text-xs text-[#8055D9] font-medium">
                  {fieldErrors.displayName}
                </p>
              )}
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label htmlFor="gb-message" className="type-micro text-[#8055D9]">
                  Message *
                </label>
                <span className="font-mono text-[11px] text-[#32145F]/60">
                  {message.length}/{guestbookConfig.maxMessageLength}
                </span>
              </div>
              <textarea
                id="gb-message"
                rows={4}
                maxLength={guestbookConfig.maxMessageLength}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a note on the portfolio, security concepts, or hardware builds..."
                className="w-full rounded-2xl border border-[#8055D9]/30 bg-[#F3EDFF]/55 p-4 text-sm text-[#32145F] placeholder:text-[#32145F]/45 focus:outline-none focus:border-[#8055D9]"
              />
              {fieldErrors.message && (
                <p className="mt-1.5 text-xs text-[#8055D9] font-medium">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="gb-link" className="type-micro text-[#8055D9] block mb-1.5">
                Optional Website / Social Link (https://)
              </label>
              <input
                id="gb-link"
                type="url"
                maxLength={guestbookConfig.maxUrlLength}
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://github.com/your-handle"
                className="w-full rounded-2xl border border-[#8055D9]/30 bg-[#F3EDFF]/55 px-4 py-3 text-sm text-[#32145F] placeholder:text-[#32145F]/45 focus:outline-none focus:border-[#8055D9]"
              />
              {fieldErrors.link && (
                <p className="mt-1.5 text-xs text-[#8055D9] font-medium">
                  {fieldErrors.link}
                </p>
              )}
            </div>

            {statusBanner && (
              <div
                role="status"
                className="rounded-2xl border border-[#8055D9] bg-[#32145F] text-[#FFFFFF] p-4 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <CheckCircle2 className="h-4 w-4 text-[#D7C3FF] shrink-0 mt-0.5" />
                <span>{statusBanner}</span>
              </div>
            )}

            {errorBanner && (
              <div
                role="alert"
                className="rounded-2xl border border-[#8055D9] bg-[#F3EDFF] text-[#32145F] p-4 text-xs sm:text-sm"
              >
                {errorBanner}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#32145F] text-[#FFFFFF] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#8055D9] transition-colors cursor-pointer min-h-[48px] disabled:opacity-60"
            >
              {submitting ? "Validating Submission..." : "Submit for Moderation"}
            </button>
          </form>

          {/* Moderation Queue & Backend Architecture Explanation */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-[#32145F] text-[#FFFFFF] p-6 sm:p-8 shadow-[0_24px_65px_rgba(50,20,95,0.2)] space-y-4">
              <div className="flex items-center gap-2 text-[#D7C3FF] type-micro">
                <Lock className="h-3.5 w-3.5" />
                Moderation Queue Policy
              </div>
              <p className="text-sm text-[#F3EDFF]/90 leading-relaxed">
                {guestbookConfig.modeNotice}
              </p>

              <div className="border-t border-[#D7C3FF]/20 pt-4 space-y-2">
                <span className="type-micro text-[#D7C3FF] block">
                  Production Persistence Setup Requirements
                </span>
                <ul className="space-y-1.5 text-xs text-[#F3EDFF]/80">
                  {guestbookConfig.backendSetupSteps.map((step) => (
                    <li key={step}>• {step}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Approved Public Entries (Honest Empty State) + Visitor's Pending Session Previews */}
            <div className="rounded-3xl bg-[#FFFFFF] border border-[#8055D9]/25 p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between border-b border-[#8055D9]/15 pb-3">
                <h3 className="font-serif text-2xl text-[#32145F]">
                  Public Wall &amp; Session Preview
                </h3>
                <span className="font-mono text-xs text-[#8055D9]">
                  0 Auto-Published
                </span>
              </div>

              {localPending.length === 0 ? (
                <p className="text-sm text-[#32145F]/75 leading-relaxed py-2">
                  No owner-approved guestbook entries are displayed publicly yet in this local
                  preview. Submit a note on the left to inspect its sanitized moderation-queued
                  preview here.
                </p>
              ) : (
                <div className="space-y-3">
                  {localPending.map((item) => (
                    <div
                      key={item.entryId}
                      className="rounded-2xl border border-[#8055D9]/25 bg-[#F3EDFF] p-4 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-[#32145F]">
                          {item.displayName}
                        </span>
                        <span className="rounded-full bg-[#32145F] text-[#FFFFFF] px-2.5 py-0.5 type-micro">
                          Pending Moderation · {item.entryId}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#32145F]/85 leading-relaxed">
                        {item.message}
                      </p>
                      {item.link && (
                        <span className="block font-mono text-[11px] text-[#8055D9] truncate">
                          Link: {item.link}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
