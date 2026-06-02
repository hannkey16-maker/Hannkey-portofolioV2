/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { services } from '../data';
import LucideIcon from './LucideIcon';

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 70, damping: 14 },
    },
  };

  return (
    <section id="services" className="py-24 bg-[#0d0e11] border-t border-neutral-900 px-6">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <h2 className="text-xs font-mono tracking-widest text-indigo-400 uppercase">LAYANAN TERBAIK</h2>
          <p className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
            Apa Yang Bisa Saya Bantu Selesaikan?
          </p>
          <div className="w-12 h-1 bg-indigo-500 mx-auto rounded-full" />
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8" 
          id="services-grid"
        >
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ 
                y: -6, 
                borderColor: 'rgba(99, 102, 241, 0.5)',
                boxShadow: '0 20px 40px -15px rgba(99, 102, 241, 0.08)'
              }}
              className="bg-[#121318] border border-neutral-800 rounded-xl p-8 relative overflow-hidden group transition-colors duration-300 shadow-md flex flex-col md:flex-row gap-6 text-left"
              id={`service-card-${service.id}`}
            >
              {/* Corner decorative lights */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/2 rounded-full blur-2xl group-hover:bg-indigo-500/8 transition-all" />

              {/* Icon Frame */}
              <div className="flex-shrink-0">
                <motion.div 
                  whileHover={{ rotate: 5, scale: 1.05 }}
                  className="w-14 h-14 rounded-xl bg-[#1a1c23] border border-neutral-700/60 flex items-center justify-center text-indigo-400 group-hover:text-white group-hover:bg-indigo-600 group-hover:border-indigo-500 transition-all duration-300"
                >
                  <LucideIcon name={service.iconName} size={24} />
                </motion.div>
              </div>

              {/* Service Details */}
              <div className="space-y-3 flex-1">
                <span className="text-2xs font-mono text-neutral-500 uppercase tracking-widest">
                  0{idx + 1} / SERVICE
                </span>
                <h3 className="text-lg font-sans font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed font-normal">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic CTA box below services */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 50, damping: 15 }}
          className="bg-gradient-to-r from-indigo-500/10 via-[#121318] to-[#121318] border border-neutral-800 rounded-xl p-8 sm:p-10 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2">
            <h4 className="text-lg font-sans font-bold text-white">Memiliki Ide Aplikasi Kustom Yang Unik?</h4>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-lg leading-relaxed">
              Diskusikan sketsa atau kerangka kerja aplikasi Anda hari ini. Konsultasi teknis awal gratis dan mencakup perencanaan skema basis data serta rincian estimasi pengerjaan.
            </p>
          </div>
          <motion.a
            whileHover={{ scale: 1.05, backgroundColor: 'rgb(79, 70, 229)' }}
            whileTap={{ scale: 0.98 }}
            href="#contact"
            className="flex-shrink-0 px-5 py-3.5 bg-indigo-600 text-white font-mono text-xs uppercase tracking-wider rounded font-bold transition-colors shadow-md cursor-pointer"
          >
            Mulai Diskusi
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
