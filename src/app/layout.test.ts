import { describe, expect, it } from "vitest";

import { personJsonLd, siteMetadata } from "./metadata";

describe("portfolio metadata", () => {
  it("describes the deployed portfolio and its social preview", () => {
    expect(String(siteMetadata.metadataBase)).toBe("https://vikbg.github.io/portfolio/");
    expect(siteMetadata.alternates?.canonical).toBe("/");
    expect(
      siteMetadata.openGraph && "url" in siteMetadata.openGraph
        ? siteMetadata.openGraph.url
        : undefined
    ).toBe("/");
    expect(siteMetadata.keywords).toEqual(expect.arrayContaining(["AI", "Swift"]));
    expect(
      siteMetadata.openGraph && "images" in siteMetadata.openGraph
        ? siteMetadata.openGraph.images
        : undefined
    ).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ url: "/og.png", width: 1200, height: 630 }),
      ])
    );
  });

  it("exposes Person structured data with public profiles", () => {
    expect(personJsonLd["@type"]).toBe("Person");
    expect(personJsonLd.knowsAbout).toEqual(
      expect.arrayContaining(["Artificial Intelligence", "Swift"])
    );
    expect(personJsonLd.sameAs).toEqual(expect.arrayContaining(["https://github.com/Vikbg"]));
  });
});
