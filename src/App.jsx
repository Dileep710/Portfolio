import React, { useState } from 'react';
import DeviceOpeningScene from './components/DeviceOpeningScene';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificationsSection from './components/CertificationsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [showPortfolio, setShowPortfolio] = useState(false);

  const handleTransitionComplete = () => {
    setShowPortfolio(true);
  };

  const handleReplayIntro = () => {
    setShowPortfolio(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07080c] text-white selection:bg-cyan-500 selection:text-black">
      {!showPortfolio ? (
        // Cinematic 3D Floating Device Opening Transition
        <DeviceOpeningScene onTransitionComplete={handleTransitionComplete} />
      ) : (
        // Real Portfolio Landing Interface revealed after screen takeover
        <div className="relative animate-in fade-in duration-1000">
          <Navbar onReplayIntro={handleReplayIntro} />
          <main>
            <HeroSection />
            <ProjectsSection />
            <SkillsSection />
            <ExperienceSection />
            <CertificationsSection />
            <EducationSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      )}
    </div>
  );
}
