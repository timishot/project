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
          <p>
            Software engineer in Nigeria. I build web apps with React, Next.js
            and Django.
          </p>
          <a className="button" href="#work">
            See my work
          </a>
        </div>
      </div>
    </section>
  );
}
