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

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/90 backdrop-blur-sm shadow-md py-2">
      <div className="container px-4 md:px-6 mx-auto flex items-center justify-between">
        <a
          href="#hero"
          className="flex items-center gap-2 shrink-0 min-h-[44px] py-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
        >
          <span className="text-lg xl:text-xl font-bold gradient-text">
            {portfolioData.profile.name}
          </span>
          <span className="hidden sm:inline-flex items-center px-2 xl:px-2.5 py-0.5 rounded-full text-[11px] xl:text-xs font-medium bg-emerald-100 text-emerald-800 whitespace-nowrap">
            <Shield className="h-3 w-3 mr-1 shrink-0" />
            {portfolioData.profile.badgeText}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center space-x-0.5 xl:space-x-1"
        >
          {portfolioData.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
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
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md text-sand-700 hover:text-emerald-700 hover:bg-sand-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-sand-200 px-4 py-3 max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {portfolioData.navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={handleLinkClick}
                  className={`min-h-[44px] flex items-center px-4 py-2.5 text-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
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
