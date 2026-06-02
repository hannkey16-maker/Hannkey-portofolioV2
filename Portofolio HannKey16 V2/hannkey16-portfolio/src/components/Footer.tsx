/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Terminal } from 'lucide-react';
import { personalInfo } from '../data';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const links = [
    { id: 'hero', label: 'Beranda' },
    { id: 'about', label: 'Tentang' },
    { id: 'services', label: 'Layanan' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Proyek' },
    { id: 'payment-showcase', label: 'Simulator' },
    { id: 'contact', label: 'Kontak' }
  ];

  return (
    <footer id="app-footer" className="bg-[#0a0b0d] border-t border-neutral-900 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Branding & Copy */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <button
            onClick={() => onNavigate('hero')}
            className="flex items-center space-x-2 text-white font-mono font-bold tracking-wider cursor-pointer group"
          >
            <span className="p-1 bg-indigo-600 rounded text-white group-hover:bg-indigo-500 transition-colors">
              <Terminal size={14} />
            </span>
            <span className="text-white group-hover:text-indigo-400 transition-colors">HannKey16</span>
          </button>
          <p className="text-3xs font-mono text-neutral-500 uppercase tracking-widest text-center md:text-left">
            © {new Date().getFullYear()} HannKey16 • Seluruh Hak Cipta Dilindungi.
          </p>
        </div>

        {/* Middle: Links mapped */}
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className="text-xs uppercase font-mono tracking-wider text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right: Technical statement */}
        <div className="text-center md:text-right">
          <p className="text-3xs font-mono text-neutral-500 uppercase tracking-widest leading-normal">
            DIDESAIN SECARA KHUSUS DENGAN REACT + TAILWIND CSS
          </p>
          <span className="inline-block text-4xs font-mono text-indigo-400/80 uppercase">
            EST. 2026 • HannKey16.dev
          </span>
        </div>
      </div>
    </footer>
  );
}
