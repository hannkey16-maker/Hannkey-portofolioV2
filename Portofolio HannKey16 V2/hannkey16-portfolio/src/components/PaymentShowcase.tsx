/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, QrCode, ShieldCheck, Zap, RefreshCw, Layers, Globe, ArrowRight, Award, Flame, Terminal, CheckCircle2 } from 'lucide-react';

interface LogEntry {
  time: string;
  type: 'info' | 'success' | 'warn';
  message: string;
}

export default function PaymentShowcase() {
  const [activeMethod, setActiveMethod] = useState<'card' | 'qris' | 'bank'>('card');
  const [amount, setAmount] = useState<number>(150000);
  const [payState, setPayState] = useState<'idle' | 'processing' | 'success'>('idle');
  const [pinScanned, setPinScanned] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8824');
  const [cardName, setCardName] = useState('HANNKEY CLIENT');
  const [isFlipped, setIsFlipped] = useState(false);

  // Initialize some fake Laravel logs
  useEffect(() => {
    addLog('system', 'Laravel 11 Payment Gateway Engine is responsive on port :3000');
    addLog('system', 'Midtrans API & Stripe SDK initialized successfully');
  }, []);

  const addLog = (type: 'info' | 'success' | 'warn' | 'system', text: string) => {
    const timestamp = new Date().toLocaleTimeString('id-ID', { hour12: false });
    const logType = type === 'system' ? 'info' : type;
    setLogs((prev) => [
      { time: timestamp, type: logType, message: `[Laravel-Gateway] ${text}` },
      ...prev.slice(0, 15)
    ]);
  };

  const handlePay = () => {
    if (payState !== 'idle') return;
    setPayState('processing');
    addLog('info', `Menerima request checkout senilai Rp ${amount.toLocaleString('id-ID')}...`);
    addLog('info', `Menghubungi endpoint Gateway (${activeMethod.toUpperCase()})...`);

    // Step 1: Request tokenized gateway payload
    setTimeout(() => {
      addLog('info', `Payload terverifikasi. Signature key: sha512(hannkey-${amount}-ok)`);
      
      // Step 2: Trigger payment simulation
      setTimeout(() => {
        addLog('success', `Webhook sukses diterima dari Gateway Vendor! Status: HTTP 200 OK`);
        addLog('success', `Database sinkron. Transaksi ID: TX-LARAVEL-${Math.floor(Math.random() * 89999 + 10000)}`);
        setPayState('success');
      }, 1500);

    }, 1000);
  };

  const resetSimulator = () => {
    setPayState('idle');
    setPinScanned(false);
    addLog('info', 'Menyetel ulang simulator transaksi pembelanjaan.');
  };

  const paymentLogos = [
    { name: 'Stripe', url: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg' },
    { name: 'Midtrans', url: 'https://avatars.githubusercontent.com/u/15291244?s=200&v=4' },
    { name: 'QRIS', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_QRIS.svg' },
    { name: 'PayPal', url: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg' },
    { name: 'GoPay', url: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Gopay_logo.svg' },
    { name: 'OVO', url: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Logo_ovo_sweet_green_rgb.svg' },
    { name: 'BCA', url: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg' },
    { name: 'Visa', url: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_2021.svg' },
    { name: 'Mastercard', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard_2019_logo.svg' }
  ];

  return (
    <section id="payment-showcase" className="py-24 bg-[#0d0e11] border-t border-neutral-900 px-6 relative overflow-hidden">
      {/* Visual Accent Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-emerald-500/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full text-emerald-400 text-3xs font-mono tracking-widest uppercase">
            <Flame size={12} className="animate-bounce" />
            <span>FITUR INTERAKTIF UNGGULAN</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
            Gateway Pembayaran Laravel & React
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Eksplorasi simulator gerbang pembayaran riil buatan <span className="text-indigo-400 font-semibold font-mono">HannKey16</span>. Lihat bagaimana data dienskripsi, dialirkan ke server, dan direspons secara kilat.
          </p>
          <div className="w-12 h-1 bg-indigo-500 mx-auto rounded-full" />
        </div>

        {/* Dynamic Payment Gateways Floating Carousel Container (Anti-AI-Slop, extremely human layout) */}
        <div className="w-full overflow-hidden py-4 border-y border-neutral-950 bg-[#0a0b0d]/50 relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0d0e11] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0d0e11] to-transparent z-10 pointer-events-none" />
          
          <div className="flex space-x-6 animate-[infinite-scroll_35s_linear_infinite] whitespace-nowrap items-center w-max">
            {/* Double the logos to make it infinite loop beautifully */}
            {[...paymentLogos, ...paymentLogos, ...paymentLogos].map((logo, index) => (
              <div
                key={index}
                className="inline-flex items-center space-x-3 px-4 py-2.5 bg-neutral-900/60 border border-neutral-800/80 rounded-xl shadow-xl cursor-default hover:scale-105 hover:border-neutral-700 hover:bg-neutral-800/70 transition-all duration-300"
              >
                {/* Genuine Logo White Pill Frame */}
                <div className="w-14 h-8 bg-white rounded-lg flex items-center justify-center p-1.5 overflow-hidden shadow-inner">
                  <img
                    src={logo.url}
                    alt={logo.name}
                    className="max-w-full max-h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-2xs font-mono font-bold tracking-wider text-neutral-300 uppercase">{logo.name}</span>
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              </div>
            ))}
          </div>
        </div>

        {/* Main Grid: Control Station & Output Logs / Physical Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Column 1: Control panel (Laravel settings) */}
          <div className="lg:col-span-7 bg-[#121318] border border-neutral-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/2 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <div>
                  <span className="text-3xs font-mono text-neutral-500 uppercase tracking-widest">GATEWAY INTERFACE</span>
                  <h3 className="text- base sm:text-lg font-sans font-extrabold text-white">Formulir Checkout Interaktif</h3>
                </div>
                <div className="bg-[#0a0b0d] border border-neutral-800 px-3 py-1.5 rounded-md text-3xs font-mono text-indigo-400 flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>SECURE WEBHOOKS</span>
                </div>
              </div>

              {/* Slider for Transaction amount */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-neutral-400 uppercase tracking-wide">Jumlah Pembayaran Simulasi</span>
                  <span className="text-indigo-400 font-bold text-sm">Rp {amount.toLocaleString('id-ID')}</span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="5000000"
                  step="50000"
                  value={amount}
                  onChange={(e) => {
                    setAmount(Number(e.target.value));
                    if(payState === 'success') resetSimulator();
                  }}
                  className="w-full h-1.5 bg-neutral-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  aria-label="Jumlah Pembayaran"
                />
                <div className="flex justify-between text-4xs text-neutral-500 font-mono tracking-wider">
                  <span>RP 50.000</span>
                  <span>RP 2.500.000</span>
                  <span>RP 5.000.000</span>
                </div>
              </div>

              {/* Selector Payment Methods */}
              <div className="space-y-3">
                <span className="text-3xs font-mono text-neutral-400 uppercase tracking-widest block">Metode Pembayaran</span>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => {
                      setActiveMethod('card');
                      if(payState === 'success') resetSimulator();
                    }}
                    className={`p-3.5 border rounded-lg flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                      activeMethod === 'card'
                        ? 'bg-indigo-600/10 border-indigo-500 text-white'
                        : 'bg-[#0a0b0d] border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-700'
                    }`}
                  >
                    <CreditCard size={18} />
                    <span className="text-3xs font-mono uppercase tracking-widest">Kredit Card</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveMethod('qris');
                      if(payState === 'success') resetSimulator();
                    }}
                    className={`p-3.5 border rounded-lg flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                      activeMethod === 'qris'
                        ? 'bg-emerald-600/10 border-emerald-500 text-white'
                        : 'bg-[#0a0b0d] border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-700'
                    }`}
                  >
                    <QrCode size={18} />
                    <span className="text-3xs font-mono uppercase tracking-widest font-bold text-emerald-400">QRIS PAY</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveMethod('bank');
                      if(payState === 'success') resetSimulator();
                    }}
                    className={`p-3.5 border rounded-lg flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                      activeMethod === 'bank'
                        ? 'bg-sky-600/10 border-sky-500 text-white'
                        : 'bg-[#0a0b0d] border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-700'
                    }`}
                  >
                    <Globe size={18} />
                    <span className="text-3xs font-mono uppercase tracking-widest">Transfer</span>
                  </button>
                </div>
              </div>

              {/* Card Inputs or QRIS Visual Frame */}
              <div className="bg-[#0a0b0d] border border-neutral-850 p-5 rounded-lg">
                <AnimatePresence mode="wait">
                  {activeMethod === 'card' && (
                    <motion.div
                      key="card-inputs"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label htmlFor="card-number-input" className="text-4xs font-mono text-neutral-500 uppercase tracking-widest block">NOMOR KARTU DEBIT</label>
                          <input
                            type="text"
                            id="card-number-input"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="4532 8821 9912 8824"
                            className="w-full bg-[#121318] border border-neutral-800 rounded px-3.5 py-2 text-xs text-white placeholder-neutral-700 font-mono focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                        <div className="space-y-1">
                          <label htmlFor="card-name-input" className="text-4xs font-mono text-neutral-500 uppercase tracking-widest block">NAMA PEMILIK KARTU</label>
                          <input
                            type="text"
                            id="card-name-input"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            placeholder="HANNKEY CLIENT"
                            className="w-full bg-[#121318] border border-neutral-800 rounded px-3.5 py-2 text-xs text-white placeholder-neutral-700 font-sans focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-4xl font-mono text-neutral-600 uppercase tracking-widest pt-2.5 border-t border-neutral-900">
                        <span className="text-4xs text-neutral-500 font-mono uppercase tracking-[0.25em]">PROTECTED BY STRIPE 3-D SECURE v2</span>
                        <ShieldCheck size={14} className="text-indigo-500" />
                      </div>
                    </motion.div>
                  )}

                  {activeMethod === 'qris' && (
                    <motion.div
                      key="qris-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col sm:flex-row items-center justify-between gap-6"
                    >
                      {/* Interactive pulsing QR box with QRIS branding centered */}
                      <div className="relative w-36 h-36 bg-white p-2.5 rounded-xl flex items-center justify-center shadow-2xl border-2 border-emerald-400 mt-2 sm:mt-0 overflow-hidden">
                        {/* Red Scanning Line move animation */}
                        <div className="absolute left-0 right-0 h-0.5 bg-rose-500 shadow-md shadow-rose-500/50 animate-[scan_2s_ease-in-out_infinite] z-20 pointer-events-none" />
                        
                        <div className="grid grid-cols-4 gap-1.5 w-full h-full opacity-90 relative z-10">
                          {Array.from({ length: 16 }).map((_, i) => (
                            <div
                              key={i}
                              className={`rounded-xs ${
                                (i % 3 === 0 || i % 7 === 1 || i === 0 || i === 15) ? 'bg-neutral-900' : 'bg-transparent'
                              }`}
                            />
                          ))}
                        </div>
                        
                        {/* Centered QRIS real branding logo badge */}
                        <div className="absolute inset-0 m-auto w-10 h-10 bg-white border border-neutral-200 shadow-md rounded-md flex items-center justify-center p-1.5 z-20">
                          <img
                            src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_QRIS.svg"
                            alt="QRIS Badge"
                            className="max-w-full max-h-full object-contain"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>

                      <div className="space-y-2 text-left flex-1">
                        <div className="inline-flex items-center space-x-1.5 bg-emerald-500/10 px-2 py-0.5 rounded text-4xs font-mono text-emerald-400 uppercase tracking-wider">
                          <CheckCircle2 size={10} />
                          <span>QRIS STANDAR NASIONAL</span>
                        </div>
                        <h4 className="text-xs font-sans font-bold text-white uppercase tracking-wide">Pindai QR Code via Aplikasi Seluler</h4>
                        <p className="text-4xs sm:text-3xs text-neutral-400 font-normal leading-relaxed">
                          Mendukung seluruh app dompet digital Indonesia (GoPay, OVO, ShopeePay, LinkAja, DANA) maupun mobile banking terkemuka tanpa charge biaya administrasi tambahan.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {activeMethod === 'bank' && (
                    <motion.div
                      key="bank-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3 font-mono text-xs"
                    >
                      <div className="p-3 bg-neutral-900/50 border border-neutral-800 rounded flex items-center justify-between">
                        <span className="text-neutral-500 uppercase tracking-wider text-2xs">BANK TUJUAN</span>
                        <span className="text-white font-bold uppercase tracking-widest text-2xs">BCA VIRTUAL ACCOUNT</span>
                      </div>
                      <div className="p-3 bg-neutral-900/50 border border-neutral-800 rounded flex items-center justify-between">
                        <span className="text-neutral-500 uppercase tracking-wider text-2xs">NOMOR VIRTUAL</span>
                        <span className="text-indigo-400 font-bold uppercase tracking-widest text-2xs">8824 1616 9904 1121</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Simlator triggers */}
            <div className="pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="text-left">
                <p className="text-4xs text-neutral-500 font-mono uppercase tracking-widest">DIKIRIM KE ALAMAT</p>
                <code className="text-3xs font-mono text-indigo-300">https://hannkey16.dev/api/v1/checkout</code>
              </div>

              <div className="flex items-center gap-2">
                {payState !== 'idle' && (
                  <button
                    onClick={resetSimulator}
                    className="p-3 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white rounded border border-neutral-800 transition-all cursor-pointer"
                    title="Ulangi"
                  >
                    <RefreshCw size={14} className={payState === 'processing' ? 'animate-spin' : ''} />
                  </button>
                )}
                <button
                  onClick={handlePay}
                  disabled={payState !== 'idle'}
                  className={`px-6 py-3 rounded font-mono text-xs uppercase tracking-wider font-bold inline-flex items-center space-x-2 transition-all cursor-pointer shadow-lg w-full sm:w-auto justify-center ${
                    payState === 'idle'
                      ? 'bg-indigo-600 hover:bg-emerald-600 hover:scale-[1.03] text-white shadow-indigo-600/20'
                      : payState === 'processing'
                      ? 'bg-neutral-900 text-neutral-500 cursor-not-allowed border border-neutral-800'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  {payState === 'idle' ? (
                    <>
                      <span>Bayar Simulasi</span>
                      <ArrowRight size={14} />
                    </>
                  ) : payState === 'processing' ? (
                    <>
                      <div className="w-4.5 h-4.5 rounded-full border-2 border-neutral-500 border-t-white animate-spin" />
                      <span>Mengamankan Sinyal...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={14} className="animate-bounce" />
                      <span>Selesai!</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Gorgeous Virtual physical components / console window logs (Highly satisfying interactive output) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* 3D Physical Mockup Card (With hover floating movements) */}
            <div
              className="w-full h-52 relative group cursor-pointer select-none perspective"
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <div
                className={`w-full h-full relative duration-500 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front side card */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-indigo-700 via-purple-800 to-indigo-950 rounded-xl p-6 flex flex-col justify-between border border-white/10 shadow-lg backface-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none" />
                  
                  {/* Card logos */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-8 bg-amber-400/20 rounded-md border-2 border-amber-300/40 flex items-center justify-center">
                      <div className="grid grid-cols-2 gap-0.5 w-6 h-4 opacity-50">
                        <div className="bg-amber-300 rounded-2xs" />
                        <div className="bg-amber-300 rounded-2xs" />
                        <div className="bg-amber-300 rounded-2xs" />
                        <div className="bg-amber-300 rounded-2xs" />
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-white text-3xs font-bold uppercase tracking-widest italic opacity-75">
                        HANNKEY
                      </span>
                      <img
                        src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_2021.svg"
                        alt="Visa Logo"
                        className="h-3.5 object-contain brightness-0 invert opacity-90"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  {/* Card number display state */}
                  <div className="space-y-4 text-left">
                    <span className="font-mono text-white tracking-[0.22em] text-sm sm:text-base font-semibold block">
                      {cardNumber || '4532 •••• •••• 8824'}
                    </span>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-4xs text-white/40 block font-mono uppercase tracking-widest">PEMILIK KARTU</span>
                        <span className="text-2xs font-mono font-medium text-white/90 uppercase tracking-wide">
                          {cardName || 'HANNKEY CLIENT'}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-4xs text-white/40 block font-mono uppercase tracking-widest">VALID THRU</span>
                        <span className="text-2xs font-mono font-semibold text-white">09/29</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back side card */}
                <div className="absolute inset-0 w-full h-full bg-[#181a20] rounded-xl p-6 flex flex-col justify-between border border-neutral-800 shadow-xl rotate-y-180 backface-hidden text-left">
                  <div className="w-full h-8 bg-black -mx-6 mt-1" />
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1 h-8 bg-neutral-800 rounded flex items-center justify-end px-3 font-mono text-neutral-400 text-xs italic tracking-widest">
                        •••• •••• ••••
                      </div>
                      <div className="w-12 h-8 bg-white text-neutral-900 font-mono font-bold text-xs flex items-center justify-center rounded">
                        121
                      </div>
                    </div>
                    <p className="text-4xs text-neutral-500 font-mono uppercase tracking-wider text-center">
                      KARTU SIMULASI DEBIT KHUSUS HUBUNGI KODE INTERAKTIF SEWA. JANGAN MASUKKAN DATA ASLI.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Laravel/Back-end Logs Drawer (Highly detailed technical simulation output) */}
            <div className="flex-1 bg-neutral-950 border border-neutral-900 rounded-xl p-4 flex flex-col h-[230px] shadow-inner font-mono text-2xs text-left">
              {/* Header inside console logs */}
              <div className="flex items-center justify-between border-b border-neutral-900 pb-2 mb-2 text-3xs text-neutral-500 uppercase tracking-wider">
                <span className="flex items-center space-x-1">
                  <Terminal size={12} className="text-indigo-400" />
                  <span>Laravel Webhook Router Log</span>
                </span>
                <span className="text-emerald-400">ONLINE</span>
              </div>

              {/* Logs loop */}
              <div className="flex-1 overflow-y-auto space-y-2 select-text custom-scroll">
                <AnimatePresence>
                  {logs.map((log, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`leading-normal border-l-2 pl-2 ${
                        log.type === 'success'
                          ? 'border-emerald-500 text-emerald-400'
                          : log.type === 'warn'
                          ? 'border-amber-500 text-amber-400'
                          : 'border-indigo-500 text-neutral-400'
                      }`}
                    >
                      <span className="text-neutral-600 block sm:inline mr-1.5 font-sans">[{log.time}]</span>
                      <span>{log.message}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Console status footer details */}
              <div className="border-t border-neutral-900 pt-2 mt-2 flex items-center justify-between text-4xs text-neutral-650 uppercase tracking-widest">
                <span>SIMULATED ON CLOUD RUN</span>
                <span>SIG_VALID=TRUE</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Styled utilities injection directly inside page component */}
      <style>{`
        .perspective {
          perspective: 1000px;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        @keyframes scan {
          0%, 100% { top: 0%; }
          50% { top: 100%; }
        }
        @keyframes infinite-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>

    </section>
  );
}
