"use client";

import { useRef, useState, type FormEvent } from "react";
import type { LandingCopy } from "@/content/copy";
import { PILOT_EMAILS } from "@/lib/site";

const field =
  "mt-1.5 block w-full rounded-[14px] border border-[#8e8e93] bg-white px-4 text-[1.0625rem] text-ink outline-offset-2 focus:outline-2 focus:outline-violet";

export function PilotContact({ copy }: { copy: LandingCopy["pilot"]["contact"] }) {
  const [mail, setMail] = useState<{ link: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // The details stay in the browser. The visitor sends them with their own email program.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    const text = [
      `${copy.name}: ${data.name.trim()}`,
      data.software.trim() ? `${copy.software} ${data.software.trim()}` : "",
      `${copy.task} ${data.task.trim()}`,
    ]
      .filter(Boolean)
      .join("\n\n");
    const link = `mailto:${PILOT_EMAILS.join(",")}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(text.replace(/\r?\n/g, "\r\n"))}`;
    setMail({ link, text });
    setCopied(false);
    window.location.href = link;
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const copyText = async () => {
    if (!mail) return;
    try {
      await navigator.clipboard.writeText(mail.text);
      setCopied(true);
    } catch {
      // The text is visible and can be selected by hand
    }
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
        {mail ? (
          <div ref={resultRef} tabIndex={-1} role="status" className="flex min-h-[300px] flex-col justify-center outline-none">
            <p className="text-[1.625rem] leading-[1.2] font-semibold tracking-[-0.025em] text-ink">{copy.mailTitle}</p>
            <p className="mt-3 text-[1.125rem]">{copy.mailText}</p>
            <p className="mt-5 max-h-[200px] overflow-auto rounded-[16px] bg-fog px-5 py-4 text-[1.0625rem] break-words whitespace-pre-wrap text-ink">{mail.text}</p>
            <div className="mt-5 flex flex-wrap gap-2.5 text-[1.0625rem] font-semibold">
              <a href={mail.link} className="inline-flex min-h-[52px] items-center rounded-full bg-violet px-7 text-white hover:bg-[#5c31bd]">
                {copy.mailButton}
              </a>
              <button type="button" onClick={copyText} className="min-h-[52px] rounded-full bg-lilac px-7 text-ink hover:bg-mid">
                {copied ? copy.copied : copy.copyButton}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-4 text-[1rem] font-medium text-ink ">
            <label>
              {copy.name}
              <input name="name" required autoComplete="name" maxLength={100} className={`${field} h-[50px]`} />
            </label>
            <label>
              {copy.software} <span className="font-normal text-body">({copy.optional})</span>
              <input name="software" maxLength={150} className={`${field} h-[50px]`} />
            </label>
            <label>
              {copy.task}
              <textarea name="task" required rows={3} maxLength={800} className={`${field} resize-y py-3 leading-[1.4]`} />
            </label>
            <p className="text-[0.9375rem] leading-[1.4] font-normal text-body">
              {copy.privacy}
            </p>
            <button
              type="submit"
              className="min-h-[54px] rounded-full bg-violet px-7 text-[1.0625rem] font-semibold text-white transition-colors duration-150 hover:bg-[#5c31bd] sm:justify-self-start"
            >
              {copy.button}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
