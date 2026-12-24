"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Skills from "./Skills";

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
        I&apos;m Timilehin. I build whole web apps: the screens people tap, the
        server that answers them and the database that remembers.
      </p>
      <div className="about-more">
        <p>
          Right now I&apos;m building Tu Casa, so anyone in Nigeria can find a
          place to live and talk straight to the person renting it out. I
          write both halves of it, the site and the server.
        </p>
        <p>
          I&apos;ve been building for the web since 2022, and I like to give
          every site an idea of its own. One is a bookshop you browse by the
          spine. Another is a clothes rail that runs from quiet to loud.
        </p>
      </div>
      <Skills />
    </section>
  );
}
