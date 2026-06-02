/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Briefcase, GraduationCap, Download, CheckCircle, Award } from 'lucide-react';
import { personalInfo, experiences } from '../data';

export default function About() {
  const [activeTab, setActiveTab] = useState<'experience' | 'story'>('experience');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const triggerDownload = () => {
    // Create download link for the CV
    const link = document.createElement('a');
    link.href = personalInfo.resumeUrl;
    link.download = 'CV-HannKey16.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  return (
    <section id="about" className="py-24 bg-[#0a0b0d] border-t border-neutral-900 px-6">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <h2 className="text-xs font-mono tracking-widest text-indigo-400 uppercase">TENTANG SAYA</h2>
          <p className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
            Membangun Jembatan Antara Ide dan Realitas
          </p>
          <div className="w-12 h-1 bg-indigo-500 mx-auto rounded-full" />
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Brief and Bio Card */}
          <div className="md:col-span-5 space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 60, damping: 12 }}
              className="bg-[#121318] border border-neutral-800 rounded-xl p-8 relative overflow-hidden shadow-xl group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl group-hover:bg-indigo-500/10 transition-colors" />
              
              <div className="space-y-6 relative z-10">
                <div className="flex items-center space-x-4">
                  <motion.img
                    whileHover={{ rotate: 3, scale: 1.08 }}
                    src={personalInfo.avatarUrl}
                    alt={personalInfo.name}
                    className="w-16 h-16 rounded-full bg-neutral-800 border-2 border-indigo-500 p-0.5 shadow-md shadow-indigo-500/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="text-lg font-sans font-bold text-white leading-normal">{personalInfo.name}</h3>
                    <p className="text-xs font-mono text-indigo-400">{personalInfo.title}</p>
                  </div>
                </div>

                <div className="space-y-4 text-neutral-400 text-sm leading-relaxed">
                  <p>
                    Saya menyukai tantangan teknis dalam pengembangan aplikasi web berskala besar. 
                    Dengan memadukan kecepatan backend dari framework <strong className="text-white font-medium">Laravel</strong> dan responsivitas frontend <strong className="text-white font-medium">React</strong>, 
                    saya membantu klien mendominasi pasar digital mereka.
                  </p>
                  <p>
                    Keahlian utama saya mencakup optimalisasi query database, penulisan clean code SOLID, 
                    serta perancangan dashboard interaktif modern.
                  </p>
                </div>

                {/* CV Action */}
                <div className="pt-4 border-t border-neutral-800/80 flex flex-col gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={triggerDownload}
                    className="w-full py-3 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-white font-mono text-xs rounded uppercase tracking-wider font-semibold inline-flex items-center justify-center space-x-2 transition-colors cursor-pointer shadow"
                    id="download-cv-btn"
                  >
                    {downloadSuccess ? (
                      <motion.div 
                        initial={{ scale: 0.8 }} 
                        animate={{ scale: 1 }} 
                        className="flex items-center space-x-2"
                      >
                        <CheckCircle size={14} className="text-emerald-400 animate-bounce" />
                        <span className="text-emerald-400">CV Diunduh!</span>
                      </motion.div>
                    ) : (
                      <>
                        <Download size={14} className="text-indigo-400" />
                        <span>Unduh Curriculum Vitae</span>
                      </>
                    )}
                  </motion.button>
                  <p className="text-center text-3xs text-neutral-500 font-mono uppercase tracking-widest">
                    Bahasa Indonesia & Inggris • PDF Format
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quick badges */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                whileHover={{ y: -4, borderColor: '#10b981' }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-[#121318] border border-neutral-800 rounded-lg p-4 flex items-center space-x-3 text-left transition-colors"
              >
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-md">
                  <Award size={18} />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white uppercase">Sertifikasi</div>
                  <div className="text-2xs text-neutral-400">Laravel Dev</div>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -4, borderColor: '#6366f1' }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-[#121318] border border-neutral-800 rounded-lg p-4 flex items-center space-x-3 text-left transition-colors"
              >
                <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-md">
                  <Calendar size={18} />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white uppercase">Freelance</div>
                  <div className="text-2xs text-neutral-400">Tersedia / Aktif</div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Experience Timeline vs Story */}
          <div className="md:col-span-7 space-y-6">
            
            {/* Tabs Trigger */}
            <div className="flex border-b border-neutral-800 relative">
              <button
                onClick={() => setActiveTab('experience')}
                className={`py-3 px-6 font-mono text-xs uppercase tracking-wider font-bold border-b-2 transition-all cursor-pointer relative z-10 ${
                  activeTab === 'experience'
                    ? 'border-indigo-500 text-white'
                    : 'border-transparent text-neutral-500 hover:text-neutral-300'
                }`}
                id="about-tab-experience"
              >
                Pengalaman Kerja
              </button>
              <button
                onClick={() => setActiveTab('story')}
                className={`py-3 px-6 font-mono text-xs uppercase tracking-wider font-bold border-b-2 transition-all cursor-pointer relative z-10 ${
                  activeTab === 'story'
                    ? 'border-indigo-500 text-white'
                    : 'border-transparent text-neutral-500 hover:text-neutral-300'
                }`}
                id="about-tab-story"
              >
                Visi & filosofi kerja
              </button>
            </div>

            {/* Work experience tab & Story Tab Animators */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                {activeTab === 'experience' ? (
                  <motion.div
                    key="experience-tab"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8 relative pl-6 border-l border-neutral-800/80 mt-4"
                    id="experience-list"
                  >
                    {experiences.map((exp, index) => (
                      <motion.div 
                        key={exp.id} 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="relative space-y-2 group" 
                        id={`experience-card-${exp.id}`}
                      >
                        {/* Glowing Node Indicator */}
                        <div className="absolute -left-9 top-1 w-6 h-6 rounded-full bg-[#0a0b0d] border border-neutral-700 flex items-center justify-center text-neutral-500 group-hover:border-indigo-500 group-hover:text-indigo-400 transition-colors">
                          <Briefcase size={12} />
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <h4 className="text-base font-sans font-bold text-white group-hover:text-indigo-400 transition-colors">
                            {exp.role}
                          </h4>
                          <span className="text-xs font-mono text-indigo-400 bg-indigo-500/5 px-2.5 py-0.5 rounded-full border border-indigo-500/10">
                            {exp.period}
                          </span>
                        </div>

                        <p className="text-xs font-mono text-neutral-400 uppercase font-medium">
                          {exp.company}
                        </p>

                        <p className="text-sm text-neutral-400 leading-normal">
                          {exp.description}
                        </p>

                        <ul className="space-y-1.5 pt-2 text-neutral-500 text-xs">
                          {exp.bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <span className="text-indigo-400 mt-1 font-bold">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="story-tab"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 mt-4 text-neutral-400 text-sm leading-relaxed"
                    id="story-content"
                  >
                    <motion.div 
                      whileHover={{ scale: 1.01 }}
                      className="bg-[#121318]/50 border border-neutral-800/60 p-6 rounded-lg space-y-4"
                    >
                      <h4 className="text-base font-sans font-bold text-white flex items-center space-x-2">
                        <GraduationCap className="text-indigo-400" size={18} />
                        <span>Latar Belakang Akademik & Otodidak</span>
                      </h4>
                      <p>
                        Saya mengawali perjalanan IT dengan ketertarikan tinggi pada logika algoritma. Mengambil jalur studi teknologi informasi dan mengombinasikannya dengan puluhan sertifikasi premium di bidang arsitektur perangkat lunak Laravel and sistem terdistribusi.
                      </p>
                    </motion.div>

                    <motion.div 
                      whileHover={{ scale: 1.01 }}
                      className="bg-[#121318]/50 border border-neutral-800/60 p-6 rounded-lg space-y-4"
                    >
                      <h4 className="text-base font-sans font-bold text-white flex items-center space-x-2">
                        <CheckCircle className="text-emerald-400" size={18} />
                        <span>Komitmen Kode Bersih (Clean Code Architecture)</span>
                      </h4>
                      <p>
                        Menulis kode yang "sekadar jalan" tidaklah cukup. Setiap modul yang saya desain menggunakan struktur yang modular, terdokumentasi rapi, menerapkan kaidah REST API, serta mematuhi standard keamanan modern seperti CSRF, hashing kata sandi tingkat lanjut, dan perlindungan SQL injection secara ketat.
                      </p>
                    </motion.div>

                    <motion.div 
                      whileHover={{ scale: 1.01 }}
                      className="bg-[#121318]/50 border border-neutral-800/60 p-6 rounded-lg space-y-4"
                    >
                      <h4 className="text-base font-sans font-bold text-white flex items-center space-x-2">
                        <Award className="text-amber-400" size={18} />
                        <span>Prinsip Keberhasilan Proyek</span>
                      </h4>
                      <p>
                        Komunikasi transparan, deadline yang dipatuhi secara ketat, dan fleksibilitas solusi adalah pondasi utama dalam setiap kerja sama yang saya bangun bersama klien lokal maupun luar negeri.
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
