"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import type { DemoTask, LandingCopy, LegacyLabels } from "@/content/copy";
import { clamp, useScrollFrame } from "@/lib/use-scroll-frame";

type Decision = "open" | "approved" | "discarded";

/** Plain grey desktop program, invented for the simulation. */
function LegacyWindow({
  copy,
  kind,
  step,
  decision,
}: {
  copy: LegacyLabels;
  kind: DemoTask["kind"];
  step: number;
  decision: Decision;
}) {
  const kept = decision !== "discarded";
  const creating = kind === "create" && kept;
  const form = [
    { label: copy.fields.customer, value: copy.values.customer, at: 2 },
    { label: copy.fields.address, value: copy.values.address, at: 3 },
    { label: copy.fields.job, value: copy.values.job, at: 3 },
    {
      label: copy.fields.status,
      value: decision === "approved" ? copy.values.approved : copy.values.draft,
      at: 4,
    },
  ];
  const moved = kind === "move" && step >= 3 && kept;

  return (
    <div className="border border-[#8b8b8b] bg-[#d6d3ce] font-[Tahoma,Verdana,sans-serif] text-[13px] leading-[1.35] tracking-normal text-black shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
      <div className="flex items-center justify-between bg-[#33527f] px-2 py-1 font-bold text-white">
        <span>{copy.title}</span>
        <span aria-hidden="true" className="flex gap-0.5">
          {["_", "□", "×"].map((c) => (
            <span key={c} className="grid h-[17px] w-[19px] place-items-center bg-[#d6d3ce] text-[11px] leading-none text-black">
              {c}
            </span>
          ))}
        </span>
      </div>
      <div className="flex flex-wrap gap-x-4 px-2 py-1">
        {copy.menu.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div className="grid gap-1.5 px-3 py-2 sm:grid-cols-2 sm:gap-x-5">
        {form.map((f) => {
          const on = creating && step >= f.at;
          return (
            <div key={f.label} className="grid grid-cols-[72px_minmax(0,1fr)] items-center">
              <span>{f.label}</span>
              <span
                className={clsx(
                  "h-[24px] truncate border border-t-[#6f6f6f] border-r-white border-b-white border-l-[#6f6f6f] bg-white px-1.5 leading-[22px] outline-2 outline-offset-0 transition-[outline-color] duration-300",
                  creating && step === f.at && decision === "open" ? "outline-violet" : "outline-transparent",
                )}
              >
                <span className="typed" data-on={on}>
                  {on || step === 0 ? f.value : ""}
                </span>
              </span>
            </div>
          );
        })}
      </div>
      <div className="m-3 mt-1 border border-t-[#6f6f6f] border-r-white border-b-white border-l-[#6f6f6f] bg-white">
        <table className="w-full table-fixed border-collapse text-left">
          <thead className="bg-[#e6e3de]">
            <tr>
              {copy.columns.map((c, i) => (
                <th key={c} className={clsx("truncate px-1.5 py-1 font-normal", ["w-[16%]", "w-[38%]", "w-[23%]", "w-[23%]"][i])}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {copy.rows.map((row, i) => {
              const found = (kind === "report" && step >= 3 && i < 3) || (kind === "move" && step >= 2 && i === 1);
              return (
                <tr key={row.no} className={clsx("transition-colors duration-300", found && "bg-mid")}>
                  <td className="px-1.5 py-[5px]">{row.no}</td>
                  <td className="truncate px-1.5">{row.customer}</td>
                  <td className={clsx("px-1.5 transition-colors", kind === "report" && step >= 2 && "bg-violet/15 font-bold")}>
                    {row.open}
                  </td>
                  <td className={clsx("px-1.5", i === 1 && moved && "font-bold")}>
                    {i === 1 && moved ? copy.movedDate : row.date}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const CORNERS = [
  "top-0 left-0",
  "top-0 right-0 rotate-90",
  "right-0 bottom-0 rotate-180",
  "bottom-0 left-0 -rotate-90",
];

/** Visitors pick an incoming task and watch Somicus do it in the old software. */
export function HeroDemo({ copy }: { copy: LandingCopy["demo"] }) {
  const [task, setTask] = useState(0);
  /** 0 = prompt sent, 1..n = working steps, n+1 = answer. Starts finished for visitors without JS. */
  const [step, setStep] = useState(99);
  const [decision, setDecision] = useState<Decision>("open");
  const stageRef = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  const current = copy.tasks[task] ?? copy.tasks[0];
  const finished = step > current.log.length;

  const play = (next: number) => {
    window.clearInterval(timer.current);
    setTask(next);
    setDecision("open");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(99);
      return;
    }
    const last = copy.tasks[next].log.length + 1;
    let s = 0;
    setStep(0);
    timer.current = window.setInterval(() => {
      s += 1;
      setStep(s);
      if (s >= last) window.clearInterval(timer.current);
    }, 950);
  };

  const playRef = useRef(play);
  useEffect(() => {
    playRef.current = play;
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        window.setTimeout(() => playRef.current(0), 900);
      },
      { threshold: 0.2 },
    );
    observer.observe(stage);
    return () => {
      observer.disconnect();
      window.clearInterval(timer.current);
    };
  }, []);

  useScrollFrame(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const top = stage.parentElement?.getBoundingClientRect().top ?? 0;
    stage.style.setProperty("--p", clamp(1 - top / (window.innerHeight * 0.7)).toFixed(3));
  });

  return (
    <div className="mx-auto max-w-[1360px]">
      <div
        ref={stageRef}
        role="group"
        aria-label={copy.aria}
        className="stage rounded-[28px] lg:min-h-[500px] bg-mid p-4 sm:rounded-[40px] sm:p-7 lg:p-8"
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,0.64fr)_minmax(0,1.26fr)] lg:items-start">
          {/* Incoming work */}
          <div>
            <p className="mb-3 text-center text-[1rem] font-semibold text-ink">{copy.inbox}</p>
            <div className="grid gap-2.5 text-[1rem] leading-[1.35]">
              {copy.tasks.map((t, i) => {
                const active = i === task;
                return (
                  <div
                    key={t.source}
                    className={clsx(
                      "rounded-[20px] transition-[background-color,box-shadow] duration-300",
                      active ? "bg-white shadow-[0_18px_40px_rgba(70,40,150,0.16)]" : "bg-white/55 hover:bg-white/80",
                    )}
                  >
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => play(i)}
                      className="block w-full rounded-[20px] px-4 py-3 text-left"
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-ink">{t.source}</span>
                        <span
                          className={clsx(
                            "rounded-full px-2.5 py-0.5 text-[0.875rem] font-medium",
                            t.urgent ? "bg-[#c4291c] text-white" : "bg-[#e3e3e8] text-ink",
                          )}
                        >
                          {t.urgency}
                        </span>
                      </span>
                      <span className="mt-1 block">{t.text}</span>
                    </button>
                    {active ? (
                      <div aria-live="polite">
                        {finished ? (
                          <div className="pop mx-2 mb-2 rounded-[14px] bg-fog p-3">
                            <p className="px-1 font-medium text-ink">
                              {decision === "approved"
                                ? current.done
                                : decision === "discarded"
                                  ? copy.discarded
                                  : current.reply}
                            </p>
                            {current.confirm && decision === "open" ? (
                              <div role="group" aria-label={current.confirm} className="mt-3 flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => setDecision("discarded")}
                                  className="min-h-[44px] flex-1 rounded-[12px] bg-[#e3e3e8] font-medium text-ink hover:bg-[#d8d8de]"
                                >
                                  {copy.discard}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDecision("approved")}
                                  className="min-h-[44px] flex-1 rounded-[12px] bg-violet font-medium text-white hover:bg-[#5c31bd]"
                                >
                                  {copy.approve}
                                </button>
                              </div>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Somicus */}
          <div>
            <p className="mb-3 text-center text-[1rem] font-semibold text-violet">{copy.layer}</p>
            <div className="relative p-6">
              {CORNERS.map((c) => (
                <svg key={c} aria-hidden="true" viewBox="0 0 40 40" className={clsx("absolute h-10 w-10", c)}>
                  <path d="M4 36V18A14 14 0 0 1 18 4H36" fill="none" stroke="#6e3fd8" strokeWidth="7" strokeLinecap="round" />
                </svg>
              ))}
              <ol className="grid gap-2.5 text-[1rem] leading-[1.3] text-ink">
                {current.log.map((line, i) => (
                  <li
                    key={line}
                    className={clsx(
                      "rounded-[14px] px-3.5 py-2.5 transition-[background-color,opacity] duration-300",
                      // Phones show only the step in progress, so the old software stays in view
                      i !== Math.min(Math.max(step - 1, 0), current.log.length - 1) && "max-md:hidden",
                      step === i + 1 ? "bg-violet text-white" : step > i + 1 ? "bg-white" : "opacity-45",
                    )}
                  >
                    {line}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Existing software */}
          <div className="md:col-span-2 lg:col-span-1">
            <p className="mb-3 text-center text-[1rem] font-semibold text-ink">{copy.software}</p>
            <LegacyWindow copy={copy.legacy} kind={current.kind} step={step} decision={decision} />
          </div>
        </div>
      </div>
      <p className="mt-5 text-center text-[0.9375rem]">{copy.note}</p>
    </div>
  );
}
