import type { CSSProperties } from "react";
import type { LandingCopy } from "@/content/copy";
import { Seen } from "@/components/seen";

const delay = (i: number) => ({ "--d": `${120 + i * 120}ms` }) as CSSProperties;

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0 rounded-full bg-violet">
      <path d="M7 12.5l3.4 3.4L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** What the simulation cannot show: how Somicus reaches the software, and whose rules apply. */
export function EngineSection({ copy }: { copy: LandingCopy["engine"] }) {
  return (
    <section id="engine" aria-labelledby="engine-heading" className="section-anchor px-5 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-[1160px]">
        <h2 id="engine-heading" className="display mx-auto max-w-[17ch] text-center">
          {copy.h2}
        </h2>
        <p className="mx-auto mt-5 max-w-[36em] text-center text-[1.25rem] text-balance">{copy.text}</p>

        <Seen className="mt-12 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[32px] bg-violet p-5 text-white sm:p-9">
            <h3 className="px-1 text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.03em]">{copy.pathsTitle}</h3>
            <ol className="mt-6 grid gap-2.5">
              {copy.paths.map((path, i) => (
                <li key={path.name} className="rise rounded-[20px] bg-white px-5 py-4 text-body" style={delay(i)}>
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <strong className="text-[1.3125rem] font-semibold tracking-[-0.02em] text-ink">{path.name}</strong>
                    <span className="text-[1rem] font-medium text-violet">{path.when}</span>
                  </span>
                  <span className="mt-1 block text-[1.0625rem] leading-[1.4]">{path.body}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col rounded-[32px] bg-lilac p-5 sm:p-9">
            <h3 className="px-1 text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.03em] text-ink">{copy.rulesTitle}</h3>
            <p className="mt-3 px-1 text-[1.125rem]">{copy.rulesText}</p>
            <ul className="mt-6 grid flex-1 content-end gap-2.5">
              {copy.rules.map((rule, i) => (
                <li key={rule} className="rise flex items-center gap-4 rounded-[20px] bg-white px-5 py-4 text-[1.125rem] leading-[1.3] font-medium text-ink" style={delay(i)}>
                  <Check />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </Seen>
      </div>
    </section>
  );
}
