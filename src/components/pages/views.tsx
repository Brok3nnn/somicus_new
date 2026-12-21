"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileText,
  Layers,
  Lock,
  Mail,
  Server,
  ShieldCheck,
} from "lucide-react";
import { clsx } from "clsx";
import { COPY, type LegalId, type Locale } from "@/content/copy";
import { pagePath } from "@/lib/routes";
import { PilotForm } from "@/components/pilot-form";
import { SiteShell } from "@/components/site-shell";

function PageHeading({
  eyebrow,
  lead,
  muted,
}: {
  eyebrow: string;
  lead: string;
  muted: string;
}) {
  return (
    <div>
      <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-[#858585]">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-[#a78bfa]" />
        {eyebrow}
      </p>
      <h1 className="font-display mt-2 text-[clamp(1.75rem,1.35rem+1.6vw,2.5rem)] leading-[1.08] font-normal tracking-[-0.03em] text-balance text-white">
        {lead} <span className="text-[#858585]">{muted}</span>
      </h1>
    </div>
  );
}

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

export function MissionPageView({ locale }: { locale: Locale }) {
  const copy = COPY[locale].mission;

  return (
    <SiteShell locale={locale} activePage="mission">
      <section className="w-full max-w-[1128px] space-y-6 py-4 md:py-0">
        <PageHeading
          eyebrow={copy.eyebrow}
          lead={copy.titleLead}
          muted={copy.titleMuted}
        />

        <div className="border-l-2 border-[#a78bfa]/70 bg-white/[0.025] px-5 py-3.5 backdrop-blur-sm">
          <p className="font-display text-[1.1rem] leading-[1.35] font-normal tracking-[-0.015em] text-white sm:text-[1.25rem]">
            “{copy.quote}”
          </p>
          <p className="mt-1.5 text-[0.875rem] text-[#969696]">{copy.subnote}</p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {copy.principles.map((item) => (
            <article
              key={item.code}
              className="flex flex-col justify-between border border-white/[0.12] bg-[#0f0f0f]/82 p-5 backdrop-blur-md transition-colors hover:border-white/24"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-full border border-white/14 bg-white/[0.03] text-[0.75rem] font-medium text-[#c4b5fd]">
                  {item.code}
                </span>
                <h2 className="font-display text-[1.05rem] font-normal tracking-[-0.02em] text-white">
                  {item.title}
                </h2>
              </div>
              <p className="mt-3 text-[0.875rem] leading-[1.48] text-[#8f8f8f]">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

export function WorkflowPageView({ locale }: { locale: Locale }) {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const copy = COPY[locale].workflow;
  const activeCase = copy.cases[activeCaseIdx] ?? copy.cases[0];

  return (
    <SiteShell locale={locale} activePage="workflow">
      <section className="w-full max-w-[1128px] space-y-5 py-4 md:py-0">
        <PageHeading
          eyebrow={copy.eyebrow}
          lead={copy.titleLead}
          muted={copy.titleMuted}
        />

        {/* 5-step logical pipeline strip */}
        <div className="flex flex-wrap items-center gap-2 text-[0.8125rem]">
          {copy.steps.map((step, idx) => (
            <div key={step} className="flex items-center gap-2">
              <span className="rounded-full border border-white/14 bg-[#0f0f0f]/90 px-3.5 py-1 font-medium text-[#e4e4e4]">
                <span className="mr-1.5 text-[#858585]">0{idx + 1}</span>
                {step}
              </span>
              {idx < copy.steps.length - 1 && (
                <ArrowRight className="size-3.5 shrink-0 text-[#666666]" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        {/* Reference-style horizontal underline industry tabs */}
        <div
          role="tablist"
          aria-label="Industries"
          className="flex flex-wrap gap-x-8 gap-y-2 border-b border-white/[0.14]"
        >
          {copy.cases.map((item, idx) => {
            const selected = idx === activeCaseIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCaseIdx(idx)}
                className={clsx(
                  "relative pb-3 text-[0.9375rem] font-medium transition-colors",
                  selected ? "text-white" : "text-[#858585] hover:text-[#d4d4d4]",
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

        {/* 2-Column Editorial Preview matching HeyMessage Use Cases */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left atmospheric card containing glassmorphic draft preview */}
          <div className="relative flex flex-col justify-between gap-4 overflow-hidden border border-white/[0.14] bg-[#0f0f0f]/82 p-5 backdrop-blur-md lg:col-span-7">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[0.8125rem] text-[#858585]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#d8d8d8]">
                  <FileText className="size-4 text-[#a78bfa]" aria-hidden="true" />
                  {activeCase.sourceLabel}
                </span>
                <span>{activeCase.softwareHint}</span>
              </div>
              <p className="border border-white/[0.09] bg-black/40 px-4 py-3 text-[0.875rem] leading-[1.5] text-[#c4c4c4]">
                “{activeCase.sourcePreview}”
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[0.72rem] font-medium tracking-[0.06em] text-[#858585] uppercase">
                {copy.draftHeader}
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {activeCase.extractedFields.map((field) => (
                  <div
                    key={field.label}
                    className="border border-white/[0.09] bg-[#141516]/90 px-3.5 py-2.5"
                  >
                    <p className="text-[0.72rem] text-[#858585]">{field.label}</p>
                    <p className="mt-0.5 text-[0.875rem] font-medium text-white">
                      {field.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-white/[0.09] pt-3 text-[0.8125rem] text-[#d4d4d4]">
              <CheckCircle2 className="size-4 shrink-0 text-[#a78bfa]" aria-hidden="true" />
              <span>{activeCase.draftStatus}</span>
            </div>
          </div>

          {/* Right editorial copy + guardrail + CTA */}
          <div className="flex flex-col justify-between gap-5 py-1 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-[0.8125rem] font-medium text-[#858585]">
                {activeCase.inputType} → {activeCase.action}
              </p>
              <p className="font-display text-[1.25rem] leading-[1.3] font-normal tracking-[-0.02em] text-white">
                {activeCase.summary}
              </p>
            </div>

            <div className="border border-white/[0.11] bg-[#0f0f0f]/75 p-4 backdrop-blur-sm">
              <p className="flex items-center gap-2 text-[0.875rem] font-medium text-white">
                <ShieldCheck className="size-4 shrink-0 text-[#a78bfa]" aria-hidden="true" />
                {copy.guardrailTitle}
              </p>
              <p className="mt-1.5 text-[0.8125rem] leading-[1.5] text-[#949494]">
                {copy.guardrailBody}
              </p>
            </div>

            <div>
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

export function EnginePageView({ locale }: { locale: Locale }) {
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const copy = COPY[locale].engine;

  return (
    <SiteShell locale={locale} activePage="engine">
      <section className="w-full max-w-[1128px] space-y-6 py-4 md:py-0">
        <PageHeading
          eyebrow={copy.eyebrow}
          lead={copy.titleLead}
          muted={copy.titleMuted}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive 4-Layer Integration Engine */}
          <div className="space-y-4 lg:col-span-6">
            <div>
              <h2 className="flex items-center gap-2 text-[0.9375rem] font-medium text-white">
                <Layers className="size-4 text-[#a78bfa]" aria-hidden="true" />
                {copy.coreHeading}
              </h2>
              <p className="mt-1 text-[0.875rem] leading-[1.48] text-[#8f8f8f]">
                {copy.coreSub}
              </p>
            </div>

            <div className="space-y-1.5">
              {copy.layers.map((layer, idx) => {
                const selected = idx === activeLayerIdx;
                return (
                  <button
                    key={layer.tag}
                    type="button"
                    onClick={() => setActiveLayerIdx(idx)}
                    className={clsx(
                      "w-full border-l-2 px-4 py-3.5 text-left transition-all",
                      selected
                        ? "border-white bg-white/[0.06]"
                        : "border-white/15 bg-transparent hover:border-white/35 hover:bg-white/[0.025]",
                    )}
                  >
                    <p className="font-display text-[1rem] font-normal tracking-[-0.015em] text-white">
                      {layer.tag} — {layer.name}
                    </p>
                    <p
                      className={clsx(
                        "mt-1 text-[0.84rem] leading-[1.48]",
                        selected ? "text-[#c8c8c8]" : "text-[#858585]",
                      )}
                    >
                      {layer.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: UIA-First, Not UIA-Only Prioritized Stack */}
          <div className="space-y-3 border border-white/[0.12] bg-[#0f0f0f]/82 p-5 backdrop-blur-md lg:col-span-6">
            <div>
              <h2 className="flex items-center gap-2 text-[0.9375rem] font-medium text-white">
                <Cpu className="size-4 text-[#a78bfa]" aria-hidden="true" />
                {copy.uiaHeading}
              </h2>
              <p className="mt-1 text-[0.8125rem] leading-[1.48] text-[#8f8f8f]">
                {copy.uiaSub}
              </p>
            </div>

            <div className="space-y-2">
              {copy.paths.map((path) => (
                <div
                  key={path.rank}
                  className={clsx(
                    "border px-4 py-3",
                    path.highlight
                      ? "border-[#a78bfa]/40 bg-[#a78bfa]/[0.08]"
                      : "border-white/[0.09] bg-[#141516]/85",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.875rem] font-medium text-white">
                      <span className="mr-2 text-[#858585]">{path.rank}</span>
                      {path.method}
                    </span>
                    <span
                      className={clsx(
                        "rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium",
                        path.highlight
                          ? "border-[#a78bfa]/40 bg-[#a78bfa]/15 text-[#ddd0ff]"
                          : "border-white/12 text-[#a3a3a3]",
                      )}
                    >
                      {path.role}
                    </span>
                  </div>
                  <p className="mt-1 text-[0.8125rem] leading-[1.42] text-[#969696]">
                    {path.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

export function SecurityPageView({ locale }: { locale: Locale }) {
  const copy = COPY[locale].security;

  return (
    <SiteShell locale={locale} activePage="security">
      <section className="w-full max-w-[1128px] space-y-6 py-4 md:py-0">
        <PageHeading
          eyebrow={copy.eyebrow}
          lead={copy.titleLead}
          muted={copy.titleMuted}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {copy.pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="border border-white/[0.12] bg-[#0f0f0f]/82 p-5 backdrop-blur-md"
            >
              <h2 className="flex items-center gap-2 font-display text-[1.05rem] font-normal tracking-[-0.02em] text-white">
                <Lock className="size-4 shrink-0 text-[#a78bfa]" aria-hidden="true" />
                {pillar.title}
              </h2>
              <p className="mt-2 text-[0.875rem] leading-[1.5] text-[#929292]">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>

        <div className="space-y-2.5">
          <p className="flex items-center gap-2 text-[0.78rem] font-medium tracking-[0.05em] text-[#858585] uppercase">
            <Server className="size-3.5 text-[#a78bfa]" aria-hidden="true" />
            {copy.deploymentsTitle}
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {copy.deployments.map((dep) => (
              <div
                key={dep.name}
                className="border border-white/[0.11] bg-[#0f0f0f]/75 p-4 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[0.9rem] font-medium text-white">{dep.name}</span>
                  <span className="rounded-full border border-white/14 px-2.5 py-0.5 text-[0.7rem] text-[#b5b5b5]">
                    {dep.badge}
                  </span>
                </div>
                <p className="mt-2 text-[0.8125rem] leading-[1.48] text-[#8f8f8f]">
                  {dep.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="border-l-2 border-[#a78bfa]/70 bg-white/[0.025] px-4 py-3 text-[0.84rem] text-[#c2c2c2]">
          {copy.testDataNote}
        </p>
      </section>
    </SiteShell>
  );
}

export function PilotPageView({ locale }: { locale: Locale }) {
  const copy = COPY[locale].pilot;

  return (
    <SiteShell locale={locale} activePage="pilot">
      <section className="w-full max-w-[1128px] space-y-6 py-4 md:py-0">
        <PageHeading
          eyebrow={copy.eyebrow}
          lead={copy.titleLead}
          muted={copy.titleMuted}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-2.5">
              {copy.phases.map((phase) => (
                <div
                  key={phase.step}
                  className="border border-white/[0.11] bg-[#0f0f0f]/80 px-4 py-3.5 backdrop-blur-sm"
                >
                  <p className="font-display text-[0.98rem] font-normal tracking-[-0.015em] text-white">
                    <span className="mr-2 text-[#a78bfa]">{phase.step}</span>
                    {phase.title}
                  </p>
                  <p className="mt-1 text-[0.8125rem] leading-[1.45] text-[#8f8f8f]">
                    {phase.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border border-white/[0.11] bg-[#0f0f0f]/80 px-4 py-3.5 text-[0.84rem]">
              <span className="text-[#858585]">{copy.directContactLabel}</span>
              <a
                href="mailto:vitanbalint@gmail.com"
                className="inline-flex items-center gap-1.5 font-medium text-white transition hover:text-[#d4c1ff]"
              >
                <Mail className="size-4" aria-hidden="true" />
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

export function LegalPageView({ locale, docId }: { locale: Locale; docId: LegalId }) {
  const doc = COPY[locale].legal[docId];

  return (
    <SiteShell locale={locale} activePage={docId}>
      <section className="w-full max-w-[820px] space-y-5 py-4 md:py-0">
        <div>
          <p className="text-[0.8125rem] text-[#858585]">{doc.updated}</p>
          <h1 className="font-display mt-1.5 text-[clamp(1.75rem,1.35rem+1.5vw,2.35rem)] leading-[1.1] font-normal tracking-[-0.03em] text-white">
            {doc.title}
          </h1>
          <p className="mt-2.5 text-[0.9375rem] leading-[1.55] text-pretty text-[#c9c9c9]">
            {doc.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {doc.sections.map((section) => (
            <article
              key={section.heading}
              className="border border-white/[0.11] bg-[#0f0f0f]/82 p-5 backdrop-blur-md"
            >
              <h2 className="font-display text-[1rem] font-normal tracking-[-0.02em] text-white">
                {section.heading}
              </h2>
              <div className="mt-2 space-y-2 text-[0.84rem] leading-[1.55] text-[#9b9b9b]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="whitespace-pre-line text-pretty">
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
