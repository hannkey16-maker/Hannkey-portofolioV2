/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { skills } from '../data';
import LucideIcon from './LucideIcon';

type SkillCat = 'All' | 'Frontend' | 'Backend' | 'Database' | 'Tools' | 'Language';

export default function Skills() {
  const [selectedCat, setSelectedCat] = useState<SkillCat>('All');

  const categories: { value: SkillCat; label: string }[] = [
    { value: 'All', label: 'Semua' },
    { value: 'Language', label: 'Bahasa' },
    { value: 'Frontend', label: 'Frontend' },
    { value: 'Backend', label: 'Backend' },
    { value: 'Database', label: 'Database' },
    { value: 'Tools', label: 'Tools & Design' },
  ];

  const filteredSkills = selectedCat === 'All'
    ? skills
    : skills.filter((skill) => skill.category === selectedCat);

  // Helper to determine skill status level label in Indonesian
  const getLevelLabel = (level: number) => {
    if (level >= 90) return 'Ahli / Expert';
    if (level >= 80) return 'Mahir / Advanced';
    return 'Kompeten / Intermediate';
  };

  return (
    <section id="skills" className="py-24 bg-[#0a0b0d] border-t border-neutral-900 px-6">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <h2 className="text-xs font-mono tracking-widest text-indigo-400 uppercase">KEAHLIAN TEKNIS</h2>
          <p className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
            Metodologi & Tech Stack Pilihan
          </p>
          <div className="w-12 h-1 bg-indigo-500 mx-auto rounded-full" />
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-neutral-900 pb-6">
          {categories.map((cat) => (
            <motion.button
              key={cat.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCat(cat.value)}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded transition-colors duration-200 cursor-pointer relative ${
                selectedCat === cat.value
                  ? 'bg-indigo-650/20 border border-indigo-500 text-indigo-400 font-bold'
                  : 'bg-transparent border border-transparent text-neutral-500 hover:text-neutral-300'
              }`}
              id={`skill-cat-tab-${cat.value}`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6" 
          id="skills-list-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 90, damping: 14 }}
                key={skill.name}
                className="bg-[#121318] border border-neutral-800/80 p-5 rounded-lg space-y-3 shadow-md hover:border-neutral-700 hover:shadow-lg transition-colors duration-300 relative overflow-hidden"
                id={`skill-item-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              >
                {/* Visual subtle backdrop glow */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/1 rounded-full blur-xl pointer-events-none" />

                {/* Top Row: Name and Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-1 px-2.5 bg-neutral-900 text-indigo-400 rounded-md border border-neutral-800 flex items-center justify-center text-xs font-mono">
                      <LucideIcon name={skill.iconName} size={13} className="mr-1 inline text-indigo-300" />
                      <span className="text-neutral-300 text-2xs font-bold uppercase">{skill.category}</span>
                    </div>
                    <span className="text-sm font-sans font-bold text-white uppercase tracking-wide">
                      {skill.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-semibold text-indigo-400">{skill.level}%</span>
                  </div>
                </div>

                {/* Progress Track */}
                <div className="w-full bg-neutral-950 rounded-full h-2 overflow-hidden border border-white/3%">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
                    className="bg-indigo-500 h-full rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                  />
                </div>

                {/* Status footer descriptor */}
                <div className="flex items-center justify-between text-3xs font-mono uppercase tracking-widest text-neutral-500">
                  <span>{getLevelLabel(skill.level)}</span>
                  <span>Production Ready</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
