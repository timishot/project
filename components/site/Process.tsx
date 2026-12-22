"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { steps } from "@/data/site";
import { Motif, type MotifName } from "./Adire";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const tiles: MotifName[] = ["sun", "dots", "leaves", "diamonds", "rings", "chevrons", "dots", "leaves", "sun"];

const Pattern = () => (
  <>
    {tiles.map((name, i) => (
      <g key={i} transform={`translate(${(i % 3) * 100 + 50} ${Math.floor(i / 3) * 100 + 50})`}>
        <g className="tile">
          <Motif name={name} />
          <rect x="-50" y="-50" width="100" height="100" fill="none" stroke="currentColor" strokeWidth="3" />
        </g>
      </g>
    ))}
  </>
);

// The top of the dye, uneven like colour soaking up through cotton.
const DYE_EDGE = "M-10 0 Q20 -16 50 -3 T110 -6 T170 3 T230 -7 T310 -2";

/**
 * One cloth goes through all three steps the way adire is made: stitched
 * first, then dyed, then hung out. The markup is the finished cloth, so it is
 * right without any animation.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const during = (step: number, end: string) => ({
          trigger: `.process li:nth-child(${step})`,
          start: "top 80%",
          end,
          scrub: 0.6,
        });

        gsap.from(".cloth-stitches .tile", {
          opacity: 0,
          scale: 0.6,
          transformOrigin: "50% 50%",
          stagger: 0.12,
          scrollTrigger: during(1, "center 60%"),
        });
        gsap.fromTo(
          ".dye-level",
          { attr: { transform: "translate(0 330)" } },
          {
            attr: { transform: "translate(0 -45)" },
            ease: "none",
            scrollTrigger: during(2, "center 45%"),
          }
        );
        gsap
          .timeline({ scrollTrigger: during(3, "center 60%") })
          .from(".cloth-body", { rotation: -6, y: 26, svgOrigin: "150 150", ease: "none", duration: 1 })
          .from(".cloth-nail", { opacity: 0, duration: 0.2 }, 0)
          .from(".cloth-rope", { strokeDashoffset: 1, ease: "none", duration: 1 }, 0)
          .from(".cloth-peg", { y: -70, opacity: 0, stagger: 0.15, duration: 0.5 }, 0.7);
      });
    },
    { scope: root }
  );

  return (
    <section className="process" ref={root}>
      <h2>How we&apos;ll work together</h2>
      <div className="process-steps">
        <div className="process-cloth" aria-hidden="true">
          <svg viewBox="-20 -40 340 350">
            <defs>
              <clipPath id="cloth-edge">
                <rect width="300" height="300" />
              </clipPath>
              <clipPath id="dyed-part">
                <path className="dye-level" transform="translate(0 -45)" d={`${DYE_EDGE} V400 H-10 Z`} />
              </clipPath>
            </defs>
            <circle className="cloth-nail" cx="-12" cy="-28" r="5" />
            <path className="cloth-rope" pathLength="1" d="M-12 -28 Q4 -4 26 0 L274 0 Q420 -4 1400 -90" />
            <g className="cloth-body">
              <rect className="cloth-plain" width="300" height="300" />
              <g className="cloth-stitches">
                <Pattern />
              </g>
              <g clipPath="url(#cloth-edge)">
                <g className="cloth-dyed" clipPath="url(#dyed-part)">
                  <rect width="300" height="300" />
                  <Pattern />
                </g>
                <path className="dye-level cloth-wet" transform="translate(0 -45)" d={DYE_EDGE} />
              </g>
            </g>
            <rect className="cloth-peg" x="22" y="-13" width="9" height="30" rx="3" />
            <rect className="cloth-peg" x="269" y="-13" width="9" height="30" rx="3" />
          </svg>
        </div>
        <ol>
          {steps.map((step) => (
            <li key={step.name}>
              <h3>{step.name}</h3>
              <p className="step-text">{step.text}</p>
              <dl>
                <div>
                  <dt>From you</dt>
                  <dd>{step.you}</dd>
                </div>
                <div>
                  <dt>From me</dt>
                  <dd>{step.me}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
