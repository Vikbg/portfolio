"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { MOTION_EASE, registerMotion, revealElements } from "@/lib/motion";

type RevealOptions = {
  itemSelector?: string;
  y?: number;
  start?: string;
  stagger?: number;
};

export function useReveal(ref: RefObject<HTMLElement | null>, options: RevealOptions = {}) {
  const { itemSelector, y = 24, start = "top 86%", stagger = 0.08 } = options;

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    registerMotion();

    const items = itemSelector
      ? Array.from(root.querySelectorAll<HTMLElement>(itemSelector))
      : [root];

    if (items.length === 0) return;

    const show = () => {
      root.classList.add("is-revealed");
      revealElements(items);
    };

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: reduce)", show);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        items,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: itemSelector ? stagger : 0,
          ease: MOTION_EASE,
          scrollTrigger: {
            trigger: root,
            start,
            once: true,
          },
          onComplete: show,
        }
      );
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const allow = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (!reduce && !allow) show();

    return () => media.revert();
  }, [itemSelector, ref, stagger, start, y]);
}
