import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Skills from "./Skills";

describe("Skills", () => {
  it("lists the portfolio skills", () => {
    render(<Skills />);

    expect(screen.getByRole("heading", { name: "Skills" })).toBeVisible();
    expect(screen.getByText("TypeScript")).toBeVisible();
    expect(screen.getByText("Rust")).toBeVisible();
  });

  it("keeps skills visible when reduced motion is requested", () => {
    vi.mocked(window.matchMedia).mockImplementation(query => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(<Skills />);

    expect(screen.getByRole("heading", { name: "Skills" })).toHaveStyle({ opacity: "1" });
    expect(screen.getByText("Python")).toHaveStyle({ opacity: "1" });
  });
});
