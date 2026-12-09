import { useLayoutEffect, useRef } from "react";
import { gsap, reducedMotion } from "../lib/motion";

export function Progress() {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const bar = ref.current;
    if (!bar || reducedMotion()) return;
    const tween = gsap.to(bar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        start: 0,
        end: "max",
        scrub: 0,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div className="progress" aria-hidden="true">
      <span ref={ref} id="progress" />
    </div>
  );
}

function HeroStair() {
  const ref = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const strokes = [...root.querySelectorAll<SVGGeometryElement>(".draw-stroke")];
    strokes.forEach((el) => {
      if (typeof el.getTotalLength !== "function") return;
      const length = el.getTotalLength();
      el.style.strokeDasharray = String(length);
      el.style.strokeDashoffset = reducedMotion() ? "0" : String(length);
    });
    if (reducedMotion()) return;
    const tween = gsap.to(strokes, {
      strokeDashoffset: 0,
      duration: 1.5,
      stagger: 0.03,
      ease: "power2.inOut",
      delay: 0.15,
    });
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <svg
      ref={ref}
      className="hero-stair"
      viewBox="0 0 560 660"
      role="img"
      aria-label="Line drawing of a straight staircase"
    >
      <line className="draw-stroke faint" x1="16" y1="620" x2="540" y2="620" />
      <rect className="draw-stroke" x="18" y="468" width="28" height="152" />
      <path
        className="draw-stroke"
        d="M46 560 H90 V524 H134 V488 H178 V452 H222 V416 H266 V380 H310 V344 H354 V308 H398 V272 H442 V236 H486 V200"
      />
      <path className="draw-stroke" d="M30 500 L500 108" />
      <rect className="draw-stroke" x="486" y="72" width="28" height="168" />
      <g strokeWidth="1.6">
        <line className="draw-stroke" x1="90" y1="524" x2="90" y2="446" />
        <line className="draw-stroke" x1="134" y1="488" x2="134" y2="410" />
        <line className="draw-stroke" x1="178" y1="452" x2="178" y2="374" />
        <line className="draw-stroke" x1="222" y1="416" x2="222" y2="338" />
        <line className="draw-stroke" x1="266" y1="380" x2="266" y2="302" />
        <line className="draw-stroke" x1="310" y1="344" x2="310" y2="266" />
        <line className="draw-stroke" x1="354" y1="308" x2="354" y2="230" />
        <line className="draw-stroke" x1="398" y1="272" x2="398" y2="194" />
        <line className="draw-stroke" x1="442" y1="236" x2="442" y2="158" />
      </g>
    </svg>
  );
}

export function Hero() {
  const copy = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = copy.current;
    if (!root || reducedMotion()) return;
    const tween = gsap.from(root.querySelectorAll(".rise"), {
      y: 16,
      duration: 0.7,
      stagger: 0.06,
      ease: "power3.out",
    });
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy" ref={copy}>
          <p className="kicker rise">Joiner · 20 years' experience</p>
          <h1 id="hero-title">
            <span className="rise">Made to</span>
            <span className="em rise">measure.</span>
          </h1>
          <p className="lede rise">
            Paul Davies makes and fits stairs, windows, fire surrounds, floors, doors and skirting,
            set out for the house rather than taken off the shelf.
          </p>
          <div className="hero-actions rise">
            <a className="btn btn-oak" href="#estimate">
              Work out a guide price
            </a>
            <a className="btn btn-ghost" href="#about">
              About Paul
            </a>
          </div>
        </div>
        <figure className="hero-art">
          <HeroStair />
          <figcaption>Set out, made, then fitted</figcaption>
        </figure>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <p>Staircases · Windows · Fire surrounds · Floors · Doors · Linings · Skirting · Handrails ·&nbsp;</p>
          <p>Staircases · Windows · Fire surrounds · Floors · Doors · Linings · Skirting · Handrails ·&nbsp;</p>
        </div>
      </div>
    </section>
  );
}
