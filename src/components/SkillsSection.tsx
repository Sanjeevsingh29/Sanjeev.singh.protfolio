import { Code, Cpu, Layout, Shield, Terminal, Users } from "lucide-react";
import { portfolioData, SkillItem } from "@/data/portfolio";

const iconMap: Record<SkillItem["icon"], typeof Shield> = {
  Shield,
  Code,
  Layout,
  Cpu,
  Terminal,
  Users,
};

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20 py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            Technical Skills
          </h2>
          <p className="text-sand-600">
            Focused on Cybersecurity, AI-powered web engineering, and core systems programming across modern tools and platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.skills.map((skill) => {
            const Icon = iconMap[skill.icon];
            return (
              <div
                key={skill.title}
                className="bg-white rounded-lg shadow-md p-6 border border-slate-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-transparent group flex flex-col items-center text-center"
              >
                <div className="mb-4 p-3 bg-slate-100 rounded-full group-hover:bg-slate-800 transition-colors duration-300">
                  <Icon
                    className={`h-10 w-10 ${skill.colorClass} group-hover:text-white transition-colors duration-300`}
                  />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">
                  {skill.title}
                </h3>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  {skill.description}
                </p>
                <div className="flex flex-wrap justify-center gap-1.5 mt-auto">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
