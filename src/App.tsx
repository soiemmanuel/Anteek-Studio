import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection, type ProjectTypeId } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import type { CaseStudy } from './data/agencyData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const [estimatorType, setEstimatorType] = useState<ProjectTypeId>('webapp');
  const [prefillNote, setPrefillNote] = useState<string | undefined>(undefined);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceType = (type: ProjectTypeId) => {
    setEstimatorType(type);
    setPrefillNote(undefined);
    scrollToContact();
  };

  const handleInquireSimilar = (project: CaseStudy) => {
    setEstimatorType(project.estimatorType);
    setPrefillNote(`Referenced build: ${project.title} (${project.client})`);
    setSelectedProject(null);
    setTimeout(scrollToContact, 80);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F3] text-[#121210]">
      <Header onStartProject={scrollToContact} />

      <main className="flex-1">
        <Hero onBookCall={scrollToContact} />
        <WorkSection onSelectProject={setSelectedProject} />
        <ServicesSection onSelectServiceType={handleSelectServiceType} />
        <ProcessSection />
        <AboutSection />
        <ContactSection
          selectedType={estimatorType}
          onChangeType={(type) => {
            setEstimatorType(type);
            setPrefillNote(undefined);
          }}
          prefillNote={prefillNote}
        />
      </main>

      <Footer />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireSimilar={handleInquireSimilar}
      />
    </div>
  );
}
