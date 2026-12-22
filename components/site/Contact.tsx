"use client";

import { useEffect, useState } from "react";
import { person } from "@/data/site";
import DyedCloth from "./DyedCloth";

const nigeriaTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
  }).format(new Date());

export default function Contact() {
  const [time, setTime] = useState<string | null>(null);
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    setTime(nigeriaTime());
    const id = setInterval(() => setTime(nigeriaTime()), 10_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (copy === "idle") return;
    const id = setTimeout(() => setCopy("idle"), 2500);
    return () => clearTimeout(id);
  }, [copy]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  };

  return (
    <section className="contact" id="contact">
      <DyedCloth mode="dip" />
      <div className="contact-text" data-dye-line>
        <h2>Tell me what you want to build</h2>
        <a className="contact-email" href={`mailto:${person.email}`}>
          {person.email}
        </a>
        <div className="contact-row">
          <button className="button" type="button" onClick={copyEmail}>
            <span aria-live="polite">
              {copy === "copied"
                ? "Email copied"
                : copy === "failed"
                  ? "Select the address to copy it"
                  : "Copy email"}
            </span>
          </button>
          <p>
            I&apos;m flexible with time zones.
            {time && ` It's ${time} in Nigeria right now.`}
          </p>
        </div>
        <footer>
          <span>
            © {new Date().getFullYear()} {person.firstName} {person.lastName}
          </span>
          <a href={person.github}>GitHub</a>
        </footer>
      </div>
    </section>
  );
}
