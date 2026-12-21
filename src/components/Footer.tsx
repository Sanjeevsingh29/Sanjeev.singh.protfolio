"use client";

import {
  ArrowUp,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Shield,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { profile } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 bg-gradient-to-b from-sand-50 to-sand-100 border-t border-sand-200">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center text-center mb-10">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 mb-6 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <ArrowUp className="h-5 w-5 text-emerald-700 group-hover:animate-bounce" />
          </button>

          <h3 className="text-2xl font-bold gradient-text mb-2">
            {profile.name}
          </h3>

          <p className="text-sm text-sand-600 flex flex-wrap items-center justify-center gap-2">
            <span>Cybersecurity &amp; Blockchain</span>
            <span>·</span>
            <span>Entrepreneur</span>
            <span>·</span>
            <span>AI Developer</span>
            <span>·</span>
            <span>Full-Stack</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
              <Shield className="h-3.5 w-3.5" />
              LPU B.Tech CSE
            </span>
          </p>
        </div>

        <div className="pt-6 border-t border-sand-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-sand-600">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2.5 rounded-full text-sand-600 hover:text-emerald-700 hover:bg-white hover:scale-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              aria-label="Phone"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2.5 rounded-full text-sand-600 hover:text-emerald-700 hover:bg-white hover:scale-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <Phone className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2.5 rounded-full text-sand-600 hover:text-emerald-700 hover:bg-white hover:scale-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2.5 rounded-full text-sand-600 hover:text-emerald-700 hover:bg-white hover:scale-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={profile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2.5 rounded-full text-sand-600 hover:text-emerald-700 hover:bg-white hover:scale-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={profile.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2.5 rounded-full text-sand-600 hover:text-emerald-700 hover:bg-white hover:scale-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
