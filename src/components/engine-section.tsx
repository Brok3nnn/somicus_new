import { type CSSProperties, type ReactNode } from "react";
import { clsx } from "clsx";
import type { LandingCopy } from "@/content/copy";
import { Seen } from "@/components/seen";

const v = (vars: Record<string, string>) => vars as CSSProperties;
const CORNER = "M0 44V18A18 18 0 0 1 18 0H44";

function Brackets({ x, y, w, h, stroke }: { x: number; y: number; w: number; h: number; stroke: string }) {
  const corners = [
    [x, y, 0, "translate(-26px,-26px)"],
    [x + w, y, 90, "translate(26px,-26px)"],
    [x + w, y + h, 180, "translate(26px,26px)"],
    [x, y + h, 270, "translate(-26px,26px)"],
  ] as const;
  return corners.map(([cx, cy, r, from]) => (
    <g key={r} className="piece" style={v({ "--from": from, "--d": "250ms" })}>
      <path
        d={CORNER}
        transform={`translate(${cx} ${cy}) rotate(${r})`}
        fill="none"
        stroke={stroke}
        strokeWidth="13"
        strokeLinecap="round"
      />
    </g>
  ));
}

/** One plain geometric picture per building block. */
const PICTURES: ReactNode[] = [
  <g key="in">
    {[0, 1, 2].map((i) => (
      <g key={i} className="piece" style={v({ "--from": "translateY(-150px)", "--d": `${i * 130}ms` })}>
        <rect x={70 + i * 62} y={50 + i * 50} width="216" height="150" fill={["#c4adf7", "#6e3fd8", "#ffffff"][i]} />
        <path
          d={`M${70 + i * 62} ${50 + i * 50}l108 82l108 -82`}
          fill="none"
          stroke="#21153f"
          strokeWidth="9"
          strokeLinejoin="round"
        />
      </g>
    ))}
  </g>,
  <g key="read">
    {[60, 112, 216, 268].map((y, i) => (
      <rect key={y} x="60" y={y} width={[340, 270, 310, 190][i]} height="24" fill="#21153f" opacity=".32" />
    ))}
    <g className="piece" style={v({ "--from": "scaleX(.2)" })}>
      <rect x="96" y="158" width="228" height="38" fill="#ffd966" />
    </g>
    <Brackets x={74} y={136} w={272} h={82} stroke="#21153f" />
  </g>,
  <g key="flow">
    <path
      className="trace"
      pathLength={1}
      d="M90 270H190V180H290V90H390"
      fill="none"
      stroke="#c4adf7"
      strokeWidth="13"
    />
    <g className="piece" style={v({ "--from": "scale(0)" })}><circle cx="90" cy="270" r="44" fill="#ffffff" /></g>
    <g className="piece" style={v({ "--from": "scale(0)", "--d": "300ms" })}><rect x="196" y="136" width="88" height="88" fill="#ffd966" /></g>
    <g className="piece" style={v({ "--from": "scale(0)", "--d": "600ms" })}><path d="M390 34l54 100h-108z" fill="#ffffff" /></g>
  </g>,
  <g key="run">
    <rect x="50" y="40" width="380" height="270" fill="#ffffff" />
    <rect x="50" y="40" width="380" height="44" fill="#6e3fd8" />
    {[112, 162, 212].map((y, i) => (
      <g key={y}>
        <rect x="78" y={y} width="324" height="34" fill="#eee9fc" />
        <g className="piece" style={v({ "--from": "translateX(-70px) scaleX(.1)", "--d": `${i * 200}ms` })}>
          <rect x="78" y={y} width={[230, 170, 280][i]} height="34" fill="#c4adf7" />
        </g>
      </g>
    ))}
    <g className="piece" style={v({ "--from": "translate(90px,60px)", "--d": "350ms" })}>
      <path d="M326 236l0 96l24 -22l18 38l22 -10l-18 -37h34z" fill="#ffd966" stroke="#21153f" strokeWidth="8" strokeLinejoin="round" />
    </g>
  </g>,
  <g key="check">
    <path
      className="trace"
      pathLength={1}
      d="M150 186L216 250L340 112"
      fill="none"
      stroke="#6e3fd8"
      strokeWidth="38"
      style={v({ "--d": "350ms" })}
    />
    <Brackets x={82} y={42} w={316} h={272} stroke="#21153f" />
  </g>,
];

const TONES = [
  "bg-lilac text-ink",
  "bg-mid text-ink",
  "bg-violet text-white",
  "bg-ink text-white",
  "bg-yellow text-ink",
];

export function EngineSection({ copy }: { copy: LandingCopy["engine"] }) {
  return (
    <section
      id="engine"
      aria-labelledby="engine-heading"
      className="section-anchor bg-white px-5 pt-28 pb-28 sm:px-10 sm:pt-40 sm:pb-36"
    >
      <Seen className="grid gap-8 lg:grid-cols-12">
        <h2 id="engine-heading" className="display rise lg:col-span-8">
          {copy.h2}
        </h2>
        <p className="rise max-w-[30em] text-[1.25rem] lg:col-span-4 lg:self-end" style={v({ "--d": "120ms" })}>
          {copy.text}
        </p>
      </Seen>

      <div className="mt-14 sm:mt-20">
        {copy.blocks.map((block, i) => (
          <div
            key={block.name}
            className="stack-card mb-6 last:mb-0"
            style={v({ "--k": String(i) })}
          >
            <Seen
              className={clsx(
                "grid min-h-[min(68svh,600px)] items-center gap-8 overflow-clip rounded-2xl p-7 sm:p-12 lg:grid-cols-2 lg:gap-16",
                TONES[i],
              )}
            >
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  <h3 className="text-[clamp(2.25rem,1.4rem+3.6vw,4.75rem)] leading-none font-bold tracking-[-0.04em]">
                    {block.name}
                  </h3>
                  {block.subtitle ? (
                    <p className="mt-3 text-[1.0625rem] font-medium">{block.subtitle}</p>
                  ) : null}
                </div>
                <div className="grid gap-5 text-[1.1875rem] leading-[1.42] sm:grid-cols-2 sm:gap-8">
                  <p>{block.job}</p>
                  <p>
                    <strong className="block font-semibold">{copy.colExample}</strong>
                    {block.example}
                  </p>
                </div>
              </div>
              <svg
                viewBox="0 0 480 360"
                aria-hidden="true"
                className="order-first mx-auto w-full max-w-[250px] overflow-visible lg:order-none lg:max-w-[520px]"
              >
                {PICTURES[i]}
              </svg>
            </Seen>
          </div>
        ))}
      </div>

      <p className="mt-12 max-w-[38em] text-[1.25rem] lg:ml-[50%]">{copy.note}</p>
    </section>
  );
}
