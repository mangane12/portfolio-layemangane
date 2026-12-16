'use client';

import { useState } from 'react';
import type { MissionType } from '@/lib/portfolio-data';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import ServicesSection from '@/components/ServicesSection';
import ParcoursSection from '@/components/ParcoursSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function PortfolioApp() {
  const [selectedMission, setSelectedMission] = useState<MissionType>('Application Full-Stack');

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />
      <main id="top" className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <ServicesSection onSelectMission={setSelectedMission} />
        <ParcoursSection />
        <ContactSection
          selectedMission={selectedMission}
          onSelectMission={setSelectedMission}
        />
      </main>
      <Footer />
    </div>
  );
}
