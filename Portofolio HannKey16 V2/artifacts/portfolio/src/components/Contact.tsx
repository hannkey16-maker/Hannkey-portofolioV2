import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Github, Linkedin, Instagram, MapPin, Send, CheckCircle2, Trash2, FileText, Inbox } from 'lucide-react';
import { personalInfo } from '../data';

interface SavedMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

type SendMethod = 'email' | 'log';

export default function Contact() {
  const [sendMethod, setSendMethod] = useState<SendMethod>('email');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [successMethod, setSuccessMethod] = useState<SendMethod>('email');
  const [localMessages, setLocalMessages] = useState<SavedMessage[]>([]);
  const [errorWord, setErrorWord] = useState('');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('hannkey_messages');
      if (stored) setLocalMessages(JSON.parse(stored));
    } catch (e) {
      console.warn('Could not read messages from localStorage', e);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorWord) setErrorWord('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorWord('Harap isi semua kolom wajib (Nama, Email, dan Pesan).');
      return;
    }

    setLoading(true);

    if (sendMethod === 'email') {
      setTimeout(() => {
        const subject = encodeURIComponent(
          formData.subject || `Pesan dari ${formData.name} via Portfolio`
        );
        const body = encodeURIComponent(
          `Halo HannKey16,\n\nNama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}\n\n---\nDikirim dari portfolio hannkey16`
        );
        window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
        setLoading(false);
        setSuccessMethod('email');
        setSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSuccess(false), 6000);
      }, 800);
    } else {
      setTimeout(() => {
        const newMessage: SavedMessage = {
          id: Math.random().toString(36).substring(2, 9),
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Hubungi Kontak Umum',
          message: formData.message,
          timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        };
        const updated = [newMessage, ...localMessages];
        setLocalMessages(updated);
        try {
          localStorage.setItem('hannkey_messages', JSON.stringify(updated));
        } catch (err) {
          console.warn('Failed storage cache sync', err);
        }
        setLoading(false);
        setSuccessMethod('log');
        setSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSuccess(false), 5000);
      }, 1200);
    }
  };

  const deleteMessage = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const filtered = localMessages.filter((msg) => msg.id !== id);
    setLocalMessages(filtered);
    try {
      localStorage.setItem('hannkey_messages', JSON.stringify(filtered));
    } catch (err) {
      console.warn('Failed message deletion', err);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0b0d] border-t border-neutral-900 px-6">
      <div className="max-w-5xl mx-auto space-y-16">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <h2 className="text-xs font-mono tracking-widest text-indigo-400 uppercase">HUBUNGI SAYA</h2>
          <p className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
            Mulai Kerja Sama Proyek Baru
          </p>
          <div className="w-12 h-1 bg-indigo-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 50, damping: 15 }}
            className="lg:col-span-5 space-y-8 text-left"
          >
            <div className="space-y-4">
              <h3 className="text-lg font-sans font-bold text-white">Hubungi Lewat Saluran Resmi</h3>
              <p className="text-neutral-400 text-sm leading-relaxed font-normal">
                Apakah Anda memerlukan platform Point of Sale Laravel kustom, migrasi sistem lama, atau integrasi modern frontend React? Hubungi saya kapan saja. Saya akan membalas pesan Anda dalam 24 jam kerja.
              </p>
            </div>

            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.01, borderColor: 'rgba(99, 102, 241, 0.4)' }}
                className="flex items-center space-x-4 p-4 bg-[#121318]/40 border border-neutral-800/80 rounded-lg transition-colors duration-200"
              >
                <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-md">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[0.55rem] font-mono text-neutral-500 uppercase">EMAIL RESMI</div>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm font-mono text-white hover:text-indigo-400 transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.01, borderColor: 'rgba(16, 185, 129, 0.4)' }}
                className="flex items-center space-x-4 p-4 bg-[#121318]/40 border border-neutral-800/50 rounded-lg transition-colors duration-200"
              >
                <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-md">
                  <MapPin size={18} className="text-emerald-400" />
                </div>
                <div>
                  <div className="text-[0.55rem] font-mono text-neutral-500 uppercase">LOKASI SEKARANG</div>
                  <span className="text-sm text-neutral-300">Depok, Jawa Barat, Indonesia</span>
                </div>
              </motion.div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono tracking-wider text-neutral-500 uppercase font-semibold">JARINGAN SOSIAL</h4>
              <div className="flex items-center space-x-3">
                {[
                  { href: personalInfo.github, icon: <Github size={18} />, title: 'Github' },
                  { href: personalInfo.linkedin, icon: <Linkedin size={18} />, title: 'LinkedIn' },
                  { href: personalInfo.instagram, icon: <Instagram size={18} />, title: 'Instagram' }
                ].map((soc, idx) => (
                  <motion.a
                    key={idx}
                    whileHover={{ y: -3, scale: 1.1, backgroundColor: 'rgba(99, 102, 241, 0.1)', borderColor: 'rgba(99, 102, 241, 0.4)', color: '#fff' }}
                    whileTap={{ scale: 0.95 }}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-lg bg-[#121318] border border-neutral-800 flex items-center justify-center text-neutral-400 transition-all cursor-pointer"
                    title={soc.title}
                    aria-label={`${soc.title} Profile Link`}
                  >
                    {soc.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right column — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 50, damping: 15 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="bg-[#121318] border border-neutral-800 rounded-xl p-6 sm:p-8 shadow-xl text-left space-y-5">

              <h3 className="text-base sm:text-lg font-sans font-bold text-white">Kirimkan Formulir Pesan</h3>

              {/* ── Method toggle ── */}
              <div className="space-y-2">
                <p className="text-[0.55rem] font-mono text-neutral-500 uppercase tracking-widest font-semibold">
                  Pilih metode pengiriman
                </p>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#0a0b0d] border border-neutral-800 rounded-lg">
                  {([
                    {
                      id: 'email' as SendMethod,
                      label: 'Kirim via Email',
                      desc: 'Buka email client',
                      icon: <Mail size={14} />,
                      activeClass: 'bg-indigo-600 text-white border-indigo-500/50 shadow-md shadow-indigo-500/10',
                    },
                    {
                      id: 'log' as SendMethod,
                      label: 'Simpan ke Log',
                      desc: 'Catat di halaman ini',
                      icon: <Inbox size={14} />,
                      activeClass: 'bg-emerald-700/80 text-white border-emerald-600/40 shadow-md shadow-emerald-500/10',
                    },
                  ] as const).map((opt) => (
                    <motion.button
                      key={opt.id}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => { setSendMethod(opt.id); setSuccess(false); setErrorWord(''); }}
                      className={[
                        'flex items-center gap-2 px-3 py-2.5 rounded-md border text-left transition-all duration-200 cursor-pointer',
                        sendMethod === opt.id
                          ? opt.activeClass
                          : 'bg-transparent text-neutral-500 border-transparent hover:text-neutral-300 hover:bg-white/5',
                      ].join(' ')}
                    >
                      <span className="shrink-0">{opt.icon}</span>
                      <div>
                        <div className="text-xs font-mono font-bold leading-none">{opt.label}</div>
                        <div className="text-[0.55rem] opacity-70 mt-0.5 leading-none">{opt.desc}</div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* hint text */}
                <AnimatePresence mode="wait">
                  {sendMethod === 'email' ? (
                    <motion.p
                      key="hint-email"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="text-[0.55rem] font-mono text-indigo-400/70 flex items-center gap-1.5"
                    >
                      <Mail size={10} />
                      Pesan akan membuka aplikasi email Anda dengan data terisi otomatis ke {personalInfo.email}
                    </motion.p>
                  ) : (
                    <motion.p
                      key="hint-log"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="text-[0.55rem] font-mono text-emerald-400/70 flex items-center gap-1.5"
                    >
                      <FileText size={10} />
                      Pesan akan disimpan di log bawah halaman ini (localStorage browser)
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* ── Form fields ── */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name-input" className="text-[0.55rem] font-mono text-neutral-400 uppercase tracking-widest block font-bold">
                      Nama Lengkap <span className="text-red-500">*</span>
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      type="text"
                      name="name"
                      id="name-input"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Masukkan nama Anda"
                      className="w-full bg-[#0a0b0d] border border-neutral-800 rounded px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500 transition-colors font-sans"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email-input" className="text-[0.55rem] font-mono text-neutral-400 uppercase tracking-widest block font-bold">
                      Email Aktif <span className="text-red-500">*</span>
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      type="email"
                      name="email"
                      id="email-input"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="contoh@domain.com"
                      className="w-full bg-[#0a0b0d] border border-neutral-800 rounded px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500 transition-colors font-sans"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject-input" className="text-[0.55rem] font-mono text-neutral-400 uppercase tracking-widest block">
                    Subjek Klien (Opsional)
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.005 }}
                    type="text"
                    name="subject"
                    id="subject-input"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Membahas pembangunan aplikasi web POS / sistem kustom"
                    className="w-full bg-[#0a0b0d] border border-neutral-800 rounded px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500 transition-colors font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message-input" className="text-[0.55rem] font-mono text-neutral-400 uppercase tracking-widest block font-bold">
                    Detail Pesan <span className="text-red-500">*</span>
                  </label>
                  <motion.textarea
                    whileFocus={{ scale: 1.005 }}
                    name="message"
                    id="message-input"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tulis draf detail projek atau pertanyaan Anda di sini..."
                    className="w-full bg-[#0a0b0d] border border-neutral-800 rounded px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500 transition-colors font-sans resize-none"
                    required
                  />
                </div>

                {errorWord && (
                  <p className="text-xs font-mono text-red-500 tracking-wide text-left">{errorWord}</p>
                )}

                <AnimatePresence>
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: 15 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      className={[
                        'p-4 border rounded flex items-start space-x-3 overflow-hidden',
                        successMethod === 'email'
                          ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                          : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
                      ].join(' ')}
                    >
                      <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5 animate-bounce" />
                      <div>
                        {successMethod === 'email' ? (
                          <>
                            <p className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-300">EMAIL CLIENT TERBUKA!</p>
                            <p className="text-[0.6rem] opacity-80 mt-0.5 leading-normal">
                              Aplikasi email Anda telah dibuka dengan pesan yang sudah terisi. Klik Kirim di email Anda untuk menyelesaikan pengiriman.
                            </p>
                          </>
                        ) : (
                          <>
                            <p className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">PESAN BERHASIL DISIMPAN!</p>
                            <p className="text-[0.6rem] opacity-80 mt-0.5 leading-normal">
                              Pesan Anda tercatat di log pesan di bawah halaman ini.
                            </p>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className={[
                    'w-full py-3.5 rounded font-mono text-xs uppercase tracking-wider font-bold transition-all shadow inline-flex items-center justify-center space-x-2 cursor-pointer',
                    loading
                      ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                      : sendMethod === 'email'
                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/10 hover:shadow-lg'
                        : 'bg-emerald-700 hover:bg-emerald-600 text-white shadow-emerald-600/10 hover:shadow-lg',
                  ].join(' ')}
                  id="contact-submit-btn"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-neutral-500 border-t-white animate-spin" />
                      <span>{sendMethod === 'email' ? 'Membuka Email...' : 'Menyimpan Pesan...'}</span>
                    </>
                  ) : sendMethod === 'email' ? (
                    <>
                      <Mail size={13} />
                      <span>Kirim via Email</span>
                    </>
                  ) : (
                    <>
                      <Send size={13} />
                      <span>Simpan ke Log Pesan</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>

            {/* ── Local message log ── */}
            <AnimatePresence>
              {localMessages.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="bg-[#121318]/40 border border-neutral-800/50 rounded-lg p-6 text-left space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono tracking-wider text-neutral-400 uppercase font-semibold flex items-center gap-2">
                      <Inbox size={12} className="text-emerald-400" />
                      LOG PESAN TERSIMPAN ({localMessages.length})
                    </h4>
                    <p className="text-[0.55rem] text-neutral-500 font-mono tracking-widest uppercase">
                      LocalStorage Active
                    </p>
                  </div>

                  <motion.div layout className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                    <AnimatePresence mode="popLayout">
                      {localMessages.map((msg) => (
                        <motion.div
                          layout
                          initial={{ opacity: 0, x: -25, scale: 0.95 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9, x: 25 }}
                          transition={{ type: 'spring', stiffness: 120, damping: 15 }}
                          key={msg.id}
                          className="p-3.5 bg-[#0a0b0d] border border-neutral-800 rounded flex items-start justify-between gap-4 py-3"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2.5">
                              <span className="text-xs font-sans font-bold text-white uppercase tracking-wide">
                                {msg.name}
                              </span>
                              <span className="text-[0.55rem] font-mono text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10">
                                {msg.timestamp}
                              </span>
                            </div>
                            <p className="text-[0.55rem] font-mono text-neutral-500">{msg.email}</p>
                            <p className="text-[0.6rem] font-bold text-neutral-400 uppercase tracking-tight">{msg.subject}</p>
                            <p className="text-xs text-neutral-400 pl-1 border-l-2 border-indigo-500/40 mt-1 italic whitespace-pre-line leading-relaxed">
                              "{msg.message}"
                            </p>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1, color: 'rgb(248, 113, 113)' }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => deleteMessage(msg.id, e)}
                            className="text-neutral-500 p-1 rounded hover:bg-white/5 transition-colors text-sm flex-shrink-0 cursor-pointer"
                            title="Hapus pesan"
                          >
                            <Trash2 size={13} />
                          </motion.button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
