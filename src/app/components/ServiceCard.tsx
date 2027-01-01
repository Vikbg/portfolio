"use client";

import React, { useRef } from "react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { useReveal } from "./useReveal";

type ServiceCardProps = {
  name: string;
  description: string;
  priceLabel: string;
  tags: string[];
  href: string;
  serviceLabel: string;
  ctaLabel?: string;
  external?: boolean;
};

const ServiceCard: React.FC<ServiceCardProps> = ({
  name,
  description,
  priceLabel,
  tags,
  href,
  serviceLabel,
  ctaLabel = "View service",
  external = true,
}) => {
  const cardRef = useRef<HTMLElement | null>(null);
  useReveal(cardRef, { y: 26, start: "top 90%" });

  return (
    <article
      ref={cardRef}
      data-reveal
      className="motion-card m-4 flex max-w-fit flex-col items-center justify-center space-y-6 justify-self-center rounded-2xl border border-stone-900/50 px-4 py-8 text-white backdrop-blur-sm sm:space-y-10 sm:px-6 sm:py-10"
      role="region"
      aria-label={`Service: ${name}`}
    >
      <h2 className="text-2xl font-light tracking-tight sm:text-6xl">{name}</h2>
      <div className="grid grid-rows-1 items-center gap-6 text-sm opacity-80 sm:flex">
        <div className="flex items-center gap-2">
          <span>{priceLabel}</span>
        </div>
      </div>
      <div>
        {/* Tags */}
        <div className="flex flex-wrap gap-3">
          {tags.map((tag, i) => (
            <React.Fragment key={tag}>
              <span className="text-[0.6rem] tracking-wide uppercase opacity-70 sm:text-xs">
                {tag}
              </span>

              {i !== tags.length - 1 && <div className="h-4 w-px bg-white/20"></div>}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="col-start-2 grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
        <p className="max-w-lg text-sm leading-relaxed opacity-70 sm:text-lg">{description}</p>
        <div className="mt-5 flex items-center justify-center">
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="motion-btn hover:bg-accent inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white/10 px-4 py-3 text-sm backdrop-blur-sm transition-colors hover:text-(--color-card)"
            aria-label={serviceLabel}
          >
            <span>{ctaLabel}</span>
            {external && <FaArrowUpRightFromSquare aria-hidden="true" />}
          </a>
        </div>
      </div>
    </article>
  );
};

export default ServiceCard;
