"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Magnetic from "./Magnetic";
import ScrollToButton from "./ScrollToButton";
import { MOTION_EASE, registerMotion } from "@/lib/motion";

const TITLE_WORDS = ["VIKTOR_SRHK", "here!"];
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const Hero = () => {
  const rootRef = useRef<HTMLElement | null>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    registerMotion();

    const words = root.querySelectorAll<HTMLElement>(".hero-title-word");
    const copy = root.querySelectorAll<HTMLElement>("[data-hero-copy]");
    const cta = root.querySelector<HTMLElement>("[data-hero-cta]");
    const orbs = root.querySelectorAll<HTMLElement>(".hero-orb");

    const showFinal = () => {
      gsap.set(words, { yPercent: 0, clearProps: "transform" });
      gsap.set(copy, { opacity: 1, y: 0, clearProps: "transform" });
      if (cta) gsap.set(cta, { opacity: 1, y: 0 });
      root.classList.add("hero-ready");
    };

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: reduce)", showFinal);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        defaults: { ease: MOTION_EASE },
        onComplete: () => {
          gsap.set(words, { clearProps: "transform" });
          gsap.set(copy, { clearProps: "transform" });
          root.classList.add("hero-ready");
        },
      });

      timeline
        .fromTo(
          orbs,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 1.2, stagger: 0.12 }
        )
        .fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.1 }, "-=0.85")
        .fromTo(
          copy,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 },
          "-=0.45"
        )
        .fromTo(cta, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.55 }, "-=0.25");

      gsap.to(orbs, {
        xPercent: index => (index === 0 ? 8 : -10),
        yPercent: index => (index === 0 ? -6 : 8),
        duration: 14,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
      });

      if (cta) {
        gsap.to(cta, {
          y: 6,
          duration: 1.35,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: 1.4,
        });
      }
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const allow = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (!reduce && !allow) showFinal();

    return () => media.revert();
  }, []);

  return (
    <header
      ref={rootRef}
      id="hero"
      className="relative flex h-screen w-full flex-col items-center overflow-hidden p-8 text-white"
      role="banner"
    >
      <div className="hero-atmosphere pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="hero-orb hero-orb-a" />
        <div className="hero-orb hero-orb-b" />
        <div className="hero-grid" />
      </div>

      <div className="absolute top-[30%] max-sm:text-center md:left-[25%] lg:left-1/2 lg:-translate-x-1/2">
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-6xl">
          {TITLE_WORDS.map((word, index) => (
            <React.Fragment key={word}>
              <span className="inline-block overflow-hidden align-bottom">
                <span className="hero-title-word inline-block">{word}</span>
              </span>
              {index < TITLE_WORDS.length - 1 ? " " : null}
            </React.Fragment>
          ))}
        </h1>

        <p data-hero-copy className="mt-2 max-w-md text-sm sm:text-base lg:text-lg">
          I am glad to have you here. Explore my projects and get in touch!
        </p>
        <p data-hero-copy className="mt-3 max-w-md text-sm font-light text-gray-300 sm:text-base">
          I build web apps, AI tools, and low-level systems in TypeScript, Rust, Swift, and C/C++.
        </p>
      </div>

      {/* Anchor link ensures the section is discoverable by crawlers and works without JS.
          onClick enables smooth scroll when JS is available. */}
      <nav aria-label="Primary actions" className="mt-auto mb-8">
        <Magnetic>
          <ScrollToButton
            targetId="projects"
            className="hero-scroll-btn inline-flex -translate-y-8 items-center justify-center rounded-full bg-white/10 p-3 hover:bg-white/20 focus:ring-2 focus:ring-white focus:outline-none sm:-translate-y-5"
            ariaLabel="Scroll to My Projects section"
          >
            <span className="sr-only">My Projects</span>
            <span data-hero-cta className="inline-flex">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M6 9l6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </ScrollToButton>
        </Magnetic>
      </nav>
    </header>
  );
};

export default Hero;
