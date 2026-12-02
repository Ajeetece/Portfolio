import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutPillars from './components/AboutPillars';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import FeaturedProjectSection from './components/FeaturedProjectSection';
import SkillsSection from './components/SkillsSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { navLinks } from './data/portfolioData';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme-v2');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('portfolio-theme-v2', theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative min-h-screen overflow-x-clip bg-[#FFF8FA] text-[#2D1221] transition-colors duration-300 dark:bg-[#140A12] dark:text-[#FDF2F8]"
      >
        {/* Soft Pastel Pink + White + Rose radial background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-20 dark:hidden"
          style={{
            background:
              'radial-gradient(ellipse 85% 55% at 15% -5%, rgba(251, 207, 232, 0.55), transparent 60%), radial-gradient(ellipse 70% 50% at 90% 20%, rgba(254, 205, 211, 0.5), transparent 60%), radial-gradient(ellipse 80% 50% at 50% 100%, rgba(252, 231, 243, 0.45), transparent 65%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-20 hidden dark:block"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(244, 63, 94, 0.16), transparent 65%), radial-gradient(ellipse 60% 40% at 85% 30%, rgba(236, 72, 153, 0.12), transparent 60%)',
          }}
        />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
        />

        <main>
          <Hero />
          <AboutPillars />
          <EducationSection />
          <ExperienceSection />
          <FeaturedProjectSection />
          <SkillsSection />
          <CertificatesSection />
          <ContactSection />
        </main>

        <Footer />
      </motion.div>
    </MotionConfig>
  );
}
