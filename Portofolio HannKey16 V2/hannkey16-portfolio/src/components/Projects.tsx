/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Calendar, CheckCircle2, X } from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Fullstack' | 'Frontend' | 'Backend'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: ('All' | 'Fullstack' | 'Frontend' | 'Backend')[] = ['All', 'Fullstack', 'Frontend', 'Backend'];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-[#0d0e11] border-t border-neutral-900 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <h2 className="text-xs font-mono tracking-widest text-indigo-400 uppercase">HASIL KARYA SAYA</h2>
          <p className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
            Portofolio Proyek Unggulan
          </p>
          <div className="w-12 h-1 bg-indigo-500 mx-auto rounded-full" />
        </motion.div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-neutral-900 pb-6">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4.5 py-2 text-xs font-mono uppercase tracking-wider rounded transition-colors duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 border border-indigo-550 text-white font-semibold shadow-lg'
                  : 'bg-[#121318] border border-neutral-800 text-neutral-400 hover:text-white'
              }`}
              id={`project-category-tab-${cat.toLowerCase()}`}
            >
              {cat === 'All' ? 'Semua Kategori' : cat}
            </motion.button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
          id="projects-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 85, damping: 14 }}
                key={project.id}
                className="bg-[#121318] border border-neutral-800 rounded-xl overflow-hidden group hover:border-indigo-500/40 transition-colors duration-300 shadow-lg flex flex-col justify-between"
                id={`project-card-${project.id}`}
              >
                {/* Image with hover scale */}
                <div className="relative aspect-video overflow-hidden bg-neutral-950">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover origin-center"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Floating Ribbon */}
                  <span className="absolute top-4 left-4 inline-block bg-neutral-900/90 backdrop-blur-md border border-white/5 px-2.5 py-1 rounded text-2xs font-mono text-indigo-400 uppercase tracking-wider z-10">
                    {project.category}
                  </span>

                  {/* Cover overlay when hovering */}
                  <div className="absolute inset-0 bg-[#0d0e11]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-550 text-white font-mono text-2xs font-bold uppercase tracking-wider rounded cursor-pointer shadow-lg transition-colors"
                    >
                      Detail Proyek
                    </motion.button>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-3xs font-mono text-neutral-500 uppercase tracking-wider">
                        {project.completionDate}
                      </span>
                      {project.featured && (
                        <span className="text-3xs font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/15 px-2 py-0.5 rounded uppercase font-semibold">
                          UNGGULAN
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-sans font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed line-clamp-2 font-normal">
                      {project.description}
                    </p>
                  </div>

                  {/* Badges/Tags */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-neutral-900 border border-neutral-800 text-neutral-550 group-hover:text-neutral-400 transition-colors text-3xs font-mono rounded"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions footer */}
                    <div className="pt-4 border-t border-neutral-800/60 flex items-center justify-between text-xs">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="text-indigo-400 hover:text-indigo-300 font-mono text-xs uppercase tracking-wider font-bold cursor-pointer py-1"
                      >
                        Selengkapnya
                      </button>
                      <div className="flex items-center space-x-3 text-neutral-400">
                        {project.githubUrl && (
                          <motion.a
                            whileHover={{ y: -2, scale: 1.08 }}
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-white transition-colors"
                            title="View Repository"
                            aria-label="View Github Repository"
                          >
                            <Github size={16} />
                          </motion.a>
                        )}
                        {project.liveUrl && (
                          <motion.a
                            whileHover={{ y: -2, scale: 1.08 }}
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-white transition-colors"
                            title="View Live Demo"
                            aria-label="View Live Website"
                          >
                            <ExternalLink size={16} />
                          </motion.a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Detail Modal with AnimatePresence */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              id="project-detail-modal"
              className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-10"
            >
              {/* Modal Box */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                transition={{ type: 'spring', stiffness: 120, damping: 16 }}
                className="bg-[#121318] border border-neutral-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
              >
                
                {/* Floating Close Button */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-neutral-900/80 hover:bg-neutral-850 text-neutral-400 hover:text-white border border-neutral-800 transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X size={18} />
                </motion.button>

                {/* Cover Image */}
                <div className="relative aspect-video w-full bg-neutral-950">
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121318] to-transparent" />
                  <span className="absolute bottom-4 left-6 inline-block bg-[#121318] border border-neutral-800 px-2.5 py-1 rounded text-2xs font-mono text-indigo-400 uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                </div>

                {/* Modal Content */}
                <div className="p-6 sm:p-8 space-y-6">
                  
                  {/* Header Information */}
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <h2 className="text-xl sm:text-2xl font-sans font-extrabold text-white">
                        {selectedProject.title}
                      </h2>
                      
                      {/* Date badge */}
                      <div className="flex-shrink-0 inline-flex items-center space-x-1.5 text-[#a1a1aa] font-mono text-2xs">
                        <Calendar size={12} />
                        <span>{selectedProject.completionDate}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-neutral-900 border border-neutral-800 text-neutral-400 text-2xs font-mono rounded"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Main description paragraph */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono tracking-wider text-indigo-400 uppercase">Deskripsi Proyek</h4>
                    <p className="text-sm text-neutral-300 leading-relaxed font-normal">
                      {selectedProject.extendedDescription || selectedProject.description}
                    </p>
                  </div>

                  {/* Project key highlights list */}
                  {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                    <div className="space-y-3.5 pt-2">
                      <h4 className="text-xs font-mono tracking-wider text-indigo-400 uppercase">Fitur & Pencapaian Utama</h4>
                      <ul className="space-y-2">
                        {selectedProject.highlights.map((hltKey, i) => (
                          <motion.li 
                            initial={{ opacity: 0, x: -5 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            key={i} 
                            className="flex items-start space-x-2.5 text-xs text-neutral-400" 
                            id={`highlight-${i}`}
                          >
                            <CheckCircle2 size={14} className="text-[#6366f1] mt-0.5 flex-shrink-0" />
                            <span className="leading-relaxed font-normal">{hltKey}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Footer Buttons with actions linked */}
                  <div className="pt-6 border-t border-neutral-800/85 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3.5">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedProject(null)}
                      className="px-5 py-3 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white font-mono text-xs uppercase tracking-wider rounded font-medium transition-colors text-center cursor-pointer order-2 sm:order-1"
                    >
                      Tutup
                    </motion.button>
                    
                    {selectedProject.githubUrl && (
                      <motion.a
                        whileHover={{ scale: 1.02, backgroundColor: '#18181b' }}
                        whileTap={{ scale: 0.98 }}
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-3 bg-neutral-950 text-white font-mono text-xs uppercase tracking-wider rounded font-semibold border border-neutral-800 inline-flex items-center justify-center space-x-1.5 transition-colors cursor-pointer shadow order-1 sm:order-2"
                      >
                        <Github size={14} className="text-indigo-400" />
                        <span>Lihat Kode</span>
                      </motion.a>
                    )}

                    {selectedProject.liveUrl && (
                      <motion.a
                        whileHover={{ scale: 1.03, backgroundColor: 'rgb(79, 70, 229)' }}
                        whileTap={{ scale: 0.98 }}
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-3 bg-indigo-600 text-white font-mono text-xs uppercase tracking-wider rounded font-bold inline-flex items-center justify-center space-x-1.5 shadow transition-colors cursor-pointer order-0 sm:order-3"
                      >
                        <ExternalLink size={14} />
                        <span>Demo Langsung</span>
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
