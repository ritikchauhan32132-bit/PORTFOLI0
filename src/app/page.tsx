import { Spotlight } from "@/components/ui/Spotlight";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/about/AboutSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { EducationSection } from "@/components/education/EducationSection";
import { CertificatesSection } from "@/components/certificates/CertificatesSection";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-100 relative selection:bg-sky-500/30 selection:text-sky-300">
      {/* Ambient cursor spotlight */}
      <Spotlight />

      {/* Navigation Header */}
      <Navbar />

      {/* Sections */}
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <CertificatesSection />
      <ResumeSection />
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
