import { LANDING_COPY } from "@/content/copy";
import type { Locale } from "@/lib/site";
import { EngineSection } from "@/components/engine-section";
import { HeroSection } from "@/components/hero-section";
import { PilotContact } from "@/components/pilot-contact";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkflowSection } from "@/components/workflow-section";

export function LandingPage({ locale }: { locale: Locale }) {
  const copy = LANDING_COPY[locale];

  return (
    <div className="min-h-screen bg-[#080c0e] text-[#c4d0d4]">
      <SiteHeader locale={locale} mode="landing" />

      <main id="main-content">
        {/* 1. Hero (#top) */}
        <HeroSection copy={copy.hero} />

        {/* 2. Mission (#mission) */}
        <section
          id="mission"
          aria-labelledby="mission-heading"
          className="section-anchor pt-14 pb-24 sm:pt-16 sm:pb-32"
        >
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2
                id="mission-heading"
                className="de-hyphen text-[clamp(1.75rem,1.3rem+1.45vw,2.4rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#f3f6f7]"
              >
                {copy.mission.h2}
              </h2>
              <p className="mt-5 max-w-[58ch] text-[1.0625rem] leading-[1.66] text-[#c4d0d4]">
                {copy.mission.text}
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-t border-white/[0.08] lg:col-span-6 lg:col-start-7">
              {copy.mission.points.map((point) => (
                <div key={point.lead} className="py-7 first:pt-7">
                  <p className="max-w-[58ch] text-[1.0625rem] leading-[1.64] text-[#c4d0d4]">
                    <strong className="font-semibold text-[#f3f6f7]">{point.lead}</strong>{" "}
                    {point.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Ablauf / Workflow (#workflow) */}
        <WorkflowSection copy={copy.workflow} />

        {/* 4. Fünf Bausteine / Engine (#engine) */}
        <EngineSection copy={copy.engine} />

        {/* 5. Sicherheit / Security (#security) */}
        <section
          id="security"
          aria-labelledby="security-heading"
          className="section-anchor border-t border-white/[0.08] py-24 sm:py-32"
        >
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2
                id="security-heading"
                className="de-hyphen text-[clamp(1.75rem,1.3rem+1.45vw,2.4rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#f3f6f7]"
              >
                {copy.security.h2}
              </h2>
              <p className="mt-4 max-w-[46ch] text-[1.0625rem] leading-[1.64] text-[#c4d0d4]">
                {copy.security.text}
              </p>
            </div>

            <div className="grid grid-cols-1 border-t border-white/[0.08] sm:grid-cols-2 lg:col-span-8">
              {copy.security.points.map((point, idx) => (
                <div
                  key={point.lead}
                  className={`border-b border-white/[0.08] py-8 ${
                    idx % 2 === 0 ? "sm:pr-9" : "sm:border-l sm:border-white/[0.08] sm:pl-9"
                  }`}
                >
                  <p className="max-w-[50ch] text-[1.0625rem] leading-[1.64] text-[#c4d0d4]">
                    <strong className="block font-semibold text-[#f3f6f7]">
                      {point.lead}
                    </strong>
                    <span className="mt-2 block">{point.body}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Pilot (#pilot) */}
        <section
          id="pilot"
          aria-labelledby="pilot-heading"
          className="section-anchor border-t border-white/[0.08] py-24 sm:py-32"
        >
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="space-y-9 lg:col-span-6">
              <div>
                <h2
                  id="pilot-heading"
                  className="de-hyphen text-[clamp(1.75rem,1.3rem+1.45vw,2.4rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#f3f6f7]"
                >
                  {copy.pilot.h2}
                </h2>
                <p className="mt-4 max-w-[58ch] text-[1.0625rem] leading-[1.64] text-[#c4d0d4]">
                  {copy.pilot.text}
                </p>
              </div>

              <div>
                <h3 className="text-[1rem] font-semibold text-[#f3f6f7]">
                  {copy.pilot.fitHeading}
                </h3>
                <ul className="mt-3.5 list-disc space-y-2.5 pl-5 text-[1.0625rem] leading-[1.6] text-[#c4d0d4] marker:text-[#8f9fa5]">
                  {copy.pilot.fitItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/[0.08] pt-8">
                <h3 className="text-[1rem] font-semibold text-[#f3f6f7]">
                  {copy.pilot.stepsHeading}
                </h3>
                <ol className="mt-4 list-decimal space-y-3.5 pl-5 text-[1.0625rem] leading-[1.6] text-[#c4d0d4] marker:font-medium marker:text-[#8f9fa5]">
                  {copy.pilot.steps.map((step) => (
                    <li key={step.lead} className="pl-1">
                      <strong className="font-semibold text-[#f3f6f7]">{step.lead}</strong>{" "}
                      {step.body}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:col-start-8">
              <PilotContact copy={copy.pilot.contact} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
