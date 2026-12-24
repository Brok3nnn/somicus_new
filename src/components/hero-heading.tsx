import { Fragment, type CSSProperties } from "react";

const CORNERS = [
  { pos: "top-0 left-0", turn: 0, dx: -1, dy: -1 },
  { pos: "top-0 right-0", turn: 90, dx: 1, dy: -1 },
  { pos: "right-0 bottom-0", turn: 180, dx: 1, dy: 1 },
  { pos: "bottom-0 left-0", turn: 270, dx: -1, dy: 1 },
];

/** Words glide in one after the other, then the logo brackets close around "Software". CSS only. */
export function HeroHeading({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <h1
      id="hero-heading"
      className="text-[clamp(2.25rem,1.25rem+4.2vw,4.875rem)] leading-[1.14] font-semibold tracking-[-0.042em] text-balance text-ink"
    >
      {words.map((word, i) => {
        const framed = /^software/i.test(word);
        const bare = word.replace(/,$/, "");
        return (
          <Fragment key={i}>
            <span className="hero-in inline-block" style={{ "--i": i } as CSSProperties}>
              {framed ? (
                <span className="relative mx-[0.06em] inline-block px-[0.13em]">
                  {bare}
                  {CORNERS.map((c) => (
                    <span
                      key={c.turn}
                      aria-hidden="true"
                      className={`hero-corner absolute h-[0.27em] w-[0.27em] ${c.pos}`}
                      style={{ "--dx": c.dx, "--dy": c.dy } as CSSProperties}
                    >
                      <svg viewBox="0 0 40 40" className="block h-full w-full" style={{ rotate: `${c.turn}deg` }}>
                        <path
                          d="M4 36V20A16 16 0 0 1 20 4H36"
                          fill="none"
                          stroke="#6e3fd8"
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  ))}
                </span>
              ) : (
                word
              )}
              {framed && word.endsWith(",") ? "," : null}
            </span>{" "}
          </Fragment>
        );
      })}
    </h1>
  );
}
