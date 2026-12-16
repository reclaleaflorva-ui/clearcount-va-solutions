import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BenefitsSection } from './components/BenefitsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header, type ThemeMode } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import { QuizSection } from './components/QuizSection';
import { ServicesSection } from './components/ServicesSection';
import { ToolchainSection } from './components/ToolchainSection';
import type { ServiceOption } from './data/clearCountData';

const THEME_ORDER: ThemeMode[] = ['light', 'dark', 'system'];

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [recommendedService, setRecommendedService] = useState<ServiceOption | ''>('');

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => {
      const useDark =
        themeMode === 'dark' || (themeMode === 'system' && mediaQuery.matches);
      document.documentElement.classList.toggle('dark', useDark);
    };

    applyTheme();
    mediaQuery.addEventListener('change', applyTheme);
    return () => mediaQuery.removeEventListener('change', applyTheme);
  }, [themeMode]);

  const handleCycleTheme = () => {
    setThemeMode((prev) => {
      const nextIndex = (THEME_ORDER.indexOf(prev) + 1) % THEME_ORDER.length;
      return THEME_ORDER[nextIndex];
    });
  };

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased transition-colors duration-state-change">
      <Header themeMode={themeMode} onCycleTheme={handleCycleTheme} />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <ToolchainSection />
        <BenefitsSection />
        <QuizSection onRecommendService={setRecommendedService} />
        <ContactSection recommendedService={recommendedService} />
      </main>
      <Footer />
    </div>
  );
}
