import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerMotion() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export const MOTION_EASE = "power3.out";

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function canUseHoverMotion() {
  return (
    !prefersReducedMotion() &&
    window.matchMedia("(pointer: fine)").matches &&
    window.matchMedia("(hover: hover)").matches
  );
}

export function revealElements(elements: HTMLElement[]) {
  elements.forEach(element => {
    element.classList.add("is-revealed");
    gsap.set(element, { opacity: 1, clearProps: "transform" });
  });
}
