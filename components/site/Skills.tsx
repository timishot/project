"use client";

import { useRef } from "react";
import { skills } from "@/data/site";
import { scroll } from "@/lib/scroll";
import { AdireStrip } from "./Adire";

/** Three folded cloths that stack into a pile as you scroll. The stacking is plain CSS. */
export default function Skills() {
  const pile = useRef<HTMLDivElement>(null);

  // A cloth lower in the pile can be covered by the next one, so tabbing to a
  // link inside it scrolls back to where that cloth lies open.
  const onFocus = (e: React.FocusEvent) => {
    const target = e.target as HTMLElement;
    if (!target.matches(":focus-visible")) return;
    const folds = Array.from(pile.current!.children) as HTMLElement[];
    const index = folds.findIndex((fold) => fold.contains(target));
    const before = folds.slice(0, index).reduce((sum, fold) => sum + fold.offsetHeight, 0);
    const stuckAt = parseFloat(getComputedStyle(folds[index]).top) || 0;
    const top = pile.current!.getBoundingClientRect().top + window.scrollY + before - stuckAt;
    if (scroll.lenis) scroll.lenis.scrollTo(top);
    else window.scrollTo({ top });
  };

  return (
    <div className="pile" ref={pile} onFocus={onFocus}>
      {skills.map((skill, i) => (
        <article className={`fold fold-${i + 1}`} key={skill.name} style={{ "--i": i } as React.CSSProperties}>
          <div className="fold-text">
            <h3>{skill.name}</h3>
            <p className="fold-lead">{skill.text}</p>
            {skill.tools && <p className="fold-tools">{skill.tools}</p>}
            <p className="fold-links">
              {skill.links.map((link) => (
                <a
                  className="text-link"
                  key={link.href}
                  href={link.href}
                  {...(link.href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" })}
                >
                  {link.label}
                </a>
              ))}
            </p>
          </div>
          <AdireStrip id={`fold-${i + 1}`} pair={skill.pattern} />
        </article>
      ))}
    </div>
  );
}
