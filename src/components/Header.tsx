"use client";

/**
 * Header Component
 * Fixed navigation bar with arcade-style branding and navigation
 * Features mobile hamburger menu and smooth scroll navigation
 */

import { useState } from "react";
import { SnowflakeLogo } from "./ui/SnowflakeLogo";

export function Header() {
  // State for mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Navigation links matching page sections
  const navLinks = [
    { href: "#activities", label: "PLAY" },
    { href: "#pricing", label: "PRICES" },
    { href: "#gallery", label: "GALLERY" },
    { href: "#about", label: "ABOUT" },
    { href: "#contact", label: "CONTACT" },
  ];

  return (
    <header
      className="
        fixed top-0 left-0 right-0 z-50
        bg-[var(--dark-blue)]
        border-b-4 border-[var(--bright-orange)]
        shadow-[0_4px_0_var(--burnt-orange)]
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo / Brand Name */}
          <a
            href="#"
            className="
              flex items-center gap-2
              font-[family-name:var(--font-press-start)]
              text-[10px] md:text-sm
              text-[var(--arcade-white)]
              neon-orange
              hover:animate-flicker
            "
          >
            <SnowflakeLogo size="sm" />
            <span>CHILL OUT ARCADE</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="
                  font-[family-name:var(--font-press-start)]
                  text-[10px]
                  text-[var(--arcade-white)]
                  hover:text-[var(--bright-orange)]
                  transition-colors
                  relative
                  after:content-['']
                  after:absolute
                  after:bottom-0
                  after:left-0
                  after:w-0
                  after:h-[2px]
                  after:bg-[var(--bright-orange)]
                  after:transition-all
                  hover:after:w-full
                "
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="
              md:hidden
              text-[var(--bright-orange)]
              p-2
              arcade-btn
              bg-[var(--steel-blue)]
            "
            aria-label="Toggle menu"
          >
            <span className="font-[family-name:var(--font-press-start)] text-[8px]">
              {isMenuOpen ? "X" : "MENU"}
            </span>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <nav
            className="
              md:hidden
              py-4
              border-t-2 border-[var(--steel-blue)]
            "
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="
                    font-[family-name:var(--font-press-start)]
                    text-[10px]
                    text-[var(--arcade-white)]
                    hover:text-[var(--bright-orange)]
                    py-2
                    text-center
                  "
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
