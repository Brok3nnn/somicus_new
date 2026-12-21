"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import type { Locale, SiteCopy } from "@/content/copy";

export function PilotForm({
  locale,
  copy,
}: {
  locale: Locale;
  copy: SiteCopy["pilot"]["form"];
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [software, setSoftware] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim() || !company.trim() || !email.trim() || message.trim().length < 5) {
      setStatus("error");
      setErrorMessage(copy.errorValidation);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          software,
          email,
          message,
          locale,
          website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        if (res.status === 429 || data.error === "rate_limited") {
          setErrorMessage(copy.errorRateLimit);
        } else if (res.status === 400) {
          setErrorMessage(copy.errorValidation);
        } else {
          setErrorMessage(copy.errorGeneric);
        }
        return;
      }

      setStatus("success");
      setName("");
      setCompany("");
      setSoftware("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage(copy.errorGeneric);
    }
  }

  if (status === "success") {
    return (
      <div className="flex h-full flex-col items-start justify-center border border-white/14 bg-[#0f0f0f]/85 p-6 backdrop-blur-md">
        <div className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white">
          <Check className="size-5" aria-hidden="true" />
        </div>
        <h3 className="font-display mt-4 text-[1.25rem] font-normal tracking-[-0.02em] text-white">
          {copy.successTitle}
        </h3>
        <p className="mt-1.5 text-[0.875rem] leading-[1.5] text-[#9a9a9a]">
          {copy.successBody}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 rounded-full border border-white/16 bg-white/[0.04] px-4 py-2 text-[0.8125rem] font-medium text-white transition hover:border-white/30 hover:bg-white/10"
        >
          {copy.resetButton}
        </button>
      </div>
    );
  }

  const fieldClasses =
    "w-full rounded-lg border border-white/14 bg-[#121212]/90 px-3 py-2 text-[0.875rem] text-white placeholder:text-[#666666] transition focus:border-white/40 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex h-full flex-col justify-between gap-3 border border-white/[0.12] bg-[#0f0f0f]/82 p-5 backdrop-blur-md"
    >
      {/* Hidden honeypot field */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] size-px opacity-0"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-[0.75rem] font-medium text-[#b5b5b5]">{copy.nameLabel}</span>
          <input
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            className={fieldClasses}
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[0.75rem] font-medium text-[#b5b5b5]">{copy.companyLabel}</span>
          <input
            type="text"
            required
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={copy.companyPlaceholder}
            className={fieldClasses}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-[0.75rem] font-medium text-[#b5b5b5]">{copy.emailLabel}</span>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.emailPlaceholder}
            className={fieldClasses}
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[0.75rem] font-medium text-[#b5b5b5]">{copy.softwareLabel}</span>
          <input
            type="text"
            value={software}
            onChange={(e) => setSoftware(e.target.value)}
            placeholder={copy.softwarePlaceholder}
            className={fieldClasses}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1">
        <span className="text-[0.75rem] font-medium text-[#b5b5b5]">{copy.messageLabel}</span>
        <textarea
          required
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={copy.messagePlaceholder}
          className={`${fieldClasses} resize-none`}
        />
      </label>

      {status === "error" && errorMessage ? (
        <p role="alert" className="text-[0.8125rem] text-rose-300">
          {errorMessage}
        </p>
      ) : null}

      <div className="mt-1 flex items-center justify-end">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-full bg-[#ededed] px-5 py-2 text-[0.875rem] font-medium text-[#0a0a0a] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
              {copy.submitting}
            </>
          ) : (
            copy.submit
          )}
        </button>
      </div>
    </form>
  );
}
