import { describe, expect, it } from "vitest";

import projects from "./projects";

describe("project data", () => {
  it("provides unique nonempty titles for stable rendering", () => {
    const titles = projects.map(project => project.title.trim());

    expect(titles.every(Boolean)).toBe(true);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("keeps private projects unlinked and public repos on GitHub", () => {
    const byTitle = Object.fromEntries(projects.map(project => [project.title, project]));

    expect(byTitle.MatchDay?.href).toBeUndefined();
    expect(byTitle.Presence?.href).toBeUndefined();
    expect(byTitle["AI Guess"]?.href).toBeUndefined();
    expect(byTitle.Focus?.href).toBeUndefined();
    expect(byTitle["OpenSource-Hub"]?.href).toBe("https://github.com/Vikbg/OpenSource-Hub");
    expect(byTitle.VECTOR?.href).toBe("https://github.com/Vikbg/vector-codm-calibrator");
    expect(byTitle.vilang?.href).toBe("https://github.com/Vikbg/vilang");
    expect(byTitle["Robotic Arm Control"]?.status).toBe("Paused");
    expect(byTitle["Small Engine"]?.status).toBe("Paused");
    expect(byTitle.Portfolio?.tags).toContain("GitHub Pages");
    expect(byTitle.Portfolio?.tags).not.toContain("Vercel");
  });

  it("stores terminal output as text segments instead of HTML", () => {
    const segments = projects.flatMap(project =>
      (project.terminalOutput ?? []).flatMap(line => line.segments)
    );

    expect(segments.length).toBeGreaterThan(0);
    expect(segments.every(segment => !/<\/?[a-z][^>]*>/i.test(segment.text))).toBe(true);
  });
});
