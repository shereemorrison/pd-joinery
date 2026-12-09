import { useLayoutEffect, useRef } from "react";
import { gsap, reducedMotion } from "../lib/motion";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    title: "Measure",
    copy: "The opening, the walls that are not square, and the way the new work has to meet the old. It is drawn from the house, not from a guess.",
  },
  {
    title: "Set out",
    copy: "Proportions, joints and the line of a moulding are set out before anything is cut for good.",
  },
  {
    title: "Make",
    copy: "Jointed, dry-fitted and checked before it leaves the workshop.",
  },
  {
    title: "Fit",
    copy: "Scribed to the plaster and the floor, so the piece sits in the room as if it had always been there.",
  },
];

export function Process() {
  const line = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const bar = line.current;
    const steps = list.current;
    if (!bar || !steps || reducedMotion()) {
      if (bar) bar.style.transform = "scaleY(1)";
      return;
    }
    const tween = gsap.to(bar, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: steps,
        start: "top 70%",
        end: "bottom 65%",
        scrub: 0.6,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section aria-labelledby="process-title">
      <div className="wrap">
        <p className="section-kicker">From the first visit</p>
        <h2 id="process-title">How a job actually goes.</h2>
        <div className="process">
          <div className="process-line" aria-hidden="true">
            <span ref={line} />
          </div>
          <ol ref={list}>
            {STEPS.map((step) => (
              <Reveal as="li" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
