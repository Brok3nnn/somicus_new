"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { COPY, type LegalId, type Locale } from "@/content/copy";
import { pagePath } from "@/lib/routes";
import { PilotForm } from "@/components/pilot-form";
import { SiteShell } from "@/components/site-shell";

function EditorialHeader({
  eyebrow,
  lead,
  muted,
}: {
  eyebrow: string;
  lead: string;
  muted: string;
}) {
  return (
    <div className="max-w-[44rem]">
      <p className="flex items-center gap-2 text-[0.8125rem] text-[#858585]">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-[#858585]" />
        {eyebrow}
      </p>
      <h1 className="font-display mt-3 text-[clamp(1.85rem,1.4rem+1.6vw,2.5rem)] leading-[1.08] font-normal tracking-[-0.03em] text-balance text-white">
        {lead} <span className="text-[#858585]">{muted}</span>
      </h1>
    </div>
  );
}

/**
 * Framed misty-mountain atmospheric visual panel with ONE floating frosted glass UI card —
 * direct 1:1 visual language from heymessage.framer.ai's Use Cases & How It Works sections.
 */
function AtmosphericFrame({
  objectPosition = "center 48%",
  children,
}: {
  objectPosition?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden bg-[#14191a] p-6 sm:p-9">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-bg.jpg"
        alt=""
        fetchPriority="high"
        decoding="sync"
        style={{ objectPosition }}
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,22,24,0.18) 0%, rgba(10,10,10,0.45) 100%)",
        }}
      />
      <div className="film-grain pointer-events-none absolute inset-0" />

      {/* Single serene frosted glass UI surface */}
      <div className="relative z-10 w-full max-w-[390px] rounded-xl border border-white/[0.14] bg-[#0e1011]/78 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        {children}
      </div>
    </div>
  );
}

/* ── 1. HOME ─────────────────────────────────────────────────────────────── */

export function HomePageView({ locale }: { locale: Locale }) {
  const copy = COPY[locale];

  return (
    <SiteShell locale={locale} activePage="home">
      <section
        aria-label="Hero"
        className="flex w-full max-w-[38rem] flex-col items-center pt-[10dvh] text-center sm:pt-[11dvh]"
      >
        <h1 className="font-display text-[clamp(2.35rem,1.8rem+2.2vw,3.5rem)] leading-[1.03] font-normal tracking-[-0.03em] text-balance text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.22)]">
          {copy.hero.headlineLine1}
          <br />
          {copy.hero.headlineLine2}
        </h1>

        <p className="mt-4 max-w-[32rem] text-[0.95rem] leading-[1.45] font-normal text-pretty text-white/90 sm:text-[1rem]">
          {copy.hero.subheadline}
        </p>

        <div className="mt-7">
          <Link
            href={pagePath(locale, "pilot")}
            className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-[#ededed] px-5 py-2 text-[0.875rem] font-medium text-[#0a0a0a] shadow-[0_8px_28px_rgba(0,0,0,0.3)] transition duration-200 hover:scale-[1.02] hover:bg-white active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {copy.hero.primaryCta}
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}

/* ── 2. MISSION (Pure Open Editorial Manifesto — Zero Boxes) ────────────── */

export function MissionPageView({ locale }: { locale: Locale }) {
  const copy = COPY[locale].mission;

  return (
    <SiteShell locale={locale} activePage="mission">
      <section className="w-full max-w-[980px] py-6 md:py-0">
        <p className="flex items-center gap-2 text-[0.8125rem] text-[#858585]">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-[#858585]" />
          {copy.eyebrow}
        </p>

        <h1 className="font-display mt-4 max-w-[18ch] text-[clamp(2.15rem,1.6rem+2vw,3.25rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance text-white">
          {copy.titleLead} <span className="text-[#858585]">{copy.titleMuted}</span>
        </h1>

        <p className="mt-6 max-w-[54ch] text-[1rem] leading-[1.6] text-pretty text-[#a3a3a3]">
          {copy.body}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/[0.12] pt-9 sm:grid-cols-3">
          {copy.pillars.map((pillar) => (
            <div key={pillar.num} className="space-y-2.5">
              <p className="text-[0.75rem] font-medium text-[#666666]">{pillar.num}</p>
              <h2 className="font-display text-[1.125rem] font-normal tracking-[-0.02em] text-white">
                {pillar.title}
              </h2>
              <p className="text-[0.875rem] leading-[1.55] text-pretty text-[#858585]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

/* ── 3. WORKFLOW (1:1 HeyMessage Use Cases Split) ───────────────────────── */

export function WorkflowPageView({ locale }: { locale: Locale }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const copy = COPY[locale].workflow;
  const current = copy.cases[activeIdx] ?? copy.cases[0];

  return (
    <SiteShell locale={locale} activePage="workflow">
      <section className="w-full max-w-[1060px] space-y-8 py-6 md:py-0">
        <EditorialHeader
          eyebrow={copy.eyebrow}
          lead={copy.titleLead}
          muted={copy.titleMuted}
        />

        {/* Crisp horizontal hairline tab bar */}
        <div
          role="tablist"
          aria-label={copy.eyebrow}
          className="flex flex-wrap gap-x-8 gap-y-2 border-b border-white/[0.14]"
        >
          {copy.cases.map((item, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIdx(idx)}
                className={clsx(
                  "relative pb-3 text-[0.9375rem] font-medium transition-colors",
                  selected ? "text-white" : "text-[#787878] hover:text-[#cccccc]",
                )}
              >
                {item.label}
                {selected ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-[1.5px] bg-white"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* 50/50 HeyMessage-style split: Framed misty glass preview + airy copy */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <AtmosphericFrame objectPosition="center 52%">
              <div className="flex items-center justify-between text-[0.75rem]">
                <span className="flex items-center gap-2 font-medium text-white">
                  <span
                    aria-hidden="true"
                    className="size-2.5 rounded-full bg-gradient-to-br from-white via-[#d4d4d8] to-[#52525b]"
                  />
                  Somicus
                </span>
                <span className="text-[#858585]">{current.sourceFile}</span>
              </div>

              <p className="mt-3 text-[0.75rem] text-[#858585]">{current.flowLabel}</p>

              <dl className="mt-3 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {current.fields.map((field) => (
                  <div
                    key={field.key}
                    className="flex items-baseline justify-between gap-4 py-2.5 text-[0.8125rem]"
                  >
                    <dt className="text-[#858585]">{field.key}</dt>
                    <dd className="text-right font-medium text-white">{field.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-3.5 text-[0.75rem] text-[#b5b5b5]">{current.status}</p>
            </AtmosphericFrame>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <p className="text-[0.8125rem] text-[#858585]">{current.software}</p>
            <p className="font-display max-w-[26ch] text-[1.4rem] leading-[1.28] font-normal tracking-[-0.02em] text-pretty text-white sm:text-[1.55rem]">
              {current.statement}
            </p>
            <p className="max-w-[44ch] text-[0.875rem] leading-[1.55] text-[#858585]">
              {current.guardrail}
            </p>
            <div className="pt-2">
              <Link
                href={pagePath(locale, "pilot")}
                className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-[#ededed] px-5 py-2 text-[0.875rem] font-medium text-[#0a0a0a] transition hover:bg-white"
              >
                {copy.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

/* ── 4. ENGINE (1:1 HeyMessage How It Works Split) ──────────────────────── */

export function EnginePageView({ locale }: { locale: Locale }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const copy = COPY[locale].engine;
  const current = copy.steps[activeIdx] ?? copy.steps[0];

  return (
    <SiteShell locale={locale} activePage="engine">
      <section className="w-full max-w-[1060px] space-y-10 py-6 md:py-0">
        <EditorialHeader
          eyebrow={copy.eyebrow}
          lead={copy.titleLead}
          muted={copy.titleMuted}
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Single atmospheric frame with glassmorphic state preview */}
          <div className="lg:col-span-6">
            <AtmosphericFrame objectPosition="center 40%">
              <div className="flex items-center justify-between text-[0.75rem]">
                <span className="font-medium text-white">{current.cardTitle}</span>
                <span className="text-[#858585]">{current.num} / 03</span>
              </div>
              <p className="mt-1 text-[0.75rem] text-[#858585]">{current.cardSub}</p>

              <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {current.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 py-2.5 text-[0.8125rem]"
                  >
                    <span className="text-[#787878]">{row.label}</span>
                    <span
                      className={clsx(
                        "text-right",
                        row.active ? "font-medium text-white" : "text-[#bdbdbd]",
                      )}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-3.5 text-[0.75rem] text-[#9a9a9a]">{current.footer}</p>
            </AtmosphericFrame>
          </div>

          {/* Right: 3 clean clickable vertical steps (exact HeyMessage How It Works pattern) */}
          <div className="space-y-2 lg:col-span-6">
            {copy.steps.map((step, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={clsx(
                    "block w-full border-l py-4 pl-6 text-left transition-colors duration-200",
                    selected
                      ? "border-white"
                      : "border-white/[0.14] hover:border-white/40",
                  )}
                >
                  <p
                    className={clsx(
                      "font-display text-[1.15rem] font-normal tracking-[-0.02em] transition-colors",
                      selected ? "text-white" : "text-[#9a9a9a]",
                    )}
                  >
                    {step.num} — {step.title}
                  </p>
                  <p
                    className={clsx(
                      "mt-1.5 max-w-[44ch] text-[0.875rem] leading-[1.55] transition-colors",
                      selected ? "text-[#b0b0b0]" : "text-[#6b6b6b]",
                    )}
                  >
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

/* ── 5. SECURITY (Architectural Hairline Grid — Zero Icon Spam) ─────────── */

export function SecurityPageView({ locale }: { locale: Locale }) {
  const copy = COPY[locale].security;

  return (
    <SiteShell locale={locale} activePage="security">
      <section className="w-full max-w-[1000px] space-y-10 py-6 md:py-0">
        <EditorialHeader
          eyebrow={copy.eyebrow}
          lead={copy.titleLead}
          muted={copy.titleMuted}
        />

        {/* Open 2x2 architectural typographic grid separated only by hairlines */}
        <div className="grid grid-cols-1 border-t border-white/[0.12] sm:grid-cols-2">
          {copy.principles.map((item, idx) => (
            <div
              key={item.title}
              className={clsx(
                "border-b border-white/[0.12] py-6",
                idx % 2 === 0 ? "sm:pr-10" : "sm:border-l sm:pl-10",
              )}
            >
              <h2 className="font-display text-[1.125rem] font-normal tracking-[-0.02em] text-white">
                {item.title}
              </h2>
              <p className="mt-2 max-w-[40ch] text-[0.875rem] leading-[1.55] text-[#858585]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet inline deployment strip */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {copy.deployments.map((dep) => (
            <div key={dep.label} className="space-y-1">
              <p className="text-[0.875rem] font-medium text-white">{dep.label}</p>
              <p className="text-[0.8125rem] leading-[1.5] text-[#787878]">{dep.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

/* ── 6. PILOT (Open Editorial Left + Calm Minimal Form Right) ───────────── */

export function PilotPageView({ locale }: { locale: Locale }) {
  const copy = COPY[locale].pilot;

  return (
    <SiteShell locale={locale} activePage="pilot">
      <section className="w-full max-w-[1040px] py-6 md:py-0">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-7 lg:col-span-5">
            <EditorialHeader
              eyebrow={copy.eyebrow}
              lead={copy.titleLead}
              muted={copy.titleMuted}
            />

            <p className="max-w-[40ch] text-[0.9375rem] leading-[1.6] text-[#949494]">
              {copy.intro}
            </p>

            <ol className="space-y-3 border-t border-white/[0.12] pt-6 text-[0.875rem]">
              {copy.steps.map((step) => (
                <li key={step.num} className="flex items-baseline gap-4">
                  <span className="text-[0.75rem] text-[#666666]">{step.num}</span>
                  <span className="text-[#c7c7c7]">{step.label}</span>
                </li>
              ))}
            </ol>

            <div className="border-t border-white/[0.12] pt-5 text-[0.8125rem]">
              <span className="text-[#666666]">{copy.directLabel} · </span>
              <a
                href="mailto:vitanbalint@gmail.com"
                className="text-white transition hover:text-[#dedede]"
              >
                vitanbalint@gmail.com
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PilotForm locale={locale} copy={copy.form} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

/* ── 7. LEGAL (Quiet Typographic Imprint / Privacy) ─────────────────────── */

export function LegalPageView({ locale, docId }: { locale: Locale; docId: LegalId }) {
  const doc = COPY[locale].legal[docId];

  return (
    <SiteShell locale={locale} activePage={docId}>
      <section className="w-full max-w-[680px] space-y-6 py-6 md:py-0">
        <div>
          <p className="text-[0.75rem] text-[#787878]">{doc.updated}</p>
          <h1 className="font-display mt-2 text-[clamp(1.85rem,1.4rem+1.4vw,2.35rem)] leading-[1.1] font-normal tracking-[-0.03em] text-white">
            {doc.title}
          </h1>
          <p className="mt-3 text-[0.9375rem] leading-[1.6] text-[#a8a8a8]">{doc.intro}</p>
        </div>

        <div className="divide-y divide-white/[0.1] border-t border-white/[0.1]">
          {doc.sections.map((section) => (
            <div key={section.heading} className="py-5">
              <h2 className="font-display text-[1rem] font-normal tracking-[-0.02em] text-white">
                {section.heading}
              </h2>
              <p className="mt-1.5 whitespace-pre-line text-[0.875rem] leading-[1.6] text-[#858585]">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
