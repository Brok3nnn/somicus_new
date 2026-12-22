"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { clsx } from "clsx";
import type { LandingCopy } from "@/content/copy";

/** Tiny Somicus logo corner brackets used exclusively to mark recognized phrases in Workflow. */
function BracketMark({ side }: { side: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 8 18"
      className={clsx(
        "inline-block h-[1.02em] w-[0.34em] shrink-0 align-[-0.14em] text-[#9b72f6]",
        side === "left" ? "wf-bracket-left mr-[0.06em]" : "wf-bracket-right ml-[0.06em]",
      )}
    >
      {side === "left" ? (
        <path
          d="M6.5 1.5 H3.2 A1.7 1.7 0 0 0 1.5 3.2 V14.8 A1.7 1.7 0 0 0 3.2 16.5 H6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M1.5 1.5 H4.8 A1.7 1.7 0 0 1 6.5 3.2 V14.8 A1.7 1.7 0 0 1 4.8 16.5 H1.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function WorkflowSection({ copy }: { copy: LandingCopy["workflow"] }) {
  const [activeTab, setActiveTab] = useState(0);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  // Animation stages:
  // Full HTML is visible by default (no-JS & SSR = revealed = all true).
  // After client hydration, if motion is allowed, we stage the reveal once on 50% intersection
  // (~2.5s total) and on tab switch (<= 1.2s), canceling cleanly on rapid switches.
  const [revealedFields, setRevealedFields] = useState<Set<string> | null>(null);
  const [openFieldRevealed, setOpenFieldRevealed] = useState(true);
  const [footerRevealed, setFooterRevealed] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabListRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; top: number; width: number }>({
    left: 0,
    top: 0,
    width: 0,
  });

  const hasStartedInitialRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const reducedMotionRef = useRef(false);

  const current = copy.examples[activeTab] ?? copy.examples[0];

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const showAllImmediately = useCallback(() => {
    clearTimers();
    setRevealedFields(null);
    setOpenFieldRevealed(true);
    setFooterRevealed(true);
  }, [clearTimers]);

  const playSequence = useCallback(
    (tabIndex: number, fast: boolean) => {
      clearTimers();

      if (reducedMotionRef.current) {
        showAllImmediately();
        return;
      }

      const example = copy.examples[tabIndex] ?? copy.examples[0];
      // Sequence in natural reading order of recognized phrases in the message
      const order: string[] = [];
      for (const seg of example.segments) {
        if (seg.fieldId && !order.includes(seg.fieldId)) {
          order.push(seg.fieldId);
        }
      }

      setRevealedFields(new Set());
      setOpenFieldRevealed(false);
      setFooterRevealed(false);

      // Initial playback: ~2.5s total. Tab switch: <= 1.1s total.
      const stepDelay = fast ? 190 : 440;
      const startDelay = fast ? 60 : 180;

      order.forEach((fieldId, idx) => {
        const t = window.setTimeout(() => {
          setRevealedFields((prev) => {
            const next = new Set(prev ?? []);
            next.add(fieldId);
            return next;
          });
        }, startDelay + idx * stepDelay);
        timersRef.current.push(t);
      });

      const afterFields = startDelay + order.length * stepDelay;
      timersRef.current.push(
        window.setTimeout(() => {
          setOpenFieldRevealed(true);
        }, afterFields + (fast ? 120 : 280)),
      );

      timersRef.current.push(
        window.setTimeout(() => {
          setFooterRevealed(true);
        }, afterFields + (fast ? 260 : 560)),
      );
    },
    [clearTimers, copy.examples, showAllImmediately],
  );

  // Measure sliding underline for active tab (tracks row y as well on narrow screens)
  const updateIndicator = useCallback(() => {
    const activeEl = tabRefs.current[activeTab];
    const listEl = tabListRef.current;
    if (!activeEl || !listEl) return;
    setIndicator({
      left: activeEl.offsetLeft,
      top: activeEl.offsetTop + activeEl.offsetHeight - 2,
      width: activeEl.offsetWidth,
    });
  }, [activeTab]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  // Initial scroll-triggered once-only animation at ~50% visibility
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches) showAllImmediately();
    };
    mq.addEventListener("change", onMotionChange);

    if (mq.matches) {
      return () => {
        mq.removeEventListener("change", onMotionChange);
      };
    }

    const section = sectionRef.current;
    if (!section) {
      return () => {
        mq.removeEventListener("change", onMotionChange);
      };
    }

    // Prepare hidden pre-reveal state ONLY on client before intersection fires
    const rect = section.getBoundingClientRect();
    const alreadyHalfVisible = rect.top < window.innerHeight * 0.65 && rect.bottom > 0;

    if (alreadyHalfVisible) {
      hasStartedInitialRef.current = true;
      playSequence(0, false);
    } else {
      setRevealedFields(new Set());
      setOpenFieldRevealed(false);
      setFooterRevealed(false);

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry?.isIntersecting && !hasStartedInitialRef.current) {
            hasStartedInitialRef.current = true;
            playSequence(0, false);
            observer.disconnect();
          }
        },
        { threshold: 0.45 },
      );
      observer.observe(section);

      return () => {
        observer.disconnect();
        clearTimers();
        mq.removeEventListener("change", onMotionChange);
      };
    }

    return () => {
      clearTimers();
      mq.removeEventListener("change", onMotionChange);
    };
  }, [clearTimers, playSequence, showAllImmediately]);

  const selectTab = (nextIndex: number) => {
    if (nextIndex === activeTab) return;
    setHighlightedId(null);
    setActiveTab(nextIndex);
    hasStartedInitialRef.current = true;
    playSequence(nextIndex, true);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = copy.examples.length;
    let target: number | null = null;
    if (e.key === "ArrowRight") target = (index + 1) % count;
    else if (e.key === "ArrowLeft") target = (index - 1 + count) % count;
    else if (e.key === "Home") target = 0;
    else if (e.key === "End") target = count - 1;

    if (target !== null) {
      e.preventDefault();
      selectTab(target);
      tabRefs.current[target]?.focus();
    }
  };

  const isFieldRevealed = (fieldId: string) =>
    revealedFields === null || revealedFields.has(fieldId);

  return (
    <section
      ref={sectionRef}
      id="workflow"
      aria-labelledby="workflow-heading"
      className="section-anchor border-t border-[#223238] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="max-w-[65ch]">
          <h2
            id="workflow-heading"
            className="de-hyphen text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-[#f1f5f6]"
          >
            {copy.h2}
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-[1.6] text-[#c7d3d6]">{copy.text}</p>
        </div>

        {/* Keyboard-accessible tabs with sliding accent underline */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label={copy.tablistAria}
          className="relative mt-10 flex flex-wrap gap-x-5 gap-y-2 border-b border-[#223238] sm:gap-x-8"
        >
          {copy.examples.map((ex, idx) => {
            const selected = idx === activeTab;
            return (
              <button
                key={ex.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`workflow-tab-${ex.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`workflow-panel-${ex.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={clsx(
                  "pb-3 text-[0.9375rem] font-medium transition-colors duration-150 sm:pb-3.5 sm:text-[1rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]",
                  selected ? "text-[#f1f5f6]" : "text-[#93a7ad] hover:text-[#f1f5f6]",
                )}
              >
                {ex.tabLabel}
              </button>
            );
          })}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-[2px] bg-[#9b72f6] transition-transform duration-200 ease-out"
            style={{
              width: indicator.width > 0 ? `${indicator.width}px` : "0px",
              transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
              transitionTimingFunction: "var(--ease)",
            }}
          />
        </div>

        {/* Two-column message -> draft panel */}
        <div
          id={`workflow-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`workflow-tab-${current.id}`}
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8"
        >
          {/* Left: Full readable incoming message with Somicus bracket markers */}
          <div className="flex flex-col justify-between border border-[#223238] bg-[#10191c] p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="text-[0.875rem] font-medium text-[#93a7ad]">
                {copy.messageHeading}
              </p>
              <p className="mt-5 text-[1.125rem] leading-[1.85] font-normal text-[#f1f5f6]">
                {current.segments.map((seg, idx) => {
                  if (!seg.fieldId) {
                    return <span key={idx}>{seg.text}</span>;
                  }
                  const fid = seg.fieldId;
                  const revealed = isFieldRevealed(fid);
                  const active = highlightedId === fid;
                  return (
                    <span
                      key={idx}
                      data-revealed={revealed ? "true" : "false"}
                      onMouseEnter={() => setHighlightedId(fid)}
                      onMouseLeave={() => setHighlightedId(null)}
                      className={clsx(
                        "wf-item inline transition-colors duration-150",
                        active ? "bg-[#9b72f6]/20 text-[#ffffff]" : "",
                      )}
                    >
                      <BracketMark side="left" />
                      <span>{seg.text}</span>
                      <BracketMark side="right" />
                    </span>
                  );
                })}
              </p>
            </div>
          </div>

          {/* Right: Structured draft with fixed slots (zero layout shift) */}
          <div className="flex flex-col justify-between border border-[#223238] bg-[#10191c] p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="text-[0.875rem] font-medium text-[#93a7ad]">
                {copy.draftHeading}
              </p>

              <dl className="mt-4 divide-y divide-[#223238] border-y border-[#223238]">
                {current.fields.map((field) => {
                  const revealed = isFieldRevealed(field.id);
                  const active = highlightedId === field.id;
                  return (
                    <div
                      key={field.id}
                      tabIndex={0}
                      onMouseEnter={() => setHighlightedId(field.id)}
                      onMouseLeave={() => setHighlightedId(null)}
                      onFocus={() => setHighlightedId(field.id)}
                      onBlur={() => setHighlightedId(null)}
                      className={clsx(
                        "grid grid-cols-1 gap-1 px-2 py-3 transition-colors duration-150 sm:grid-cols-12 sm:items-baseline sm:gap-4 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9b72f6]",
                        active ? "bg-[#17252a]" : "hover:bg-[#142024]",
                      )}
                    >
                      <dt className="text-[0.9375rem] font-medium text-[#93a7ad] sm:col-span-4">
                        {field.label}
                      </dt>
                      <dd
                        data-revealed={revealed ? "true" : "false"}
                        className="wf-value text-[1.0625rem] font-normal text-[#f1f5f6] sm:col-span-8"
                      >
                        {field.value}
                      </dd>
                    </div>
                  );
                })}

                {/* Open / missing field row */}
                <div className="grid grid-cols-1 gap-1 bg-[#142024] px-2 py-3 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                  <dt className="text-[0.9375rem] font-medium text-[#f1f5f6] sm:col-span-4">
                    {current.openField.label}
                  </dt>
                  <dd
                    data-revealed={openFieldRevealed ? "true" : "false"}
                    className="wf-value text-[1.0625rem] font-medium text-[#b698fa] sm:col-span-8"
                  >
                    {current.openField.value}
                  </dd>
                </div>
              </dl>
            </div>

            <p
              data-revealed={footerRevealed ? "true" : "false"}
              className="wf-value mt-5 text-[0.9375rem] font-medium text-[#c7d3d6]"
            >
              {copy.draftFooter}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
