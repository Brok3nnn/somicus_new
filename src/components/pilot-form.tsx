"use client";

import { useState, type FormEvent } from "react";
import type { LandingCopy } from "@/content/copy";
import type { Locale } from "@/lib/site";

export function PilotForm({
  locale,
  copy,
}: {
  locale: Locale;
  copy: LandingCopy["pilot"]["form"];
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [software, setSoftware] = useState("");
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
          setErrorMessage(copy.errorMessage);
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
      setErrorMessage(copy.errorMessage);
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="border border-[#223238] bg-[#10191c] p-6 sm:p-8"
      >
        <p className="text-[1.125rem] font-medium text-[#f1f5f6]">{copy.successMessage}</p>
      </div>
    );
  }

  const inputClass =
    "mt-2 w-full border border-[#354c54] bg-[#0a1012] px-3.5 py-2.5 text-[1.0625rem] text-[#f1f5f6] transition-colors duration-150 focus:border-[#9b72f6] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 border border-[#223238] bg-[#10191c] p-6 sm:p-8"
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

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="block text-[0.9375rem] font-medium text-[#c7d3d6]">
            {copy.nameLabel}
          </span>
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className="block text-[0.9375rem] font-medium text-[#c7d3d6]">
            {copy.companyLabel}
          </span>
          <input
            type="text"
            name="company"
            required
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="block text-[0.9375rem] font-medium text-[#c7d3d6]">
            {copy.emailLabel}
          </span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className="block text-[0.9375rem] font-medium text-[#c7d3d6]">
            {copy.softwareLabel}
          </span>
          <input
            type="text"
            name="software"
            value={software}
            onChange={(e) => setSoftware(e.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      <label className="block">
        <span className="block text-[0.9375rem] font-medium text-[#c7d3d6]">
          {copy.messageLabel}
        </span>
        <textarea
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} resize-y`}
        />
      </label>

      {status === "error" && errorMessage ? (
        <p role="alert" className="text-[0.9375rem] font-medium text-[#f2a6b3]">
          {errorMessage}
        </p>
      ) : null}

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[46px] items-center justify-center bg-[#f1f5f6] px-6 py-3 text-[1rem] font-medium text-[#0a1012] transition-colors duration-150 hover:bg-[#ffffff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? copy.submitting : copy.submit}
        </button>
      </div>
    </form>
  );
}
