"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".about-text", { type: "words" });
        // Words soak up colour as they are read.
        gsap.fromTo(
          split.words,
          { color: "#a9b6dc" },
          {
            color: "#16206b",
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-text",
              start: "top 78%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section className="about" id="about" ref={root}>
      <h2 className="sr-only">About me</h2>
      <p className="about-text">
        I like the whole job, from the first sketch of a screen to the Python
        that answers it. Right now I&apos;m building Tu Casa, so students can
        find a place to live near campus and talk straight to the person
        renting it.
      </p>
      <dl className="about-tools">
        <div>
          <dt>What you see</dt>
          <dd>React, Next.js, TypeScript, JavaScript</dd>
        </div>
        <div>
          <dt>What runs behind it</dt>
          <dd>Python, Django</dd>
        </div>
        <div>
          <dt>Where I work</dt>
          <dd>Nigeria, with clients in any time zone</dd>
        </div>
      </dl>
    </section>
  );
}
