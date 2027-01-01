import type { Metadata } from "next";

const title = "Viktor - Full Stack Developer";
const description =
  "Portfolio showcasing full stack development projects in Node.js, Rust, C++, Swift, AI, and web technologies.";
const socialImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Viktor_SRHK portfolio preview",
};

export const siteMetadata: Metadata = {
  metadataBase: new URL("https://vikbg.github.io/portfolio/"),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "developer",
    "portfolio",
    "full stack",
    "Node.js",
    "React",
    "TypeScript",
    "AI",
    "Swift",
  ],
  authors: [{ name: "Viktor" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title,
    description,
    siteName: "Viktor Portfolio",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Portfolio showcasing full stack development projects.",
    images: [socialImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Viktor",
  alternateName: "VIKTOR_SRHK",
  url: "https://vikbg.github.io/portfolio/",
  email: "mailto:viktorsrhk@gmail.com",
  jobTitle: "Developer",
  address: {
    "@type": "PostalAddress",
    addressCountry: "FR",
  },
  knowsAbout: [
    "Python",
    "TypeScript",
    "C#",
    "Rust",
    "C",
    "C++",
    "Swift",
    "Artificial Intelligence",
  ],
  sameAs: [
    "https://github.com/Vikbg",
    "https://x.com/viktor_srhk",
    "https://www.linkedin.com/in/viktor_srhk",
  ],
};
