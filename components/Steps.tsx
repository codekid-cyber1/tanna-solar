"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  ["You ask", "Send the form. We reply with a rough price and a date for a visit."],
  ["We visit", "Someone checks your roof, your wiring and what you run."],
  ["You decide", "You get a fixed price and a drawing of where everything goes."],
  ["We install", "Panels up, battery on the wall, changeover wired in and tested with you."],
];

/** The gold line from the film carries on here, drawn by the scroll. */
export default function Steps() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(".wire i", { [innerWidth <= 900 ? "scaleY" : "scaleX"]: 0, ease: "none", scrollTrigger: { trigger: ".wire", start: "top 80%", end: "bottom 45%", scrub: 0.4 } });
  }, { scope: root });
  return (
    <section className="night steps" ref={root}>
      <div className="in">
        <h2>From form to first night</h2>
        <ol className="wire"><i aria-hidden="true" />
          {steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
      </div>
    </section>
  );
}
