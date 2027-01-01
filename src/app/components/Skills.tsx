"use client";

import { useRef } from "react";
import { useReveal } from "./useReveal";

const skills = ["Python", "TypeScript", "C#", "Rust", "C/C++", "Swift"];

const Skills = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  useReveal(sectionRef, { itemSelector: "[data-reveal-item]", y: 18, stagger: 0.07 });

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="flex items-center justify-center px-8 py-16 text-white"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-3xl text-center">
        <h2
          id="skills-heading"
          data-reveal-item
          className="mb-8 text-3xl font-light tracking-wide sm:text-5xl"
        >
          Skills
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {skills.map(skill => (
            <li
              key={skill}
              data-reveal-item
              className="skill-pill rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm tracking-wide text-gray-200 sm:text-base"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
