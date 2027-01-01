"use client";

import React, { useRef, useSyncExternalStore } from "react";
import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";
import { useReveal } from "./useReveal";

const socialLinks = [
  { label: "X", href: "https://x.com/viktor_srhk", icon: <FaTwitter /> },
  { label: "GitHub", href: "https://github.com/Vikbg", icon: <FaGithub /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/viktor_srhk", icon: <FaLinkedin /> },
];

const subscribeToYear = () => () => undefined;
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => new Date().getFullYear();

const Footer = () => {
  const year = useSyncExternalStore(subscribeToYear, getClientYear, getServerYear);
  const footerRef = useRef<HTMLElement | null>(null);
  useReveal(footerRef, { itemSelector: "[data-reveal-item]", y: 18, stagger: 0.1 });

  return (
    <footer
      ref={footerRef}
      className="from-accent/25 via-accent/15 to-bg mt-16 flex h-150 items-end bg-linear-to-t text-(--color-card) md:h-100"
    >
      <div className="footer-reveal mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-12 md:grid-cols-3">
        {/* About */}
        <div data-reveal-item className="space-y-4">
          <h3 className="text-base font-semibold tracking-wide md:text-xl">VIKTOR_SRHK</h3>
          <p className="text-xs leading-relaxed opacity-80 md:text-sm">
            Independent developer building thoughtful software across web, backend, robotics, and
            developer tools.
          </p>
        </div>

        {/* Quick Links */}
        <div data-reveal-item className="space-y-4">
          <h3 className="text-base font-semibold tracking-wide md:text-xl">Fast Links</h3>
          <ul className="space-y-2 text-xs opacity-80 md:text-sm">
            <li>
              <a href="#projects" className="hover:text-accent transition-colors">
                Projects
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-accent transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-accent transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-accent transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social + Location */}
        <div data-reveal-item className="space-y-4">
          <h3 className="text-base font-semibold tracking-wide md:text-xl">Follow Me</h3>
          <div className="flex gap-4">
            {socialLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-btn hover:bg-accent flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-lg backdrop-blur-sm transition-colors hover:text-(--color-card)"
                aria-label={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs opacity-70 md:text-sm">France</p>
          <p className="mt-2 text-[0.65rem] opacity-50 md:text-xs">
            © {year} VIKTOR_SRHK. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
