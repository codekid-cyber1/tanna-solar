"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { createFilm, type Kind } from "@/lib/useFilm";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* How much scroll each stretch of film gets: [last frame, scroll length in screens].
   Slow where there is something to read, quick through the travel. */
const PACE: [number, number][] = [
  [30, 0.9], [70, 1.2], [112, 1.0], [152, 1.1], [180, 0.8], [236, 1.5],
  [251, 0.5], [258, 1.1], [290, 0.8], [324, 0.9], [364, 1.2], [400, 1.0],
];
const SCREENS = PACE.reduce((t, [, s]) => t + s, 0);

/* Screens taller than wide get the film shot for phones. */
const kindFor = (): Kind => (innerWidth / innerHeight < 0.9 ? "tall" : "wide");

/* On squarish screens only a slice of the wide film fits. This keeps the subject in it: [frame, 0 left … 1 right]. */
const FOCUS: [number, number][] = [
  [1, 0.5], [60, 0.42], [74, 0.4], [92, 0.6], [112, 0.5], [132, 0.55], [150, 0.5], [164, 0.42], [172, 0.58],
  [186, 0.62], [204, 0.42], [236, 0.62], [250, 0.5], [264, 0.45], [286, 0.52], [300, 0.5], [320, 0.6], [340, 0.42], [364, 0.44], [400, 0.55],
];
const focusAt = (f: number) => {
  for (let i = 1; i < FOCUS.length; i++) {
    const [a, x] = FOCUS[i - 1], [b, y] = FOCUS[i];
    if (f <= b) return x + ((y - x) * (f - a)) / (b - a);
  }
  return 0.5;
};

/* Words over the film: visible between `from` and `to`. `still` is the frame shown for reduced motion. */
const SCENES = [
  { from: -99, to: 30, still: 22 },
  { from: 42, to: 74, still: 60 },
  { from: 114, to: 150, still: 142 },
  { from: 180, to: 226, still: 188 },
  { from: 250.5, to: 259, still: 255 },
  { from: 372, to: 999, still: 364 },
];

export default function Film() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(0);
  const [failed, setFailed] = useState(false);

  useGSAP(() => {
    let kind = kindFor();
    let film = createFilm(canvas.current!, kind, setLoaded);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words = gsap.utils.toArray<HTMLElement>(".scene", root.current);
    const nav = document.querySelector<HTMLElement>(".nav");
    const head = { f: 1 };

    const paint = () => {
      let f = head.f;
      if (calm) f = SCENES.reduce((s, c) => (f >= c.from ? c.still : s), SCENES[0].still); // cut between stills, no camera moves
      film.show(f, kind === "tall" ? 0.5 : focusAt(f));
      words.forEach((el, i) => {
        const { from, to } = SCENES[i];
        const fade = i === 4 ? 1.2 : 6;
        const o = Math.max(0, Math.min(1, (head.f - from) / fade, (to - head.f) / fade));
        el.style.opacity = String(o);
        el.style.visibility = o ? "visible" : "hidden";
        el.style.transform = calm ? "" : `translateY(${(head.f < (from + to) / 2 ? 1 : -1) * (1 - o) * 28}px)`;
      });
      nav?.classList.toggle("on-gold", head.f > 242.5 && head.f < 259);
    };

    const tl = gsap.timeline({
      defaults: { ease: "none" }, onUpdate: paint,
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: calm ? true : 0.5 },
    });
    PACE.forEach(([f, s]) => tl.to(head, { f, duration: s }));

    // once the film has scrolled away, the menu gets a solid background
    const onScroll = () => nav?.classList.toggle("solid", root.current!.getBoundingClientRect().bottom < 72);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const start = () => { film.resize(); film.load().then(paint).catch(() => setFailed(true)); paint(); };
    const onResize = () => {
      const next = kindFor();
      if (next === kind) return film.resize();
      film.destroy(); // the phone was turned: swap films
      kind = next;
      film = createFilm(canvas.current!, kind, setLoaded);
      start();
    };
    addEventListener("resize", onResize);
    start();
    return () => { removeEventListener("resize", onResize); removeEventListener("scroll", onScroll); film.destroy(); };
  }, { scope: root });

  const ready = loaded >= 1 || failed;
  return (
    <section ref={root} className="film" id="top" style={{ height: `${(SCREENS + 1) * 100}vh` }} aria-label="How Tanná works">
      <div className="stage">
        <canvas ref={canvas} role="img" aria-label="The sun rises over solar panels. A gold line of light runs from the panels to a battery, then on to a modern house, which lights up on a dark street." />
        <div className={`load ${ready ? "done" : ""}`} aria-hidden="true"><i style={{ transform: `scaleX(${loaded})` }} /></div>

        <div className="scene s1"><h1>Light that stays.</h1><p>Solar and battery systems for Nigerian homes and businesses.</p>
          <div className="row"><a className="btn" href="#quote">Get a quote</a><a className="btn line" href="#size">Work out your size</a></div></div>
        <div className="scene s2"><h2>The sun is on your roof all day.</h2><p>Panels turn it into power you own.</p></div>
        <div className="scene s3"><h2>Then night comes.</h2><p>What you don’t use by day goes straight into the battery.</p></div>
        <div className="scene s4"><h2>Nothing to hide.</h2><p>Sixteen lithium cells, a board that watches every one of them, and a case that opens for service.</p></div>
        <div className="scene s5"><h2>This is your afternoon.</h2><p>You’ll be using it at midnight.</p></div>
        <div className="scene s6"><h2>The street is dark. You didn’t notice.</h2>
          <div className="row"><a className="btn" href="#quote">Get a quote</a></div></div>
      </div>
    </section>
  );
}
