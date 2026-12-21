import { AchievementsSection } from "@/components/AchievementsSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { EntrepreneurshipSection } from "@/components/EntrepreneurshipSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { InternshipsSection } from "@/components/InternshipsSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { UniversitySection } from "@/components/UniversitySection";
import { portfolioData } from "@/data/portfolio";

export default function Home() {
  const { profile, siteUrl, university, juniorCollege, entrepreneurship } =
    portfolioData;

  const sameAsLinks = Array.from(
    new Set([
      profile.linkedinUrl,
      profile.githubUrl,
      "https://github.com/Sanjeevsingh29",
      profile.instagramUrl,
      profile.facebookUrl,
    ])
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${profile.name} — Official Portfolio`,
        inLanguage: "en-IN",
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: profile.name,
        url: siteUrl,
        image: `${siteUrl}${profile.avatar}`,
        email: profile.email,
        jobTitle: profile.headline,
        description: profile.bio,
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: university.name,
          url: university.websiteUrl,
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: university.name,
          },
          {
            "@type": "EducationalOrganization",
            name: juniorCollege.name,
          },
        ],
        worksFor: entrepreneurship.ventures.map((venture) => ({
          "@type": "Organization",
          name: venture.name,
          ...(venture.websiteUrl ? { url: venture.websiteUrl } : {}),
        })),
        knowsAbout: [
          "Cybersecurity",
          "Blockchain",
          "Digital Forensics",
          "Penetration Testing",
          "Artificial Intelligence",
          "Full-Stack Web Development",
          "Site Reliability Engineering",
        ],
        sameAs: sameAsLinks,
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: `${profile.name} | ${profile.headline}`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <EntrepreneurshipSection />
        <SkillsSection />
        <InternshipsSection />
        <ProjectsSection />
        <CertificationsSection />
        <UniversitySection />
        <AchievementsSection />
      </main>
      <Footer />
    </div>
  );
}
