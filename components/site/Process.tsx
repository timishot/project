"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { steps } from "@/data/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // One thread is drawn through all three steps.
        gsap.from(".process-thread", {
          scaleX: 0,
          scaleY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".process-steps",
            start: "top 80%",
            end: "bottom 65%",
            scrub: true,
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="process" ref={root}>
      <h2>How we&apos;ll work together</h2>
      <div className="process-steps">
        <span className="process-thread" aria-hidden="true" />
        <ol>
          {steps.map((step) => (
            <li key={step.name}>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
