/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Code, Database, Sparkles, Terminal } from 'lucide-react';
import { personalInfo } from '../data';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  // Stagger Container animations for neat load sequence
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-[#0d0e11] flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden select-none"
    >
      {/* Absolute Decorative Glow Spots - Breathing/Glow animations */}
      <motion.div 
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.08, 0.12, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 left-1/4 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" 
      />
      <motion.div 
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.03, 0.06, 0.03],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute bottom-1/4 right-1/4 w-[250px] sm:w-[450px] h-[250px] sm:h-[450px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" 
      />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Text Section */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-8 text-left"
        >
          {/* Tagline / Greetings */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full text-indigo-400 text-xs font-mono tracking-wider uppercase"
          >
            <Sparkles size={12} className="animate-pulse text-indigo-300" />
            <span>KODE BERSIH • KINERJA MAKSIMAL</span>
          </motion.div>

          {/* Heading */}
          <div className="space-y-4">
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold text-white tracking-tight leading-none"
            >
              Hai, Saya <span className="bg-gradient-to-r from-indigo-400 via-indigo-500 to-indigo-600 bg-clip-text text-transparent">{personalInfo.name}</span>
            </motion.h1>
            <motion.h2 
              variants={itemVariants}
              className="text-2xl sm:text-3xl font-sans font-medium text-neutral-300"
            >
              {personalInfo.title}
            </motion.h2>
          </div>

          {/* Subheading Description */}
          <motion.p 
            variants={itemVariants}
            className="text-neutral-400 text-base sm:text-lg max-w-xl font-normal leading-relaxed"
          >
            {personalInfo.bio} <span className="text-neutral-300 font-medium">{personalInfo.subBio}</span>
          </motion.p>

          {/* Call to Actions */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgb(249, 115, 22)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('projects')}
              className="px-6 py-3.5 bg-indigo-600 active:bg-indigo-750 text-white font-mono text-sm uppercase tracking-wider rounded font-semibold transition-colors shadow-lg shadow-indigo-600/20 inline-flex items-center justify-center space-x-2 cursor-pointer group"
              id="hero-cta-primary"
            >
              <span>Lihat Karya Selesai</span>
              <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform duration-300" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.03, borderColor: 'rgb(163, 163, 163)', backgroundColor: 'rgba(255,255,255,0.05)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 bg-neutral-900 border border-neutral-800 text-neutral-300 font-mono text-sm uppercase tracking-wider rounded font-medium transition-colors inline-flex items-center justify-center space-x-2 cursor-pointer"
              id="hero-cta-secondary"
            >
              <span>Hubungi Kontak</span>
            </motion.button>
          </motion.div>

          {/* Key Metrics Grid */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-neutral-800/60"
          >
            {personalInfo.metrics.map((metric, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -3 }}
                className="space-y-1 group cursor-default"
              >
                <div className="text-2xl sm:text-3xl font-sans font-extrabold text-white group-hover:text-indigo-400 transition-colors duration-300">
                  {metric.value}
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-500">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Visual Showcase / Fake IDE Window */}
        <motion.div 
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 50, damping: 15, delay: 0.4 }}
          className="lg:col-span-5 relative mt-8 lg:mt-0"
        >
          <div className="absolute inset-0 bg-indigo-500/10 rounded-xl blur-2xl transform rotate-2 pointer-events-none" />
          
          {/* Code Window Container */}
          <div className="w-full bg-[#16181d] border border-neutral-800 rounded-xl shadow-2xl overflow-hidden font-mono text-xs text-neutral-300 flex flex-col h-[380px] sm:h-[420px] select-text">
            {/* Window chrome header */}
            <div className="bg-[#0f1115] border-b border-neutral-800 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80 hover:scale-110 transition-transform cursor-pointer" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:scale-110 transition-transform cursor-pointer" />
                <div className="w-3 h-3 rounded-full bg-green-500/80 hover:scale-110 transition-transform cursor-pointer" />
              </div>
              <div className="text-neutral-500 font-mono text-2xs tracking-widest flex items-center space-x-1.5">
                <Code size={12} className="text-indigo-400" />
                <span>HannKey16.php</span>
              </div>
              <div className="w-10 h-3" />
            </div>

            {/* Code lines */}
            <div className="p-5 flex-1 overflow-y-auto space-y-1.5 leading-relaxed bg-[#121318]">
              <div>
                <span className="text-indigo-400">&lt;?php</span>
              </div>
              <div className="text-neutral-500">// Memuat Portofolio HannKey16</div>
              <div>
                <span className="text-pink-500">namespace</span> <span className="text-white">Portfolio\HannKey16;</span>
              </div>
              <div className="h-2" />
              <div>
                <span className="text-pink-500">class</span> <span className="text-emerald-400 font-semibold">HannKeyPortfolio</span> <span className="text-pink-500">extends</span> <span className="text-indigo-400">LaravelController</span>
              </div>
              <div>{"{"}</div>
              <div className="pl-4">
                <span className="text-pink-500">public</span> <span className="text-pink-500">function</span> <span className="text-sky-400">getProfileDetails</span>()
                <span className="text-white">: array</span>
              </div>
              <div className="pl-4">{"{"}</div>
              <div className="pl-8">
                <span className="text-pink-500">return</span> [
              </div>
              <div className="pl-12 text-neutral-400">
                <span className="text-teal-400">'developer'</span> =&gt; <span className="text-yellow-300">'HannKey16'</span>,
              </div>
              <div className="pl-12 text-neutral-400">
                <span className="text-teal-400">'expertise'</span> =&gt; [<span className="text-yellow-300">'Laravel PHP'</span>, <span className="text-yellow-300">'React TS'</span>, <span className="text-yellow-300">'UX'</span>],
              </div>
              <div className="pl-12 text-neutral-400">
                <span className="text-teal-400">'mission'</span>   =&gt; <span className="text-yellow-300">'Build beautiful, high performance software'</span>,
              </div>
              <div className="pl-12 text-neutral-400">
                <span className="text-teal-400">'database'</span>  =&gt; <span className="text-yellow-300">'PostgreSQL / MySQL'</span>,
              </div>
              <div className="pl-12 text-neutral-400">
                <span className="text-teal-400">'cleanCode'</span> =&gt; <span className="text-purple-400">true</span>
              </div>
              <div className="pl-8">];</div>
              <div className="pl-4">{"}"}</div>
              <div className="h-2" />
              <div className="pl-4">
                <span className="text-pink-500">public</span> <span className="text-pink-500">function</span> <span className="text-sky-400">deploy</span>()
                <span className="text-white">: string</span>
              </div>
              <div className="pl-4">{"{"}</div>
              <div className="pl-8 text-neutral-400">
                <span className="text-pink-500">return</span> <span className="text-yellow-300">"Sistem siap di-launch dengan efisiensi tinggi!"</span>;
              </div>
              <div className="pl-4">{"}"}</div>
              <div>{"}"}</div>
            </div>

            {/* Footer indicator bar */}
            <div className="bg-[#0f1115] border-t border-neutral-800/80 px-4 py-2 flex items-center justify-between text-neutral-500 text-2xs font-mono">
              <div className="flex items-center space-x-3">
                <span className="flex items-center space-x-1 text-indigo-400/80">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping" />
                  <span>Interactive Live Preview Ready</span>
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span>UTF-8</span>
                <span>PHP 8.3</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
