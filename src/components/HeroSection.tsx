import { ArrowRight, Github, Linkedin, Mail, Phone, Shield } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function HeroSection() {
  const { profile } = portfolioData;

  return (
    <section
      id="hero"
      className="scroll-mt-20 pt-28 pb-20 md:pt-36 md:pb-28 bg-gradient-to-br from-emerald-50 via-sand-50 to-white"
    >
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          {/* Portrait */}
          <div className="w-full md:w-2/5 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl transition-transform duration-500 hover:scale-105 group bg-emerald-950">
              <img
                src={profile.avatar}
                alt={`${profile.name} — ${profile.headline}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </div>

          {/* Info */}
          <div className="w-full md:w-3/5 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
              <Shield className="h-4 w-4" />
              {profile.badgeText}
            </span>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3 gradient-text">
              {profile.name}
            </h1>

            <h2 className="text-xl md:text-2xl text-emerald-700 font-medium mb-6">
              {profile.headline}
            </h2>

            <p className="text-sand-600 mb-8 max-w-2xl leading-relaxed mx-auto md:mx-0">
              {profile.bio}
            </p>

            {/* Quick Contact Row */}
            <div className="flex flex-wrap gap-x-3 gap-y-1 sm:gap-5 justify-center md:justify-start mb-6 text-sm font-medium">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 min-h-[44px] py-2 px-2.5 rounded-md text-sand-700 hover:text-emerald-700 hover:bg-emerald-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 min-h-[44px] py-2 px-2.5 rounded-md text-sand-700 hover:text-emerald-700 hover:bg-emerald-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Phone className="h-4 w-4" />
                Phone
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] py-2 px-2.5 rounded-md text-sand-700 hover:text-emerald-700 hover:bg-emerald-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] py-2 px-2.5 rounded-md text-sand-700 hover:text-emerald-700 hover:bg-emerald-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-medium min-h-[44px] h-11 px-5 py-2 rounded-md shadow-sm transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                Let&apos;s Connect
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
