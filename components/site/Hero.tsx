import { person } from "@/data/site";
import DyedCloth from "./DyedCloth";

const Letters = ({ text, from }: { text: string; from: number }) => (
  <span className="hero-line">
    {text.split("").map((letter, i) => (
      <span key={i} style={{ "--i": from + i } as React.CSSProperties}>
        {letter}
      </span>
    ))}
  </span>
);

export default function Hero() {
  const { firstName, lastName } = person;
  return (
    <section className="hero" id="top">
      <DyedCloth mode="lift" />
      <div className="hero-text" data-dye-line>
        <h1>
          <span className="sr-only">{`${firstName} ${lastName}`}</span>
          <span aria-hidden="true">
            <Letters text={firstName} from={0} />
            <Letters text={lastName} from={4} />
          </span>
        </h1>
        <div className="hero-foot">
          <div className="hero-intro">
            <p className="hero-lead">
              I turn ideas into working web apps, from the first sketch to the
              live site.
            </p>
            <p>
              I&apos;m a software engineer in Nigeria. So far I&apos;ve built a
              site where people rent homes, the back office where a ship agency
              makes its invoices, and a night out you can scroll hour by hour.
              I work in React, Next.js and NestJS.
            </p>
          </div>
          <div className="hero-links">
            <a className="button" href="#work">
              See my work
            </a>
            <a className="text-link" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
