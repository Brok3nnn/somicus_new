"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { clsx } from "clsx";
import type { LandingCopy } from "@/content/copy";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const CORNERS = [
  { pos: "top-0 left-0", rot: 0, dx: -1, dy: -1 },
  { pos: "top-0 right-0", rot: 90, dx: 1, dy: -1 },
  { pos: "right-0 bottom-0", rot: 180, dx: 1, dy: 1 },
  { pos: "bottom-0 left-0", rot: 270, dx: -1, dy: 1 },
];

/** The logo brackets close around the draft while the message is read. Progress follows the scroll. */
export function WorkflowSection({ copy }: { copy: LandingCopy["workflow"] }) {
  const [activeTab, setActiveTab] = useState(0);
  /** Number of revealed steps; null shows everything (no JS, reduced motion). */
  const [step, setStep] = useState<number | null>(null);
  /** After a tab click the example plays by itself, step by step. */
  const [stagger, setStagger] = useState(false);
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const sceneRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const playedRef = useRef(false);

  const current = copy.examples[activeTab] ?? copy.examples[0];
  const order = [...new Set(current.segments.flatMap((s) => (s.fieldId ? [s.fieldId] : [])))];

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = scene.getBoundingClientRect();
      const vh = window.innerHeight;
      const room = rect.height - vh;
      const pinned = window.matchMedia("(min-width: 1024px) and (min-height: 700px)").matches;
      const p = pinned ? clamp(-rect.top / room) : clamp((vh * 0.55 - rect.top) / (rect.height * 0.6));
      scene.style.setProperty("--a", clamp((p - 0.04) / 0.2).toFixed(3));
      if (!playedRef.current) setStep(Math.max(0, Math.floor((p - 0.22) / 0.095)));
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const selectTab = (next: number) => {
    if (next === activeTab) return;
    playedRef.current = true;
    setHighlighted(null);
    setActiveTab(next);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(null);
      return;
    }
    setStagger(false);
    setStep(0);
    window.requestAnimationFrame(() =>
      window.requestAnimationFrame(() => {
        setStagger(true);
        setStep(99);
      }),
    );
  };

  const onTabKey = (e: KeyboardEvent, index: number) => {
    const count = copy.examples.length;
    const target =
      e.key === "ArrowRight"
        ? (index + 1) % count
        : e.key === "ArrowLeft"
          ? (index - 1 + count) % count
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? count - 1
              : null;
    if (target === null) return;
    e.preventDefault();
    selectTab(target);
    tabRefs.current[target]?.focus();
  };

  const on = (index: number) => step === null || step > index;
  const delay = (index: number) =>
    ({ "--d": stagger ? `${index * 140}ms` : "0ms" }) as CSSProperties;

  return (
    <section
      ref={sceneRef}
      id="workflow"
      aria-labelledby="workflow-heading"
      className="wf-scene bg-lilac"
    >
      <div className="wf-stage flex flex-col gap-8 overflow-clip px-5 pt-24 pb-20 sm:px-10 lg:justify-between lg:pt-[104px] lg:pb-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="workflow-heading" className="display max-w-[11ch]">
            {copy.h2}
          </h2>
          <div
            role="tablist"
            aria-label={copy.tablistAria}
            className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto"
          >
            {copy.examples.map((ex, idx) => (
              <button
                key={ex.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`workflow-tab-${ex.id}`}
                type="button"
                role="tab"
                aria-selected={idx === activeTab}
                aria-controls="workflow-panel"
                tabIndex={idx === activeTab ? 0 : -1}
                onClick={() => selectTab(idx)}
                onKeyDown={(e) => onTabKey(e, idx)}
                className={clsx(
                  "min-h-[46px] rounded-lg px-5 text-[1rem] font-semibold transition-colors duration-150",
                  idx === activeTab ? "bg-violet text-white" : "bg-white text-ink hover:bg-mid",
                )}
              >
                {ex.tabLabel}
              </button>
            ))}
          </div>
        </div>

        <div
          id="workflow-panel"
          role="tabpanel"
          aria-labelledby={`workflow-tab-${current.id}`}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
        >
          <div className="wf-sheet relative z-10 bg-white p-7 shadow-[0_24px_60px_rgba(60,35,120,0.18)] sm:p-11">
            <p className="text-[1rem] font-semibold text-violet">{copy.messageHeading}</p>
            <p className="mt-5 text-[1.25rem] leading-[1.7] text-ink sm:text-[1.5rem]">
              {current.segments.map((seg, i) =>
                seg.fieldId ? (
                  <span
                    key={`${current.id}-${i}`}
                    className={clsx(
                      "wf-mark",
                      highlighted === seg.fieldId && "underline decoration-2 underline-offset-4",
                    )}
                    data-on={on(order.indexOf(seg.fieldId))}
                    style={delay(order.indexOf(seg.fieldId))}
                    onMouseEnter={() => setHighlighted(seg.fieldId ?? null)}
                    onMouseLeave={() => setHighlighted(null)}
                  >
                    {seg.text}
                  </span>
                ) : (
                  <span key={`${current.id}-${i}`}>{seg.text}</span>
                ),
              )}
            </p>
          </div>

          <div className="wf-draft relative p-8 sm:p-12">
            {CORNERS.map((c) => (
              <span
                key={c.rot}
                aria-hidden="true"
                className={clsx("wf-corner absolute", c.pos)}
                style={{ "--dx": c.dx, "--dy": c.dy } as CSSProperties}
              >
                <svg
                  viewBox="0 0 56 56"
                  className="h-14 w-14 sm:h-[84px] sm:w-[84px]"
                  style={{ rotate: `${c.rot}deg` }}
                >
                  <path
                    d="M5 50V25A20 20 0 0 1 25 5H50"
                    fill="none"
                    stroke="#6e3fd8"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            ))}
            <p className="text-[1rem] font-semibold text-violet">{copy.draftHeading}</p>
            <dl className="mt-5 grid gap-4 text-[1.125rem] sm:text-[1.25rem]">
              {current.fields.map((field) => (
                <div
                  key={`${current.id}-${field.id}`}
                  onMouseEnter={() => setHighlighted(field.id)}
                  onMouseLeave={() => setHighlighted(null)}
                  className="grid grid-cols-1 sm:grid-cols-[9.5rem_1fr] sm:gap-4"
                >
                  <dt className="text-body">{field.label}</dt>
                  <dd
                    className={clsx(
                      "wf-value font-semibold text-ink",
                      highlighted === field.id && "underline decoration-2 underline-offset-4",
                    )}
                    data-on={on(order.indexOf(field.id))}
                    style={delay(order.indexOf(field.id) + 1)}
                  >
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p
              className="wf-value mt-6 inline-block rounded-lg bg-yellow px-4 py-2.5 text-[1.0625rem] font-semibold text-ink sm:text-[1.125rem]"
              data-on={on(order.length + 1)}
              style={delay(order.length + 1)}
            >
              {current.openField.label} {current.openField.value}
            </p>
            <p
              className="wf-value mt-4 text-[1rem] text-body"
              data-on={on(order.length + 2)}
              style={delay(order.length + 2)}
            >
              {copy.draftFooter}
            </p>
          </div>
        </div>

        <p className="max-w-[44em] text-[1rem] text-body">{copy.text}</p>
      </div>
    </section>
  );
}
