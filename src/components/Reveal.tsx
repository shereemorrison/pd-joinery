import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, reducedMotion } from "../lib/motion";

type Tag = "div" | "article" | "aside" | "li";

export function Reveal({
  as = "div",
  className = "",
  children,
}: {
  as?: Tag;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const tween = gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  const TagName = as;
  return (
    <TagName ref={ref as never} className={`reveal ${className}`.trim()}>
      {children}
    </TagName>
  );
}
