import { ExternalLink, Github } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20 py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            Projects
          </h2>
          <p className="text-sand-600">
            Showcasing my work in AI-driven healthcare analytics, cybersecurity threat detection, event booking, and travel planning platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {portfolioData.projects.map((project) => (
            <article
              key={project.title}
              className="bg-white rounded-lg shadow-md overflow-hidden border border-slate-200 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 group flex flex-col"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  {project.status && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-600 text-white shadow">
                      {project.status}
                    </span>
                  )}
                  {project.date && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/90 text-slate-800 shadow">
                      {project.date}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 text-sm mb-3 leading-relaxed">
                  {project.description}
                </p>

                <ul className="space-y-1.5 text-xs text-slate-600 mb-4 list-disc list-inside">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] py-2 px-2 -ml-2 rounded-md text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    <Github className="h-4 w-4 shrink-0" />
                    GitHub Repository
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="inline-flex items-center gap-1.5 min-h-[44px] py-2 px-2 rounded-md text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                    >
                      <ExternalLink className="h-4 w-4 shrink-0" />
                      Live Project
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
