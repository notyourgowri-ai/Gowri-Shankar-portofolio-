"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Phone, Send, AlertCircle } from "lucide-react";
import { profile } from "@/data/profile";
import { IS_STATIC_EXPORT } from "@/lib/basePath";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./BrandIcons";
import { Reveal, SectionHeader } from "./MotionPrimitives";
import { usePortfolioTheme } from "./ThemeProvider";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const { theme } = usePortfolioTheme();
  const isLight = theme === "light";
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverFeedback, setServerFeedback] = useState<string>("");
  const [submissionId, setSubmissionId] = useState<string>("");

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) errors.name = "Please enter your name.";
    if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "Please enter a valid email address.";
    if (form.subject.trim().length < 3) errors.subject = "Please enter a subject.";
    if (form.message.trim().length < 10) errors.message = "Message must be at least 10 characters.";
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerFeedback("");

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("error");
      setServerFeedback("Please correct the highlighted fields below.");
      return;
    }

    if (IS_STATIC_EXPORT) {
      if (form.website.trim().length > 0) {
        setStatus("success");
        setSubmissionId(`GS-STATIC-${Date.now().toString(36).toUpperCase()}`);
        setServerFeedback("Inquiry validated.");
        setForm(INITIAL_FORM);
        return;
      }
      setStatus("success");
      setSubmissionId(`GS-STATIC-${Date.now().toString(36).toUpperCase()}`);
      setServerFeedback(
        "Inquiry validated in static mode. Reach out directly at notyourgowri@gmail.com, mobile +91 8667098722, or WhatsApp +91 7708712030 for immediate follow-up."
      );
      setForm(INITIAL_FORM);
      setFieldErrors({});
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus("error");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerFeedback(data.error || "Unable to submit message at this time.");
        return;
      }

      setStatus("success");
      setSubmissionId(data.submissionId || "");
      setServerFeedback(data.message || "Your message has been validated and logged.");
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setStatus("error");
      setServerFeedback("Network issue while sending message. Please reach out directly via email, WhatsApp, GitHub, or LinkedIn.");
    }
  };

  return (
    <section
      id="contact"
      className={`relative scroll-mt-24 py-24 sm:py-32 transition-colors duration-500 ${
        isLight ? "bg-[#FFFFFF] text-[#32145F]" : "bg-[#32145F] text-[#FFFFFF]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT: Social Links & Email Placeholder */}
          <div className="lg:col-span-5">
            <SectionHeader
              as={headingLevel}
              tone={isLight ? "light" : "dark"}
              kicker="Connect & Collaborate"
              title="CONTACT"
              subtitle="Reach out directly via email, mobile, WhatsApp, LinkedIn, GitHub, or send an inquiry below."
            />

            <Reveal delay={0.12} className="mt-10 space-y-4">
              {/* Direct Email Card */}
              <a
                href={profile.contact.emailHref}
                className={`group flex items-center justify-between rounded-2xl border p-5 transition-colors ${
                  isLight
                    ? "bg-[#F3EDFF] border-[#8055D9]/25 hover:border-[#8055D9]"
                    : "bg-[#FFFFFF]/8 border-[#D7C3FF]/25 hover:border-[#FFFFFF]"
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                      isLight
                        ? "border-[#8055D9]/25 bg-[#FFFFFF] text-[#8055D9]"
                        : "border-[#D7C3FF]/35 bg-[#8055D9]/35 text-[#FFFFFF]"
                    }`}
                  >
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`type-micro block ${
                        isLight ? "text-[#8055D9]" : "text-[#D7C3FF]"
                      }`}
                    >
                      Direct Email
                    </span>
                    <span className="font-serif text-xl break-all">{profile.contact.email}</span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Mobile & WhatsApp Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={profile.contact.mobileHref}
                  className={`group flex items-center justify-between rounded-2xl border p-4 transition-colors ${
                    isLight
                      ? "bg-[#F3EDFF] border-[#8055D9]/25 hover:border-[#8055D9]"
                      : "bg-[#FFFFFF]/8 border-[#D7C3FF]/25 hover:border-[#FFFFFF]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isLight
                          ? "border-[#8055D9]/25 bg-[#FFFFFF] text-[#8055D9]"
                          : "border-[#D7C3FF]/35 bg-[#8055D9]/35 text-[#FFFFFF]"
                      }`}
                    >
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`type-micro block ${
                          isLight ? "text-[#8055D9]" : "text-[#D7C3FF]"
                        }`}
                      >
                        Mobile
                      </span>
                      <span className="font-serif text-lg block truncate">
                        {profile.contact.mobileDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={profile.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between rounded-2xl border p-4 transition-colors ${
                    isLight
                      ? "bg-[#F3EDFF] border-[#8055D9]/25 hover:border-[#8055D9]"
                      : "bg-[#FFFFFF]/8 border-[#D7C3FF]/25 hover:border-[#FFFFFF]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isLight
                          ? "border-[#8055D9]/25 bg-[#FFFFFF] text-[#8055D9]"
                          : "border-[#D7C3FF]/35 bg-[#8055D9]/35 text-[#FFFFFF]"
                      }`}
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`type-micro block ${
                          isLight ? "text-[#8055D9]" : "text-[#D7C3FF]"
                        }`}
                      >
                        WhatsApp
                      </span>
                      <span className="font-serif text-lg block truncate">
                        {profile.contact.whatsappDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
              <a
                href={profile.links.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between rounded-2xl border p-5 transition-colors ${
                  isLight
                    ? "bg-[#F3EDFF] border-[#8055D9]/25 hover:border-[#8055D9]"
                    : "bg-[#FFFFFF]/8 border-[#D7C3FF]/25 hover:border-[#FFFFFF]"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      isLight
                        ? "border-[#8055D9]/25 bg-[#FFFFFF] text-[#8055D9]"
                        : "border-[#D7C3FF]/35 bg-[#8055D9]/35 text-[#FFFFFF]"
                    }`}
                  >
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <span
                      className={`type-micro block ${
                        isLight ? "text-[#8055D9]" : "text-[#D7C3FF]"
                      }`}
                    >
                      LinkedIn
                    </span>
                    <span className="font-serif text-xl">S. Gowri Shankar</span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={profile.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between rounded-2xl border p-5 transition-colors ${
                  isLight
                    ? "bg-[#F3EDFF] border-[#8055D9]/25 hover:border-[#8055D9]"
                    : "bg-[#FFFFFF]/8 border-[#D7C3FF]/25 hover:border-[#FFFFFF]"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      isLight
                        ? "border-[#8055D9]/25 bg-[#FFFFFF] text-[#8055D9]"
                        : "border-[#D7C3FF]/35 bg-[#8055D9]/35 text-[#FFFFFF]"
                    }`}
                  >
                    <GitHubIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <span
                      className={`type-micro block ${
                        isLight ? "text-[#8055D9]" : "text-[#D7C3FF]"
                      }`}
                    >
                      GitHub
                    </span>
                    <span className="font-serif text-xl">{profile.links.github.handle}</span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

            </Reveal>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-[#8055D9]/25 bg-[#FFFFFF] text-[#32145F] p-7 sm:p-10 space-y-6 shadow-[0_28px_80px_rgba(18,5,45,0.32)]"
              >
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="type-kicker text-[#8055D9] block mb-2.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: "" });
                      }}
                      className="w-full rounded-2xl border border-[#8055D9]/25 bg-[#F3EDFF]/65 px-4 py-3.5 text-sm text-[#32145F] placeholder:text-[#32145F]/45 focus:border-[#8055D9] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs text-red-700">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="type-kicker text-[#8055D9] block mb-2.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@domain.com"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: "" });
                      }}
                      className="w-full rounded-2xl border border-[#8055D9]/25 bg-[#F3EDFF]/65 px-4 py-3.5 text-sm text-[#32145F] placeholder:text-[#32145F]/45 focus:border-[#8055D9] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-red-700">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="type-kicker text-[#8055D9] block mb-2.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Project discussion, collaboration, or inquiry"
                    value={form.subject}
                    onChange={(e) => {
                      setForm({ ...form, subject: e.target.value });
                      if (fieldErrors.subject) setFieldErrors({ ...fieldErrors, subject: "" });
                    }}
                    className="w-full rounded-2xl border border-[#8055D9]/25 bg-[#F3EDFF]/65 px-4 py-3.5 text-sm text-[#32145F] placeholder:text-[#32145F]/45 focus:border-[#8055D9] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1.5 text-xs text-red-700">{fieldErrors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="type-kicker text-[#8055D9] block mb-2.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (fieldErrors.message) setFieldErrors({ ...fieldErrors, message: "" });
                    }}
                    className="w-full rounded-2xl border border-[#8055D9]/25 bg-[#F3EDFF]/65 px-4 py-3.5 text-sm text-[#32145F] placeholder:text-[#32145F]/45 focus:border-[#8055D9] focus:bg-[#FFFFFF] focus:outline-none transition-colors resize-y"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs text-red-700">{fieldErrors.message}</p>
                  )}
                </div>

                {status === "success" && (
                  <div
                    role="status"
                    className="rounded-2xl border border-[#8055D9]/45 bg-[#F3EDFF] px-4 py-3.5 flex items-start gap-3 text-xs text-[#32145F]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#8055D9] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">
                        Inquiry Validated {submissionId ? `(${submissionId})` : ""}
                      </p>
                      <p className="mt-1 text-[#32145F]/80">{serverFeedback}</p>
                    </div>
                  </div>
                )}

                {status === "error" && serverFeedback && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-red-300 bg-red-50 px-4 py-3.5 flex items-start gap-3 text-xs text-red-900"
                  >
                    <AlertCircle className="h-4 w-4 text-red-700 shrink-0 mt-0.5" />
                    <span>{serverFeedback}</span>
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 rounded-full bg-[#32145F] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#8055D9] hover:scale-[1.03] active:scale-[0.97] disabled:opacity-60 transition-all cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{status === "submitting" ? "Validating..." : "Send Message"}</span>
                  </button>
                  <span className="type-micro text-[#8055D9] hidden sm:inline">
                    Validated Endpoint
                  </span>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
