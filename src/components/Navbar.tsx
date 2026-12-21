"use client";

import { useEffect, useState } from "react";
import { Menu, Shield, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Navbar() {
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = portfolioData.navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      let current = "hero";
      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/90 backdrop-blur-sm shadow-md py-2">
      <div className="container px-4 md:px-6 mx-auto flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 shrink-0">
          <span className="text-xl font-bold gradient-text">
            {portfolioData.profile.name}
          </span>
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
            <Shield className="h-3 w-3 mr-1" />
            Security &amp; AI
          </span>
        </a>

        <nav className="hidden lg:flex items-center space-x-1">
          {portfolioData.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "text-emerald-700 bg-emerald-50"
                    : "text-sand-700 hover:text-emerald-700 hover:bg-sand-50"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-md text-sand-700 hover:text-emerald-700 hover:bg-sand-50 transition-colors"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-sand-200 px-4 py-3">
          <nav className="flex flex-col space-y-1">
            {portfolioData.navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleLinkClick}
                  className={`px-4 py-2.5 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? "text-emerald-700 bg-emerald-50"
                      : "text-sand-700 hover:text-emerald-700 hover:bg-sand-50"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
