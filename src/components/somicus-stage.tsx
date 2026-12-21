"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileText,
  Layers,
  Lock,
  Mail,
  Menu,
  Server,
  ShieldCheck,
  X,
} from "lucide-react";
import { clsx } from "clsx";
import { COPY, type LegalId, type Locale, type PanelId } from "@/content/copy";
import { LegalDialog } from "@/components/legal-dialog";
import { PilotForm } from "@/components/pilot-form";
import { SomicusLogo } from "@/components/somicus-logo";

export function SomicusStage({ initialLocale }: { initialLocale: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [activePanel, setActivePanel] = useState<PanelId | null>(null);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalId | null>(null);

  const copy = COPY[locale];
  const activeCase = copy.workflow.cases[activeCaseIdx] ?? copy.workflow.cases[0];

  const switchLocale = useCallback((next: Locale) => {
    setLocale(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
    if (typeof window !== "undefined") {
      const targetPath = next === "de" ? "/de" : "/";
      if (window.location.pathname !== targetPath) {
        window.history.replaceState(null, "", targetPath);
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || legalDoc) return;
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
        return;
      }
      if (activePanel) {
        setActivePanel(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePanel, mobileMenuOpen, legalDoc]);

  const togglePanel = (id: PanelId) => {
    setMobileMenuOpen(false);
    setActivePanel((current) => (current === id ? null : id));
  };

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#0a0a0a] text-white">
      {/* Full-bleed atmospheric alpine portal backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-bg.jpg"
          alt=""
          fetchPriority="high"
          decoding="sync"
          className={clsx(
            "h-full w-full object-cover object-center transition-transform duration-700 ease-out",
            activePanel ? "scale-[1.03]" : "scale-100",
          )}
        />
        <div className="hero-vignette absolute inset-0" />
        <div
          className={clsx(
            "absolute inset-0 transition-all duration-300",
            activePanel
              ? "bg-[#070809]/64 backdrop-blur-[6px]"
              : "bg-transparent backdrop-blur-0",
          )}
        />
        <div className="film-grain absolute inset-0" />
      </div>

      {/* Fixed single-screen app shell */}
      <div className="relative z-10 flex h-dvh w-full flex-col justify-between">
        {/* Top Floating Navigation Bar — 1:1 minimalist centered reference rhythm */}
        <header className="relative z-30 flex h-16 shrink-0 items-center justify-between px-5 md:justify-center md:px-8">
          <div className="flex w-full items-center justify-between md:w-auto md:gap-8">
            <button
              type="button"
              onClick={() => {
                setActivePanel(null);
                setMobileMenuOpen(false);
              }}
              aria-label={copy.nav.homeAria}
              className="group/logo inline-flex items-center rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <SomicusLogo tone="light" className="h-[22px]" />
            </button>

            {/* Desktop center navigation links */}
            <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
              {copy.nav.items.map((item) => {
                const isActive = activePanel === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => togglePanel(item.id)}
                    className={clsx(
                      "relative py-1 text-[0.875rem] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
                      isActive ? "text-white" : "text-[#dedede] hover:text-white",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={clsx(
                        "absolute inset-x-0 -bottom-0.5 h-px bg-white transition-all duration-300",
                        isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
                      )}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Desktop right cluster: DE/EN switcher + Pilot CTA */}
            <div className="hidden items-center gap-5 md:flex">
              <div
                role="group"
                aria-label={copy.nav.langSwitchAria}
                className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-black/20 px-1.5 py-0.5 text-[0.75rem] font-medium backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={() => switchLocale("de")}
                  aria-pressed={locale === "de"}
                  className={clsx(
                    "rounded-full px-2 py-0.5 transition-colors",
                    locale === "de"
                      ? "bg-white/18 text-white"
                      : "text-[#bdbdbd] hover:text-white",
                  )}
                >
                  DE
                </button>
                <button
                  type="button"
                  onClick={() => switchLocale("en")}
                  aria-pressed={locale === "en"}
                  className={clsx(
                    "rounded-full px-2 py-0.5 transition-colors",
                    locale === "en"
                      ? "bg-white/18 text-white"
                      : "text-[#bdbdbd] hover:text-white",
                  )}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                aria-pressed={activePanel === "pilot"}
                onClick={() => togglePanel("pilot")}
                className={clsx(
                  "text-[0.875rem] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
                  activePanel === "pilot"
                    ? "text-white underline decoration-white/60 underline-offset-4"
                    : "text-white/90 hover:text-white",
                )}
              >
                {copy.nav.cta}
              </button>
            </div>

            {/* Mobile right cluster: compact DE/EN + hamburger */}
            <div className="flex items-center gap-2.5 md:hidden">
              <div
                role="group"
                aria-label={copy.nav.langSwitchAria}
                className="inline-flex items-center rounded-full border border-white/16 bg-black/25 px-1 py-0.5 text-[0.75rem] font-medium backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={() => switchLocale("de")}
                  aria-pressed={locale === "de"}
                  className={clsx(
                    "rounded-full px-2 py-0.5 transition-colors",
                    locale === "de" ? "bg-white/20 text-white" : "text-[#c4c4c4]",
                  )}
                >
                  DE
                </button>
                <button
                  type="button"
                  onClick={() => switchLocale("en")}
                  aria-pressed={locale === "en"}
                  className={clsx(
                    "rounded-full px-2 py-0.5 transition-colors",
                    locale === "en" ? "bg-white/20 text-white" : "text-[#c4c4c4]",
                  )}
                >
                  EN
                </button>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label={copy.nav.menuOpen}
                className="flex size-9 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        {/* Main Viewport Stage — Switches smoothly between Pure Hero and Top-Nav Views */}
        <main
          className="relative z-20 flex min-h-0 flex-1 flex-col items-center px-5 md:px-8"
          onClick={(e) => {
            if (activePanel && e.target === e.currentTarget) {
              setActivePanel(null);
            }
          }}
        >
          {activePanel === null ? (
            /* Pure 1:1 Hero composition matching reference */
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
                <button
                  type="button"
                  onClick={() => setActivePanel("pilot")}
                  className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-[#ededed] px-5 py-2 text-[0.875rem] font-medium text-[#0a0a0a] shadow-[0_8px_28px_rgba(0,0,0,0.3)] transition duration-200 hover:scale-[1.02] hover:bg-white active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {copy.hero.primaryCta}
                </button>
              </div>
            </section>
          ) : (
            /* In-place Glassmorphic Panel — Zero page scrolling */
            <div className="my-auto flex w-full max-w-[1000px] flex-col">
              <div
                key={`${activePanel}-${locale}`}
                className="animate-panel-in flex max-h-[calc(100dvh-132px)] w-full flex-col overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0b0c0d]/82 shadow-[0_32px_90px_rgba(0,0,0,0.68)] backdrop-blur-2xl"
              >
                {/* Shared Panel Header */}
                <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/[0.09] px-5 py-4 sm:px-7 sm:py-5">
                  <div>
                    <p className="flex items-center gap-2 text-[0.75rem] font-medium text-[#858585]">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-[#a78bfa]"
                      />
                      {activePanel === "mission" && copy.mission.eyebrow}
                      {activePanel === "workflow" && copy.workflow.eyebrow}
                      {activePanel === "engine" && copy.engine.eyebrow}
                      {activePanel === "security" && copy.security.eyebrow}
                      {activePanel === "pilot" && copy.pilot.eyebrow}
                    </p>
                    <h2 className="font-display mt-1.5 text-[clamp(1.35rem,1.1rem+1.1vw,2rem)] leading-[1.12] font-normal tracking-[-0.03em] text-balance text-white">
                      {activePanel === "mission" && (
                        <>
                          {copy.mission.titleLead}{" "}
                          <span className="text-[#858585]">{copy.mission.titleMuted}</span>
                        </>
                      )}
                      {activePanel === "workflow" && (
                        <>
                          {copy.workflow.titleLead}{" "}
                          <span className="text-[#858585]">{copy.workflow.titleMuted}</span>
                        </>
                      )}
                      {activePanel === "engine" && (
                        <>
                          {copy.engine.titleLead}{" "}
                          <span className="text-[#858585]">{copy.engine.titleMuted}</span>
                        </>
                      )}
                      {activePanel === "security" && (
                        <>
                          {copy.security.titleLead}{" "}
                          <span className="text-[#858585]">{copy.security.titleMuted}</span>
                        </>
                      )}
                      {activePanel === "pilot" && (
                        <>
                          {copy.pilot.titleLead}{" "}
                          <span className="text-[#858585]">{copy.pilot.titleMuted}</span>
                        </>
                      )}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActivePanel(null)}
                    aria-label={copy.nav.closePanel}
                    className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-[#dedede] transition hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Panel Content Body */}
                <div className="subtle-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 sm:px-7 sm:py-5">
                  {activePanel === "mission" && (
                    <div className="space-y-4">
                      <div className="rounded-xl border border-white/[0.11] bg-white/[0.03] px-5 py-3.5">
                        <p className="font-display text-[1rem] leading-[1.35] font-normal tracking-[-0.015em] text-white sm:text-[1.1rem]">
                          “{copy.mission.quote}”
                        </p>
                        <p className="mt-1.5 text-[0.8125rem] text-[#949494]">
                          {copy.mission.subnote}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {copy.mission.principles.map((item) => (
                          <div
                            key={item.code}
                            className="flex flex-col justify-between rounded-xl border border-white/[0.11] bg-[#0f0f0f]/80 p-4 transition-colors hover:border-white/22"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="flex size-7 items-center justify-center rounded-full border border-white/14 bg-white/[0.03] text-[0.7rem] font-medium text-[#c4b5fd]">
                                {item.code}
                              </span>
                              <h3 className="font-display text-[0.95rem] font-normal tracking-[-0.02em] text-white">
                                {item.title}
                              </h3>
                            </div>
                            <p className="mt-2.5 text-[0.8125rem] leading-[1.45] text-[#8f8f8f]">
                              {item.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activePanel === "workflow" && (
                    <div className="space-y-4">
                      {/* 5-step logical pipeline strip */}
                      <div className="flex flex-wrap items-center gap-1.5 text-[0.75rem]">
                        {copy.workflow.steps.map((step, idx) => (
                          <div key={step} className="flex items-center gap-1.5">
                            <span className="rounded-full border border-white/14 bg-[#121212] px-3 py-1 font-medium text-[#e4e4e4]">
                              <span className="mr-1.5 text-[#858585]">0{idx + 1}</span>
                              {step}
                            </span>
                            {idx < copy.workflow.steps.length - 1 && (
                              <ArrowRight
                                className="size-3.5 shrink-0 text-[#666666]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Reference-style horizontal underline industry tabs */}
                      <div
                        role="tablist"
                        aria-label="Industries"
                        className="flex flex-wrap gap-x-6 gap-y-2 border-b border-white/[0.12]"
                      >
                        {copy.workflow.cases.map((item, idx) => {
                          const selected = idx === activeCaseIdx;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              onClick={() => setActiveCaseIdx(idx)}
                              className={clsx(
                                "relative pb-2.5 text-[0.875rem] font-medium transition-colors",
                                selected
                                  ? "text-white"
                                  : "text-[#858585] hover:text-[#d4d4d4]",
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

                      {/* 2-Column Live Workflow Card matching HeyMessage Use Cases */}
                      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                        {/* Left glassmorphic extraction preview */}
                        <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.12] bg-[#0f0f0f]/85 p-4 lg:col-span-7">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2 text-[0.75rem] text-[#858585]">
                              <span className="inline-flex items-center gap-1.5 font-medium text-[#cfcfcf]">
                                <FileText className="size-3.5 text-[#a78bfa]" aria-hidden="true" />
                                {activeCase.sourceLabel}
                              </span>
                              <span>{activeCase.softwareHint}</span>
                            </div>
                            <p className="rounded-lg border border-white/[0.08] bg-black/35 px-3.5 py-2.5 text-[0.8125rem] leading-[1.45] text-[#bdbdbd]">
                              “{activeCase.sourcePreview}”
                            </p>
                          </div>

                          <div className="space-y-2">
                            <p className="text-[0.7rem] font-medium tracking-[0.06em] text-[#858585] uppercase">
                              {copy.workflow.draftHeader}
                            </p>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {activeCase.extractedFields.map((field) => (
                                <div
                                  key={field.label}
                                  className="rounded-lg border border-white/[0.08] bg-[#141516] px-3 py-2"
                                >
                                  <p className="text-[0.7rem] text-[#858585]">{field.label}</p>
                                  <p className="mt-0.5 text-[0.8125rem] font-medium text-white">
                                    {field.value}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 border-t border-white/[0.08] pt-2.5 text-[0.75rem] text-[#d4d4d4]">
                            <CheckCircle2
                              className="size-3.5 shrink-0 text-[#a78bfa]"
                              aria-hidden="true"
                            />
                            <span>{activeCase.draftStatus}</span>
                          </div>
                        </div>

                        {/* Right summary + guardrail + CTA */}
                        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                          <div className="space-y-2.5">
                            <p className="text-[0.75rem] font-medium text-[#858585]">
                              {activeCase.inputType} → {activeCase.action}
                            </p>
                            <p className="font-display text-[1.1rem] leading-[1.3] font-normal tracking-[-0.02em] text-white">
                              {activeCase.summary}
                            </p>
                          </div>

                          <div className="rounded-xl border border-white/[0.1] bg-white/[0.03] p-3.5">
                            <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-white">
                              <ShieldCheck
                                className="size-4 shrink-0 text-[#a78bfa]"
                                aria-hidden="true"
                              />
                              {copy.workflow.guardrailTitle}
                            </p>
                            <p className="mt-1.5 text-[0.78rem] leading-[1.45] text-[#949494]">
                              {copy.workflow.guardrailBody}
                            </p>
                          </div>

                          <div>
                            <button
                              type="button"
                              onClick={() => setActivePanel("pilot")}
                              className="inline-flex min-h-[36px] items-center justify-center rounded-full bg-[#ededed] px-5 py-2 text-[0.8125rem] font-medium text-[#0a0a0a] transition hover:bg-white"
                            >
                              {copy.workflow.cta}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activePanel === "engine" && (
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                      {/* Left: Interactive 4-Layer Integration Engine (HeyMessage vertical indicator style) */}
                      <div className="flex flex-col justify-between gap-3 lg:col-span-6">
                        <div>
                          <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-white">
                            <Layers className="size-4 text-[#a78bfa]" aria-hidden="true" />
                            {copy.engine.coreHeading}
                          </p>
                          <p className="mt-1 text-[0.8125rem] leading-[1.45] text-[#8f8f8f]">
                            {copy.engine.coreSub}
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          {copy.engine.layers.map((layer, idx) => {
                            const selected = idx === activeLayerIdx;
                            return (
                              <button
                                key={layer.tag}
                                type="button"
                                onClick={() => setActiveLayerIdx(idx)}
                                className={clsx(
                                  "w-full rounded-r-xl border-l-2 px-4 py-3 text-left transition-all",
                                  selected
                                    ? "border-white bg-white/[0.06]"
                                    : "border-white/15 bg-transparent hover:border-white/35 hover:bg-white/[0.025]",
                                )}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-display text-[0.95rem] font-normal tracking-[-0.015em] text-white">
                                    {layer.tag} — {layer.name}
                                  </span>
                                </div>
                                <p
                                  className={clsx(
                                    "mt-1 text-[0.8rem] leading-[1.45]",
                                    selected ? "text-[#c4c4c4]" : "text-[#858585]",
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
                      <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.11] bg-[#0f0f0f]/80 p-4 lg:col-span-6">
                        <div>
                          <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-white">
                            <Cpu className="size-4 text-[#a78bfa]" aria-hidden="true" />
                            {copy.engine.uiaHeading}
                          </p>
                          <p className="mt-1 text-[0.78rem] leading-[1.45] text-[#8f8f8f]">
                            {copy.engine.uiaSub}
                          </p>
                        </div>

                        <div className="space-y-2">
                          {copy.engine.paths.map((path) => (
                            <div
                              key={path.rank}
                              className={clsx(
                                "rounded-lg border px-3.5 py-2.5",
                                path.highlight
                                  ? "border-[#a78bfa]/40 bg-[#a78bfa]/[0.08]"
                                  : "border-white/[0.09] bg-[#141516]/85",
                              )}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[0.84rem] font-medium text-white">
                                  <span className="mr-2 text-[#858585]">{path.rank}</span>
                                  {path.method}
                                </span>
                                <span
                                  className={clsx(
                                    "rounded-full border px-2 py-0.5 text-[0.68rem] font-medium",
                                    path.highlight
                                      ? "border-[#a78bfa]/40 bg-[#a78bfa]/15 text-[#ddd0ff]"
                                      : "border-white/12 text-[#a3a3a3]",
                                  )}
                                >
                                  {path.role}
                                </span>
                              </div>
                              <p className="mt-1 text-[0.77rem] leading-[1.4] text-[#969696]">
                                {path.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activePanel === "security" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {copy.security.pillars.map((pillar) => (
                          <div
                            key={pillar.title}
                            className="rounded-xl border border-white/[0.11] bg-[#0f0f0f]/80 p-4"
                          >
                            <h3 className="flex items-center gap-2 font-display text-[0.98rem] font-normal tracking-[-0.02em] text-white">
                              <Lock
                                className="size-3.5 shrink-0 text-[#a78bfa]"
                                aria-hidden="true"
                              />
                              {pillar.title}
                            </h3>
                            <p className="mt-1.5 text-[0.8125rem] leading-[1.48] text-[#929292]">
                              {pillar.body}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2">
                        <p className="flex items-center gap-2 text-[0.75rem] font-medium tracking-[0.04em] text-[#858585] uppercase">
                          <Server className="size-3.5 text-[#a78bfa]" aria-hidden="true" />
                          {copy.security.deploymentsTitle}
                        </p>
                        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
                          {copy.security.deployments.map((dep) => (
                            <div
                              key={dep.name}
                              className="rounded-xl border border-white/[0.1] bg-white/[0.025] p-3.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[0.85rem] font-medium text-white">
                                  {dep.name}
                                </span>
                                <span className="rounded-full border border-white/12 px-2 py-0.5 text-[0.68rem] text-[#b0b0b0]">
                                  {dep.badge}
                                </span>
                              </div>
                              <p className="mt-1.5 text-[0.78rem] leading-[1.45] text-[#8f8f8f]">
                                {dep.body}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <p className="rounded-lg border border-white/[0.09] bg-white/[0.03] px-4 py-2.5 text-[0.78rem] text-[#b8b8b8]">
                        {copy.security.testDataNote}
                      </p>
                    </div>
                  )}

                  {activePanel === "pilot" && (
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                      {/* Left: Structured Pilot Phases + Direct Contact */}
                      <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                        <div className="space-y-2.5">
                          {copy.pilot.phases.map((phase) => (
                            <div
                              key={phase.step}
                              className="rounded-xl border border-white/[0.1] bg-[#0f0f0f]/75 px-4 py-3"
                            >
                              <p className="font-display text-[0.9rem] font-normal tracking-[-0.015em] text-white">
                                <span className="mr-2 text-[#a78bfa]">{phase.step}</span>
                                {phase.title}
                              </p>
                              <p className="mt-1 text-[0.78rem] leading-[1.42] text-[#8f8f8f]">
                                {phase.detail}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 py-3 text-[0.8rem]">
                          <span className="text-[#858585]">{copy.pilot.directContactLabel}</span>
                          <a
                            href="mailto:vitanbalint@gmail.com"
                            className="inline-flex items-center gap-1.5 font-medium text-white transition hover:text-[#d4c1ff]"
                          >
                            <Mail className="size-3.5" aria-hidden="true" />
                            vitanbalint@gmail.com
                          </a>
                        </div>
                      </div>

                      {/* Right: Working Pilot Inquiry Form */}
                      <div className="lg:col-span-7">
                        <PilotForm locale={locale} copy={copy.pilot.form} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Quiet bottom micro-bar (replaces scroll prompt — page never scrolls) */}
        <footer className="relative z-20 flex h-12 shrink-0 items-center justify-center px-5 text-[0.75rem] text-white/50">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>{copy.footer.location}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <button
              type="button"
              onClick={() => setLegalDoc("imprint")}
              className="transition-colors hover:text-white"
            >
              {copy.footer.imprint}
            </button>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <button
              type="button"
              onClick={() => setLegalDoc("privacy")}
              className="transition-colors hover:text-white"
            >
              {copy.footer.privacy}
            </button>
          </div>
        </footer>
      </div>

      {/* Mobile Fullscreen Navigation Overlay (matching reference mobile menu) */}
      {mobileMenuOpen ? (
        <div className="animate-panel-in fixed inset-0 z-40 flex flex-col items-center justify-between bg-[#0a0a0a]/96 px-6 py-8 backdrop-blur-xl md:hidden">
          <div className="flex w-full items-center justify-between">
            <SomicusLogo tone="light" className="h-[22px]" />
            <div className="inline-flex items-center rounded-full border border-white/16 px-1 py-0.5 text-[0.75rem] font-medium">
              <button
                type="button"
                onClick={() => switchLocale("de")}
                className={clsx(
                  "rounded-full px-2.5 py-0.5",
                  locale === "de" ? "bg-white/20 text-white" : "text-[#858585]",
                )}
              >
                DE
              </button>
              <button
                type="button"
                onClick={() => switchLocale("en")}
                className={clsx(
                  "rounded-full px-2.5 py-0.5",
                  locale === "en" ? "bg-white/20 text-white" : "text-[#858585]",
                )}
              >
                EN
              </button>
            </div>
          </div>

          <nav aria-label="Mobile" className="flex flex-col items-center gap-6">
            {copy.nav.items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => togglePanel(item.id)}
                className="font-display text-[1.75rem] font-normal tracking-[-0.03em] text-[#dedede] transition hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => togglePanel("pilot")}
              className="mt-2 rounded-full bg-[#ededed] px-6 py-2.5 text-[0.95rem] font-medium text-[#0a0a0a] transition hover:bg-white"
            >
              {copy.nav.cta}
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label={copy.nav.menuClose}
            className="flex size-11 items-center justify-center rounded-full border border-white/16 text-white/85 transition hover:border-white/35 hover:text-white"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      {/* Native <dialog> modal for Imprint & Privacy Policy */}
      <LegalDialog
        docId={legalDoc}
        copy={copy.legal}
        closeLabel={copy.nav.closePanel}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}
