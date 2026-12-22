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
    <div className="min-h-screen bg-[#0a1012] text-[#c7d3d6]">
      <SiteHeader locale={locale} mode="landing" />

      <main>
        {/* 1. Hero (#top) */}
        <HeroSection copy={copy.hero} />

        {/* 2. Mission (#mission) */}
        <section
          id="mission"
          aria-labelledby="mission-heading"
          className="section-anchor pt-16 pb-20 sm:pt-20 sm:pb-28"
        >
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2
                id="mission-heading"
                className="de-hyphen text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-[#f1f5f6]"
              >
                {copy.mission.h2}
              </h2>
              <p className="mt-5 max-w-[60ch] text-[1.0625rem] leading-[1.65] text-[#c7d3d6]">
                {copy.mission.text}
              </p>
            </div>

            <div className="divide-y divide-[#223238] border-y border-[#223238] lg:col-span-6 lg:col-start-7">
              {copy.mission.points.map((point) => (
                <div key={point.lead} className="py-6 first:pt-6">
                  <p className="max-w-[60ch] text-[1.0625rem] leading-[1.62] text-[#c7d3d6]">
                    <strong className="font-semibold text-[#f1f5f6]">{point.lead}</strong>{" "}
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
          className="section-anchor border-t border-[#223238] py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2
                id="security-heading"
                className="de-hyphen text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-[#f1f5f6]"
              >
                {copy.security.h2}
              </h2>
              <p className="mt-4 max-w-[50ch] text-[1.0625rem] leading-[1.6] text-[#c7d3d6]">
                {copy.security.text}
              </p>
            </div>

            <div className="grid grid-cols-1 border-t border-[#223238] sm:grid-cols-2 lg:col-span-8">
              {copy.security.points.map((point, idx) => (
                <div
                  key={point.lead}
                  className={`border-b border-[#223238] py-7 ${
                    idx % 2 === 0 ? "sm:pr-8" : "sm:border-l sm:border-[#223238] sm:pl-8"
                  }`}
                >
                  <p className="max-w-[52ch] text-[1.0625rem] leading-[1.62] text-[#c7d3d6]">
                    <strong className="block font-semibold text-[#f1f5f6]">
                      {point.lead}
                    </strong>
                    <span className="mt-1.5 block">{point.body}</span>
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
          className="section-anchor border-t border-[#223238] py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h2
                  id="pilot-heading"
                  className="de-hyphen text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-[#f1f5f6]"
                >
                  {copy.pilot.h2}
                </h2>
                <p className="mt-4 max-w-[60ch] text-[1.0625rem] leading-[1.62] text-[#c7d3d6]">
                  {copy.pilot.text}
                </p>
              </div>

              <div>
                <h3 className="text-[1rem] font-semibold text-[#f1f5f6]">
                  {copy.pilot.fitHeading}
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[1.0625rem] leading-[1.58] text-[#c7d3d6]">
                  {copy.pilot.fitItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#223238] pt-6">
                <h3 className="text-[1rem] font-semibold text-[#f1f5f6]">
                  {copy.pilot.stepsHeading}
                </h3>
                <ol className="mt-4 list-decimal space-y-3 pl-5 text-[1.0625rem] leading-[1.58] text-[#c7d3d6] marker:font-medium marker:text-[#93a7ad]">
                  {copy.pilot.steps.map((step) => (
                    <li key={step.lead} className="pl-1">
                      <strong className="font-semibold text-[#f1f5f6]">{step.lead}</strong>{" "}
                      {step.body}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <PilotContact copy={copy.pilot.contact} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
