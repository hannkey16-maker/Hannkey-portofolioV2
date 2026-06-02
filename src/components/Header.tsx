/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Terminal, Monitor } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Beranda' },
    { id: 'about', label: 'Tentang' },
    { id: 'services', label: 'Layanan' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Proyek' },
    { id: 'payment-showcase', label: 'Simulator' },
    { id: 'contact', label: 'Kontak' },
  ];

  const handleItemClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-neutral-900/80 backdrop-blur-md border-b border-white/5 py-4 shadow-lg'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleItemClick('hero')}
          className="flex items-center space-x-2 text-white font-mono font-bold tracking-wider text-lg cursor-pointer group"
          id="nav-logo"
        >
          <span className="p-1.5 bg-indigo-600 rounded text-white group-hover:bg-indigo-500 transition-colors">
            <Terminal size={18} />
          </span>
          <span className="text-white group-hover:text-indigo-400 transition-colors">HannKey16</span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`text-sm font-medium tracking-wide transition-all uppercase font-mono relative py-1 cursor-pointer ${
                activeSection === item.id
                  ? 'text-indigo-400 font-semibold'
                  : 'text-neutral-400 hover:text-white'
              }`}
              id={`nav-item-${item.id}`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-indigo-500 rounded-full" />
              )}
            </button>
          ))}
          <button
            onClick={() => handleItemClick('contact')}
            className="px-4 py-2 bg-white hover:bg-neutral-200 text-neutral-900 text-xs font-mono font-semibold rounded uppercase tracking-wide transition-all shadow cursor-pointer hover:shadow-indigo-500/10 hover:shadow-lg"
            id="nav-cta"
          >
            Sewa Developer
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-neutral-400 hover:text-white p-1"
            aria-label="Toggle Menu"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden absolute top-full left-0 w-full bg-neutral-900/95 backdrop-blur-lg border-b border-white/10 flex flex-col items-center py-6 space-y-4 shadow-xl z-40 transition-all duration-300 animate-[fadeIn_0.2s_ease-out]"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`text-sm font-mono tracking-wider uppercase py-2 w-full text-center hover:bg-white/5 cursor-pointer ${
                activeSection === item.id ? 'text-indigo-400 font-bold' : 'text-neutral-300'
              }`}
              id={`mobile-nav-item-${item.id}`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleItemClick('contact')}
            className="w-4/5 py-2.5 mt-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-semibold rounded uppercase tracking-wide transition-all shadow cursor-pointer text-center"
            id="mobile-nav-cta"
          >
            Hubungi Saya
          </button>
        </div>
      )}
    </header>
  );
}
