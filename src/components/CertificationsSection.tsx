import { Award } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 py-20 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="container px-4 md:px-6 mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-navy-900 mb-12">
          Certifications
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {portfolioData.certifications.map((cert) => (
            <div
              key={`${cert.title}-${cert.issuer}`}
              className="bg-white rounded-lg shadow-md overflow-hidden border border-slate-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group flex flex-col"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-bold text-base text-navy-900 mb-1 group-hover:text-emerald-700 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-500 mb-3">
                  {cert.date ? `${cert.issuer} · ${cert.date}` : cert.issuer}
                </p>

                <div className="mt-auto pt-2 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                    <Award className="h-3.5 w-3.5" />
                    {cert.date === "Ongoing" ? "In Progress" : "Certified"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
