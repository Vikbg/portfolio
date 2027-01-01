const skills = ["Python", "TypeScript", "C#", "Rust", "C/C++", "Swift"];

const Skills = () => {
  return (
    <section
      id="skills"
      className="flex items-center justify-center px-8 py-16 text-white"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-3xl text-center">
        <h2 id="skills-heading" className="mb-8 text-3xl font-light tracking-wide sm:text-5xl">
          Skills
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {skills.map(skill => (
            <li
              key={skill}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm tracking-wide text-gray-200 sm:text-base"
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
