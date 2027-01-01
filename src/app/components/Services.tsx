import React from "react";

import ServiceCard from "./ServiceCard";

const Services = () => {
  const servicesSection = [
    {
      title: "Automation Scripts",
      description:
        "A custom script that removes repetitive manual work, such as organizing files, processing data, or connecting everyday tools. You receive the script, setup instructions, and a tested example for your workflow.",
      priceLabel: "Starting at $10",
      tags: ["automation", "scripting", "productivity", "custom workflow"],
      label: "View service: Automation Scripts",
      href: "https://fiverr.com/viktor_srhk/gig/automatisation_scripts/",
      ctaLabel: "View service",
      external: true,
    },
    {
      title: "Landing Page",
      description:
        "A responsive custom landing page that presents your business, product, or event clearly. You receive the page, mobile-friendly styling, and deployment-ready source code.",
      priceLabel: "Starting at $75",
      tags: ["landing page", "responsive", "custom design", "deployment ready"],
      label: "View service: Landing Page",
      href: "https://fiverr.com/viktor_srhk/gig/landing_page/",
      ctaLabel: "View service",
      external: true,
    },
    {
      title: "Math & Science Tutoring",
      description:
        "Private tutoring in mathematics and science for high school students. Sessions focus on clear explanations, worked examples, and practice problems tailored to the student's current coursework.",
      priceLabel: "Contact for availability",
      tags: ["mathematics", "science", "tutoring", "high school"],
      label: "Contact about math and science tutoring",
      href: "#contact",
      ctaLabel: "Get in touch",
      external: false,
    },
  ];

  return (
    <section
      id="services"
      className="grid grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2"
    >
      {servicesSection.map(section => (
        <ServiceCard
          key={section.title}
          name={section.title}
          description={section.description}
          priceLabel={section.priceLabel}
          tags={section.tags}
          href={section.href}
          serviceLabel={section.label}
          ctaLabel={section.ctaLabel}
          external={section.external}
        />
      ))}
    </section>
  );
};

export default Services;
