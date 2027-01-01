import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Footer from "./Footer";

describe("Footer", () => {
  it("shows the current calendar year after mounting", async () => {
    render(<Footer />);

    expect(
      await screen.findByText(new RegExp(`© ${new Date().getFullYear()} VIKTOR_SRHK`))
    ).toBeVisible();
  });
});
