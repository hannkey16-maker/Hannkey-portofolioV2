/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import PaymentShowcase from './components/PaymentShowcase';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  const handleLoadingDone = useCallback(() => setLoading(false), []);

  // Trigger smooth scroll when navigating
  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset if sticky header is present (e.g. 70px)
      const offset = 76;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      setActiveSection(sectionId);
    }
  };

  // Section observer to update activeState during natural scroll
  useEffect(() => {
    const sections = ['hero', 'about', 'services', 'skills', 'projects', 'payment-showcase', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120; // safe top offset boundary
      
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {loading && <LoadingScreen onDone={handleLoadingDone} />}
      <div
        className={[
          'bg-[#0d0e11] text-neutral-300 min-h-screen',
          'selection:bg-indigo-600 selection:text-white',
          'flex flex-col justify-between overflow-x-hidden antialiased',
          'transition-opacity duration-500',
          loading ? 'opacity-0 pointer-events-none' : 'opacity-100',
        ].join(' ')}
      >
        <Header activeSection={activeSection} onNavigate={handleNavigate} />
        <main className="flex-1 w-full flex flex-col">
          <Hero onNavigate={handleNavigate} />
          <About />
          <Services />
          <Skills />
          <Projects />
          <PaymentShowcase />
          <Contact />
        </main>
        <Footer onNavigate={handleNavigate} />
      </div>
    </>
  );
}
