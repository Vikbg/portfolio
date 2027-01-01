import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Hero from "./Hero";

describe("Hero", () => {
  it("keeps the headline and introduction visible", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { name: /viktor_srhk here!/i })).toBeVisible();
    expect(screen.getByText(/explore my projects and get in touch/i)).toBeVisible();
    expect(screen.getByRole("link", { name: /scroll to my projects section/i })).toBeVisible();
  });

  it("shows the final hero state when reduced motion is requested", () => {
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

    render(<Hero />);

    expect(screen.getByRole("heading", { name: /viktor_srhk here!/i })).toBeVisible();
    expect(screen.getByText(/i build web apps, ai tools/i)).toHaveStyle({ opacity: "1" });
  });
});
