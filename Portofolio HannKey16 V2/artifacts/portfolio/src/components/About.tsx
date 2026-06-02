import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Briefcase, GraduationCap, Download, CheckCircle, Award, Camera, Trash2, ImageIcon } from 'lucide-react';
import { personalInfo, experiences } from '../data';

const AVATAR_STORAGE_KEY = 'hannkey_avatar';

function AvatarEditor() {
  const [src, setSrc] = useState<string>(() => {
    try {
      return localStorage.getItem(AVATAR_STORAGE_KEY) || personalInfo.avatarUrl;
    } catch {
      return personalInfo.avatarUrl;
    }
  });
  const [hovering, setHovering] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }, []);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('File harus berupa gambar.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran file maksimal 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setSrc(dataUrl);
      try { localStorage.setItem(AVATAR_STORAGE_KEY, dataUrl); } catch { /* quota */ }
      showToast('Foto berhasil diganti!');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const resetPhoto = (ev: React.MouseEvent) => {
    ev.stopPropagation();
    setSrc(personalInfo.avatarUrl);
    try { localStorage.removeItem(AVATAR_STORAGE_KEY); } catch { /* ignore */ }
    showToast('Foto dikembalikan ke semula.');
  };

  const isCustom = src !== personalInfo.avatarUrl;

  return (
    <div className="relative shrink-0" style={{ width: 64, height: 64 }}>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />

      {/* avatar circle */}
      <motion.div
        whileHover={{ scale: 1.08 }}
        onHoverStart={() => setHovering(true)}
        onHoverEnd={() => setHovering(false)}
        onClick={() => fileRef.current?.click()}
        className="w-16 h-16 rounded-full bg-neutral-800 border-2 border-indigo-500 p-0.5 shadow-md shadow-indigo-500/10 cursor-pointer overflow-hidden relative"
        title="Klik untuk ganti foto"
      >
        <img
          src={src}
          alt={personalInfo.name}
          className="w-full h-full rounded-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* camera overlay */}
        <AnimatePresence>
          {hovering && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 rounded-full bg-black/60 flex flex-col items-center justify-center gap-0.5"
            >
              <Camera size={16} className="text-white" />
              <span className="text-[8px] font-mono text-white leading-none">Ganti</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* reset button — only when custom photo is active */}
      <AnimatePresence>
        {isCustom && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={resetPhoto}
            title="Hapus & kembalikan foto asal"
            className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-red-400 hover:bg-red-950 hover:border-red-600 transition-colors cursor-pointer z-10"
          >
            <Trash2 size={10} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            className="absolute left-1/2 -translate-x-1/2 top-[72px] z-50 whitespace-nowrap bg-neutral-900 border border-neutral-700 text-white text-[10px] font-mono px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5 pointer-events-none"
          >
            <ImageIcon size={10} className="text-indigo-400 shrink-0" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function About() {
  const [activeTab, setActiveTab] = useState<'experience' | 'story'>('experience');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = personalInfo.resumeUrl;
    link.download = 'CV-HannKey16.html';
    link.click();
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  return (
    <section id="about" className="py-24 bg-[#0a0b0d] border-t border-neutral-900 px-6">
      <div className="max-w-5xl mx-auto space-y-16">
        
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

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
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
                  <AvatarEditor />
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
                  <p className="text-center text-[0.55rem] text-neutral-500 font-mono uppercase tracking-widest">
                    Bahasa Indonesia & Inggris • PDF Format
                  </p>
                </div>
              </div>
            </motion.div>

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
                  <div className="text-[0.6rem] text-neutral-400">Laravel Dev</div>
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
                  <div className="text-[0.6rem] text-neutral-400">Tersedia / Aktif</div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-6">
            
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
