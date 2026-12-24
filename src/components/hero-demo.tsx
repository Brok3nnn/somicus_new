"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { clsx } from "clsx";
import type { DemoCopy } from "@/content/demo";
import { clamp, useScrollFrame } from "@/lib/use-scroll-frame";

type Decision = "open" | "approved" | "discarded";

/** Beats per scene and their length in ms: inbox, read, match, enter, approve. */
const BEATS = [5, 5, 6, 9, 0];
const PACE = [620, 800, 850, 800, 0];
const HOLD = 1300;
const ENTER = 3;
const REVIEW = 4;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Window in macOS style for everything that belongs to mail and Somicus. */
function MacWindow({ title, show, className, children }: { title: string; show: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      aria-hidden={!show}
      className={clsx(
        "absolute overflow-hidden rounded-[18px] bg-white shadow-[0_24px_60px_rgba(35,15,90,0.28)] transition-[opacity,transform,visibility] duration-500",
        show ? "visible opacity-100" : "invisible translate-y-6 scale-[0.96] opacity-0",
        className,
      )}
    >
      <p className="bg-fog px-5 py-2.5 text-center text-[0.9375rem] font-semibold text-ink">{title}</p>
      {children}
    </div>
  );
}

const inset = "border border-t-[#6f6f6f] border-r-white border-b-white border-l-[#6f6f6f] bg-white";

function OldButton({ children, target, pressed }: { children: ReactNode; target?: string; pressed?: boolean }) {
  return (
    <span
      data-target={target}
      className={clsx(
        "border px-3 py-0.5",
        pressed
          ? "border-t-[#6f6f6f] border-r-white border-b-white border-l-[#6f6f6f] bg-[#c4c0ba]"
          : "border-t-white border-r-[#6f6f6f] border-b-[#6f6f6f] border-l-white bg-[#d6d3ce]",
      )}
    >
      {children}
    </span>
  );
}

/** One incoming email, followed from the inbox to the approved order inside an old program. */
export function HeroDemo({ copy }: { copy: DemoCopy }) {
  // Starts at the finished state, so the page is complete without JS.
  const [trade, setTrade] = useState(0);
  const [scene, setScene] = useState(REVIEW);
  const [beat, setBeat] = useState(99);
  const [playing, setPlaying] = useState(false);
  const [decision, setDecision] = useState<Decision>("open");
  const [pointer, setPointer] = useState({ x: 0, y: 0, flip: false });
  const stageRef = useRef<HTMLDivElement>(null);
  const deskRef = useRef<HTMLDivElement>(null);

  /** A click before the automatic start wins over it. */
  const touchedRef = useRef(false);

  const example = copy.examples[trade] ?? copy.examples[0];
  const { legacy, mail } = example;
  const { review } = copy;

  const go = (next: number) => {
    touchedRef.current = true;
    setDecision("open");
    setScene(next);
    if (reduced()) {
      setBeat(99);
      return;
    }
    setBeat(0);
    setPlaying(true);
  };

  // Clock: next beat, then next scene. The last scene waits for the visitor.
  useEffect(() => {
    if (!playing || scene === REVIEW) return;
    const last = beat >= BEATS[scene];
    const id = window.setTimeout(
      () => {
        if (last) {
          setScene(scene + 1);
          setBeat(0);
        } else setBeat(beat + 1);
      },
      last ? HOLD : PACE[scene],
    );
    return () => window.clearTimeout(id);
  }, [playing, scene, beat]);

  // Play only while the simulation is on screen
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduced()) return;
    let started = false;
    let wait = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          setPlaying(false);
          return;
        }
        if (started) {
          setPlaying(true);
          return;
        }
        started = true;
        wait = window.setTimeout(() => {
          if (touchedRef.current) return;
          setScene(0);
          setBeat(0);
          setPlaying(true);
        }, 700);
      },
      { threshold: 0.15 },
    );
    observer.observe(stage);
    return () => {
      observer.disconnect();
      window.clearTimeout(wait);
    };
  }, []);

  useScrollFrame(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const top = stage.parentElement?.getBoundingClientRect().top ?? 0;
    stage.style.setProperty("--p", clamp(1 - top / (window.innerHeight * 0.7)).toFixed(3));
  });

  const entering = scene === ENTER;
  const dialogOpen = entering && beat >= 1 && beat < 9;
  /** Beats 2 to 6 fill the five fields. */
  const typing = beat - 2;
  const target = !entering ? null : beat < 2 ? "new" : beat < 7 ? `f${typing}` : "save";

  // Move the Somicus pointer to the control it uses next
  useIsoLayoutEffect(() => {
    const desk = deskRef.current;
    const el = target ? desk?.querySelector<HTMLElement>(`[data-target="${target}"]`) : null;
    if (!desk || !el) return;
    const d = desk.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const zoom = d.width / desk.offsetWidth || 1;
    setPointer({
      x: (r.left - d.left + Math.min(r.width * 0.55, 150)) / zoom,
      y: (r.top - d.top + r.height * 0.6) / zoom,
      flip: target === "save",
    });
  }, [target]);

  const saved = (entering && beat >= 9) || (scene === REVIEW && decision !== "discarded");

  return (
    <div className="mx-auto max-w-[1120px]">
      <div role="group" aria-labelledby="demo-pick" className="mb-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <p id="demo-pick" className="text-[1rem] font-medium text-ink">
          {copy.pick}
        </p>
        <div className="grid w-full grid-cols-2 gap-1.5 sm:flex sm:w-auto">
          {copy.examples.map((ex, i) => (
            <button
              key={ex.trade}
              type="button"
              aria-pressed={i === trade}
              onClick={() => {
                setTrade(i);
                go(0);
              }}
              className={clsx(
                "min-h-[44px] rounded-full px-4 text-[1rem] font-medium transition-colors duration-200",
                i === trade ? "bg-ink text-white" : "bg-fog text-ink hover:bg-lilac",
              )}
            >
              {ex.trade}
            </button>
          ))}
        </div>
      </div>
      <div ref={stageRef} role="group" aria-label={copy.aria} className="stage rounded-[28px] bg-mid p-3 sm:rounded-[36px] sm:p-5">
        <div className="flex gap-0.5 rounded-[16px] bg-white/55 p-1 sm:rounded-full">
          {copy.steps.map((s, i) => (
            <button
              key={s.label}
              type="button"
              aria-current={i === scene ? "step" : undefined}
              onClick={() => go(i)}
              className={clsx(
                "min-h-[44px] flex-auto rounded-[12px] px-1.5 text-[0.75rem] sm:flex-1 font-medium tracking-[-0.02em] transition-colors duration-200 sm:rounded-full sm:text-[1rem]",
                i === scene ? "bg-violet text-white" : i < scene ? "bg-white text-ink" : "text-ink hover:bg-white/60",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <p key={scene} className="pop mx-auto flex min-h-[3.4rem] max-w-[36em] items-center justify-center py-1.5 text-center text-[1.0625rem] leading-[1.35] font-medium text-balance text-ink sm:text-[1.25rem]">
          {copy.steps[scene].caption}
        </p>

        <div ref={deskRef} className="relative h-[462px] sm:h-[384px]">
          {/* The old program is always there, everything else happens around it */}
          <div
            className={clsx(
              "absolute inset-x-0 top-0 bottom-0 flex flex-col border border-[#8b8b8b] bg-[#d6d3ce] font-[Tahoma,Verdana,sans-serif] text-[13px] leading-[1.35] tracking-normal text-black transition-[filter,opacity] duration-500 sm:text-[14px]",
              scene < ENTER && "opacity-55",
            )}
          >
            <div className="flex items-center justify-between px-2 py-1 font-bold text-white transition-colors duration-300" style={{ backgroundColor: example.bar }}>
              <span>{legacy.title}</span>
              <span aria-hidden="true" className="flex gap-0.5">
                {["_", "□", "×"].map((c) => (
                  <span key={c} className="grid h-[17px] w-[19px] place-items-center bg-[#d6d3ce] text-[11px] leading-none text-black">
                    {c}
                  </span>
                ))}
              </span>
            </div>
            <div className="flex gap-x-4 overflow-hidden px-2 py-1">
              {copy.menu.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
            <div className="flex gap-1.5 px-2 pb-2">
              <OldButton target="new" pressed={entering && beat === 1}>
                {copy.buttons.new}
              </OldButton>
              <OldButton>{copy.buttons.search}</OldButton>
            </div>
            <div className={clsx("mx-2 mb-2 flex-1 overflow-hidden", inset)}>
              <table className="w-full table-fixed border-collapse text-left">
                <thead className="bg-[#e6e3de]">
                  <tr>
                    {legacy.columns.map((c, i) => (
                      <th key={c} className={clsx("truncate px-2 py-1 font-normal", ["w-[15%]", "w-[33%]", "w-[30%]", "w-[22%]"][i])}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {saved ? (
                    <tr className="bg-mid font-bold">
                      {[...legacy.newRow, decision === "approved" ? copy.approved : copy.draft].map((c, i) => (
                        <td key={i} className="truncate px-2 py-1.5">
                          {c}
                        </td>
                      ))}
                    </tr>
                  ) : null}
                  {legacy.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((c, i) => (
                        <td key={i} className="truncate px-2 py-1.5">
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* New order form, opened and filled by Somicus */}
            <div
              aria-hidden={!dialogOpen}
              className={clsx(
                "absolute top-[72px] left-1/2 w-[92%] max-w-[480px] -translate-x-1/2 border border-[#5d5d5d] bg-[#d6d3ce] shadow-[0_18px_40px_rgba(0,0,0,0.3)]",
                dialogOpen ? "visible" : "invisible",
              )}
            >
              <p className="px-2 py-1 font-bold text-white" style={{ backgroundColor: example.bar }}>{legacy.dialog}</p>
              <div className="grid gap-1.5 p-3.5">
                {legacy.fields.map((f, i) => (
                  <div key={f.label} className="grid grid-cols-[88px_minmax(0,1fr)] items-center">
                    <span>{f.label}</span>
                    <span
                      data-target={`f${i}`}
                      className={clsx(
                        "h-[28px] truncate px-2 leading-[26px] outline-2",
                        inset,
                        dialogOpen && typing === i ? "outline-violet" : "outline-transparent",
                      )}
                    >
                      <span className="typed" data-on={dialogOpen && typing >= i}>
                        {f.value}
                      </span>
                    </span>
                  </div>
                ))}
                <div className="mt-1 flex justify-end">
                  <OldButton target="save" pressed={beat === 8}>
                    {copy.buttons.save}
                  </OldButton>
                </div>
              </div>
            </div>
          </div>

          {/* 1 Inbox: labels appear, then the urgent message moves up */}
          <MacWindow title={copy.inboxTitle} show={scene === 0} className="inset-x-3 top-8 mx-auto max-w-[540px] sm:top-6">
            <ul className="relative m-3 h-[264px]">
              {example.inbox.map((item, i) => {
                const place = beat >= 4 ? item.rank : i;
                const urgent = item.rank === 0;
                return (
                  <li
                    key={i}
                    className={clsx(
                      "absolute inset-x-0 top-0 rounded-[14px] px-4 py-3 transition-[transform,background-color] duration-700",
                      urgent && beat >= 4 ? "z-10 bg-lilac" : "bg-fog",
                    )}
                    style={{ transform: `translateY(${place * 90}px)` }}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-semibold text-ink">{item.source}</span>
                      <span
                        className={clsx(
                          "rounded-full px-2.5 py-0.5 text-[0.875rem] font-medium transition-opacity duration-300",
                          urgent ? "bg-[#c4291c] text-white" : "bg-[#dfdfe5] text-ink",
                          beat > i ? "opacity-100" : "opacity-0",
                        )}
                      >
                        {item.urgency}
                      </span>
                    </span>
                    <span className="mt-0.5 block truncate text-[1rem]">{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </MacWindow>

          {/* 2 Read: the logo colour marks what matters */}
          <MacWindow title={mail.subject} show={scene === 1} className="inset-x-3 top-8 mx-auto max-w-[600px] sm:top-8">
            <div className="p-5 text-ink sm:p-7">
              <p className="text-[1.0625rem] font-semibold">
                <span className="demo-mark" data-on={beat >= 1}>
                  {mail.from}
                </span>
              </p>
              <p className="mt-4 text-[1.125rem] leading-[1.75] sm:text-[1.25rem]">
                {mail.body.map((part, i) =>
                  i % 2 ? (
                    <span key={i} className="demo-mark" data-on={beat >= (i + 1) / 2 + 1}>
                      {part}
                    </span>
                  ) : (
                    <span key={i}>{part}</span>
                  ),
                )}
              </p>
            </div>
          </MacWindow>

          {/* 3 Match */}
          <MacWindow title={copy.matchTitle} show={scene === 2} className="inset-x-3 top-4 mx-auto max-w-[620px] sm:top-4">
            <dl className="grid gap-1.5 p-3">
              {example.match.map((row, i) => (
                <div
                  key={row.label}
                  className={clsx(
                    "grid grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] items-center gap-3 rounded-[12px] px-4 py-1.5 leading-[1.25] transition-[opacity,transform] duration-500",
                    row.open ? "bg-[#fff1cc]" : "bg-fog",
                    beat > i ? "opacity-100" : "translate-y-3 opacity-0",
                  )}
                >
                  <dt>
                    <span className="block text-[0.875rem]">{row.label}</span>
                    <span className="block text-[1rem] font-semibold text-ink">{row.value}</span>
                  </dt>
                  <dd className="text-[0.9375rem] font-medium text-ink sm:text-[1rem]">{row.note}</dd>
                </div>
              ))}
            </dl>
          </MacWindow>

          {/* 5 Approve */}
          <MacWindow
            title={decision === "open" ? review.title : legacy.title}
            show={scene === REVIEW}
            className={clsx("inset-x-3 bottom-3 mx-auto", decision === "open" ? "max-w-[620px]" : "max-w-[440px]")}
          >
            {decision === "open" ? (
              <div className="p-3">
                <div className="grid grid-cols-2 gap-x-3 px-4 pb-1.5 text-[0.875rem]">
                  <span>{review.source}</span>
                  <span>{review.entry}</span>
                </div>
                <ul className="grid gap-1">
                  {example.review.map((row) => (
                    <li
                      key={row.source}
                      className={clsx(
                        "grid grid-cols-2 gap-x-3 rounded-[10px] px-4 py-1.5 text-[0.9375rem] leading-[1.3] text-ink sm:text-[1rem]",
                        row.open ? "bg-[#fff1cc]" : "bg-fog",
                      )}
                    >
                      <span>{row.source}</span>
                      <span className="font-semibold">{row.entry}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setDecision("discarded")}
                    className="min-h-[46px] flex-1 rounded-[13px] bg-[#e3e3e8] font-medium text-ink hover:bg-[#d8d8de]"
                  >
                    {review.discard}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDecision("approved")}
                    className="min-h-[46px] flex-1 rounded-[13px] bg-violet font-medium text-white hover:bg-[#5c31bd]"
                  >
                    {review.approve}
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-5 text-center" role="status">
                <p className="text-[1.125rem] font-semibold text-ink">
                  {decision === "approved" ? review.approvedText : review.discardedText}
                </p>
                <button
                  type="button"
                  onClick={() => go(0)}
                  className="mt-4 min-h-[46px] w-full rounded-[13px] bg-violet font-medium text-white hover:bg-[#5c31bd]"
                >
                  {review.replay}
                </button>
              </div>
            )}
          </MacWindow>

          {/* 4 Enter: Somicus at work, shown as a named pointer */}
          <div
            aria-hidden="true"
            className={clsx(
              "pointer-events-none absolute top-0 left-0 z-20 transition-[transform,opacity] duration-500 ease-out",
              entering && beat < 9 ? "opacity-100" : "opacity-0",
            )}
            style={{ transform: `translate(${pointer.x}px, ${pointer.y}px)` } as CSSProperties}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5">
              <path d="M2 2l6.5 16 2.6-6.9L18 8.5z" fill="#6e3fd8" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            <span className={clsx("block w-fit rounded-full bg-violet px-3 py-1 text-[0.875rem] font-semibold text-white", pointer.flip ? "-ml-16" : "ml-4")}>
              Somicus
            </span>
          </div>
        </div>
      </div>
      <p className="mt-5 text-center text-[0.9375rem]">{copy.note}</p>
    </div>
  );
}
