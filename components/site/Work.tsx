"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "@/data/site";
import { scroll } from "@/lib/scroll";
import HangingCloth from "./HangingCloth";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PAPER = "#e6ecf8";

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current!;
      const track = section.querySelector<HTMLElement>(".work-track")!;
      const items = gsap.utils.toArray<HTMLElement>(".work-item", section);
      const mm = gsap.matchMedia();

      // Wide screens: the line is pulled sideways past you.
      mm.add(
        "(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
        () => {
          const distance = () => track.scrollWidth - window.innerWidth;
          // The page takes the colour of whichever project has reached the middle.
          const paint = (progress: number) => {
            const middle = progress * distance() + window.innerWidth * 0.62;
            const current = items.findLastIndex((item) => item.offsetLeft < middle);
            section.style.backgroundColor =
              progress > 0 && current >= 0 ? projects[current].tint : PAPER;
          };
          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: ".work-pin",
              pin: true,
              scrub: true,
              start: "top top",
              end: () => `+=${distance()}`,
              invalidateOnRefresh: true,
              onUpdate: (self) => paint(self.progress),
            },
          });

          // Tabbing to a project off screen brings it into view.
          const onFocus = (e: FocusEvent) => {
            const target = e.target as HTMLElement;
            const item = target.closest<HTMLElement>(".work-item");
            const st = tween.scrollTrigger;
            if (!item || !st || !target.matches(":focus-visible")) return;
            const x = item.offsetLeft - (window.innerWidth - item.offsetWidth) / 2;
            const top = st.start + gsap.utils.clamp(0, distance(), x);
            if (scroll.lenis) scroll.lenis.scrollTo(top);
            else window.scrollTo({ top });
          };
          section.addEventListener("focusin", onFocus);
          return () => {
            section.removeEventListener("focusin", onFocus);
            section.style.backgroundColor = "";
          };
        }
      );

      // Small screens: projects stack, and the page still takes their colour.
      mm.add("(max-width: 899px), (max-height: 619px)", () => {
        items.forEach((item, i) => {
          const paint = (color: string) => () => {
            section.style.backgroundColor = color;
          };
          ScrollTrigger.create({
            trigger: item,
            start: "top 60%",
            end: "bottom 60%",
            onEnter: paint(projects[i].tint),
            onEnterBack: paint(projects[i].tint),
            onLeaveBack: i === 0 ? paint(PAPER) : undefined,
          });
        });
        return () => {
          section.style.backgroundColor = "";
        };
      });
    },
    { scope: root }
  );

  return (
    <section className="work" id="work" ref={root}>
      <div className="work-pin">
        <div className="work-track">
          <div className="work-intro">
            <h2>Seven things I&apos;ve built, hung out to dry</h2>
          </div>
          {projects.map((project, i) => (
            <article className="work-item" key={project.name}>
              <svg className="rope" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 1 Q5 6 9 8 L91 8 Q95 6 100 1" vectorEffect="non-scaling-stroke" />
              </svg>
              <HangingCloth src={project.image} alt={project.imageAlt} index={i} />
              <div className="work-info">
                <h3>{project.name}</h3>
                <div>
                  <p>{project.summary}</p>
                  {project.builtWith && <p>Built with {project.builtWith}.</p>}
                  {project.link && (
                    <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
                      Visit {project.name}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
