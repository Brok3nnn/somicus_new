"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import type { LandingCopy } from "@/content/copy";
import { PILOT_LIMITS } from "@/lib/pilot-request";
import { legalPath, PILOT_EMAILS, type Locale } from "@/lib/site";

type State = "idle" | "sending" | "sent" | "mail";

const field =
  "mt-1.5 block w-full rounded-[14px] border border-[#8e8e93] bg-white px-4 text-[1.0625rem] text-ink outline-offset-2 focus:outline-2 focus:outline-violet";

export function PilotContact({ copy, locale }: { copy: LandingCopy["pilot"]["contact"]; locale: Locale }) {
  const [state, setState] = useState<State>("idle");
  const [mail, setMail] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  const show = (next: State) => {
    setState(next);
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === "sending") return;
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    setState("sending");
    try {
      const response = await fetch("/api/pilot", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const answer = response.ok ? ((await response.json()) as { ok?: boolean }) : null;
      if (answer?.ok) {
        show("sent");
        return;
      }
    } catch {
      // Handled below like every other failure
    }
    // Nobody has to type it again: the same details as a prepared email
    const text = `${copy.name}: ${data.name}\n${copy.email}: ${data.email}\n${copy.software}: ${data.software}\n\n${data.task}`;
    setMail(`mailto:${PILOT_EMAILS.join(",")}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(text)}`);
    show("mail");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
      <div>
        <h3 className="max-w-[16em] text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.025em] text-balance sm:text-[2.125rem]">{copy.hint}</h3>
        <p className="mt-6 text-[1.125rem]">{copy.direct}</p>
        <ul className="mt-1 text-[1.125rem] font-medium">
          {PILOT_EMAILS.map((email) => (
            <li key={email}>
              <a href={`mailto:${email}`} className="inline-block py-1.5 underline decoration-2 underline-offset-4 hover:text-mid focus-visible:outline-white">
                {email}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-[26px] bg-white p-5 text-body sm:p-8">
        {state === "sent" || state === "mail" ? (
          <div ref={resultRef} tabIndex={-1} role="status" className="flex min-h-[300px] flex-col justify-center outline-none">
            <p className="text-[1.625rem] leading-[1.2] font-semibold tracking-[-0.025em] text-ink">{state === "sent" ? copy.sentTitle : copy.mailTitle}</p>
            <p className="mt-3 text-[1.125rem]">{state === "sent" ? copy.sentText : copy.mailText}</p>
            {state === "mail" ? (
              <a href={mail} className="mt-6 inline-flex min-h-[52px] items-center self-start rounded-full bg-violet px-7 text-[1.0625rem] font-semibold text-white hover:bg-[#5c31bd]">
                {copy.mailButton}
              </a>
            ) : null}
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-4 text-[1rem] font-medium text-ink sm:grid-cols-2">
            <label>
              {copy.name}
              <input name="name" required autoComplete="name" maxLength={PILOT_LIMITS.name} className={`${field} h-[50px]`} />
            </label>
            <label>
              {copy.email}
              <input name="email" type="email" required autoComplete="email" maxLength={PILOT_LIMITS.email} className={`${field} h-[50px]`} />
            </label>
            <label className="sm:col-span-2">
              {copy.software} <span className="font-normal text-body">({copy.optional})</span>
              <input name="software" maxLength={PILOT_LIMITS.software} className={`${field} h-[50px]`} />
            </label>
            <label className="sm:col-span-2">
              {copy.task}
              <textarea name="task" required rows={3} maxLength={PILOT_LIMITS.task} className={`${field} resize-y py-3 leading-[1.4]`} />
            </label>
            {/* Trap for bots, invisible for everyone else */}
            <div aria-hidden="true" className="absolute left-[-9999px]">
              <input name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <p className="text-[0.9375rem] leading-[1.4] font-normal text-body sm:col-span-2">
              {copy.privacy}{" "}
              <Link href={legalPath(locale, "privacy")} className="text-violet underline underline-offset-2">
                {copy.privacyLink}
              </Link>
            </p>
            <button
              type="submit"
              aria-disabled={state === "sending"}
              className="min-h-[54px] rounded-full bg-violet px-7 text-[1.0625rem] font-semibold text-white transition-colors duration-150 hover:bg-[#5c31bd] sm:col-span-2 sm:justify-self-start"
            >
              {state === "sending" ? copy.sending : copy.button}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
