import type { CSSProperties, ReactNode } from "react";
import { clsx } from "clsx";
import type { LandingCopy } from "@/content/copy";
import { Seen } from "@/components/seen";

const delay = (i: number) => ({ "--d": `${200 + i * 130}ms` }) as CSSProperties;
const panel = "rounded-[22px] bg-white text-ink shadow-[0_18px_40px_rgba(30,15,80,0.12)]";

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0 rounded-full bg-violet">
      <path d="M7 12.5l3.4 3.4L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Real interface pieces instead of symbols, one per building block. */
function pictures(ui: LandingCopy["engine"]["ui"]): ReactNode[] {
  return [
    <div key="in" className="grid gap-3">
      {ui.inbox.map((n, i) => (
        <div key={n.from} className={clsx(panel, "rise px-5 py-3.5")} style={delay(i)}>
          <p className="text-[0.9375rem] font-semibold">{n.from}</p>
          <p className="truncate text-[1.0625rem] text-body">{n.text}</p>
        </div>
      ))}
    </div>,
    <div key="read" className={clsx(panel, "rise p-6")} style={delay(0)}>
      <dl className="grid gap-4">
        {ui.facts.map((f, i) => (
          <div key={f.label} className="rise" style={delay(i + 1)}>
            <dt className="text-[0.9375rem] text-body">{f.label}</dt>
            <dd className="text-[1.1875rem] font-semibold tracking-[-0.015em]">{f.value}</dd>
          </div>
        ))}
      </dl>
      <p className="rise mt-5 rounded-[14px] bg-[#fff1cc] px-4 py-3 text-[1.0625rem] font-medium" style={delay(4)}>
        {ui.missing}
      </p>
    </div>,
    <ol key="flow" className={clsx(panel, "rise grid gap-1 p-3")} style={delay(0)}>
      {ui.steps.map((s, i) => (
        <li key={s} className={clsx("flex items-center gap-4 rounded-[14px] px-4 py-3.5 text-[1.125rem] font-medium", i === 2 && "bg-lilac")}>
          {i < 2 ? (
            <Check />
          ) : (
            <span aria-hidden="true" className={clsx("h-6 w-6 shrink-0 rounded-full border-2", i === 2 ? "border-violet" : "border-[#c7c7cc]")} />
          )}
          {s}
        </li>
      ))}
    </ol>,
    <div key="run" className={clsx(panel, "rise p-5")} style={delay(0)}>
      <ul className="grid grid-cols-3 rounded-[14px] bg-fog p-1 text-center text-[0.9375rem] font-medium sm:text-[1rem]">
        {ui.paths.map((p, i) => (
          <li key={p} className={clsx("rounded-[11px] px-1 py-2.5", i === 2 && "bg-white shadow-[0_2px_8px_rgba(0,0,0,0.14)]")}>
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-4 border border-[#8b8b8b] bg-[#d6d3ce] font-[Tahoma,Verdana,sans-serif] text-[13px] tracking-normal text-black">
        <div className="h-6 bg-[#33527f]" />
        <div className="grid gap-2 p-4">
          {ui.facts.slice(0, 2).map((f, i) => (
            <div key={f.label} className="grid grid-cols-[74px_minmax(0,1fr)] items-center">
              <span>{f.label}</span>
              <span className={clsx("truncate bg-white px-2 py-1 outline-2", i === 1 ? "outline-violet" : "outline-transparent")}>{f.value}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-4 text-center text-[1rem] text-body">{ui.pathNote}</p>
    </div>,
    <div key="ok" className={clsx(panel, "rise mx-auto max-w-[340px] overflow-hidden rounded-[26px] text-center")} style={delay(0)}>
      <p className="px-6 pt-7 text-[1.25rem] font-semibold tracking-[-0.02em]">{ui.confirmTitle}</p>
      <p className="px-6 pt-2 pb-6 text-[1.0625rem] leading-[1.4] text-body">{ui.confirmText}</p>
      <div aria-hidden="true" className="flex gap-2 p-3 pt-0 text-[1.0625rem] font-medium">
        <span className="flex-1 rounded-[15px] bg-[#e3e3e8] py-3">{ui.confirmNo}</span>
        <span className="flex-1 rounded-[15px] bg-violet py-3 text-white">{ui.confirmYes}</span>
      </div>
    </div>,
  ];
}

const TONES = ["bg-fog text-ink", "bg-lilac text-ink", "bg-mid text-ink", "bg-violet text-white", "bg-ink text-white"];

export function EngineSection({ copy }: { copy: LandingCopy["engine"] }) {
  const ui = pictures(copy.ui);
  return (
    <section id="engine" aria-labelledby="engine-heading" className="section-anchor px-5 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-[1160px]">
        <h2 id="engine-heading" className="display mx-auto max-w-[17ch] text-center">
          {copy.h2}
        </h2>
        <p className="mx-auto mt-5 max-w-[34em] text-center text-[1.25rem] text-balance">{copy.text}</p>

        <div className="mt-14 sm:mt-20">
          {copy.blocks.map((block, i) => (
            <div key={block.name} className="stack-card mb-6 last:mb-0" style={{ "--k": i } as CSSProperties}>
              <Seen
                className={clsx(
                  "grid min-h-[min(66svh,540px)] grid-cols-1 items-center gap-8 overflow-clip rounded-[32px] p-6 sm:p-12 md:grid-cols-2 md:gap-14",
                  TONES[i],
                )}
              >
                <div>
                  <h3 className="text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em]">
                    {block.name}
                  </h3>
                  {block.subtitle ? <p className="mt-2 text-[1.0625rem] font-medium opacity-80">{block.subtitle}</p> : null}
                  <p className="mt-6 max-w-[24em] text-[1.25rem] leading-[1.42] md:mt-8 md:text-[1.375rem]">{block.job}</p>
                </div>
                <div className="mx-auto w-full max-w-[440px] min-w-0 [&_*]:min-w-0">{ui[i]}</div>
              </Seen>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-14 max-w-[34em] text-center text-[1.125rem] text-balance">{copy.note}</p>
      </div>
    </section>
  );
}
