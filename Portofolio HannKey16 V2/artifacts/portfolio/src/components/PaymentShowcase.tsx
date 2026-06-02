import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, QrCode, ShieldCheck, Zap, RefreshCw, Globe, ArrowRight, Flame, CheckCircle2 } from 'lucide-react';

interface LogEntry {
  time: string;
  type: 'info' | 'success' | 'warn';
  message: string;
}

export default function PaymentShowcase() {
  const [activeMethod, setActiveMethod] = useState<'card' | 'qris' | 'bank'>('card');
  const [amount, setAmount] = useState<number>(150000);
  const [payState, setPayState] = useState<'idle' | 'processing' | 'success'>('idle');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8824');
  const [cardName, setCardName] = useState('HANNKEY CLIENT');
  const [isFlipped, setIsFlipped] = useState(false);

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

    setTimeout(() => {
      addLog('info', `Payload terverifikasi. Signature key: sha512(hannkey-${amount}-ok)`);
      
      setTimeout(() => {
        addLog('success', `Webhook sukses diterima dari Gateway Vendor! Status: HTTP 200 OK`);
        addLog('success', `Database sinkron. Transaksi ID: TX-LARAVEL-${Math.floor(Math.random() * 89999 + 10000)}`);
        setPayState('success');
      }, 1500);

    }, 1000);
  };

  const resetSimulator = () => {
    setPayState('idle');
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-emerald-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full text-emerald-400 text-[0.55rem] font-mono tracking-widest uppercase">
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

        <div className="w-full overflow-hidden py-4 border-y border-neutral-950 bg-[#0a0b0d]/50 relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0d0e11] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0d0e11] to-transparent z-10 pointer-events-none" />
          
          <div className="flex space-x-6 animate-[infinite-scroll_35s_linear_infinite] whitespace-nowrap items-center w-max">
            {[...paymentLogos, ...paymentLogos, ...paymentLogos].map((logo, index) => (
              <div
                key={index}
                className="inline-flex items-center space-x-3 px-4 py-2.5 bg-neutral-900/60 border border-neutral-800/80 rounded-xl shadow-xl cursor-default hover:scale-105 hover:border-neutral-700 hover:bg-neutral-800/70 transition-all duration-300"
              >
                <div className="w-14 h-8 bg-white rounded-lg flex items-center justify-center p-1.5 overflow-hidden shadow-inner">
                  <img
                    src={logo.url}
                    alt={logo.name}
                    className="max-w-full max-h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[0.6rem] font-mono font-bold tracking-wider text-neutral-300 uppercase">{logo.name}</span>
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          <div className="lg:col-span-7 bg-[#121318] border border-neutral-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/[0.02] rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <div>
                  <span className="text-[0.55rem] font-mono text-neutral-500 uppercase tracking-widest">GATEWAY INTERFACE</span>
                  <h3 className="text-base sm:text-lg font-sans font-extrabold text-white">Formulir Checkout Interaktif</h3>
                </div>
                <div className="bg-[#0a0b0d] border border-neutral-800 px-3 py-1.5 rounded-md text-[0.55rem] font-mono text-indigo-400 flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>SECURE WEBHOOKS</span>
                </div>
              </div>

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
                <div className="flex justify-between text-[0.5rem] text-neutral-500 font-mono tracking-wider">
                  <span>RP 50.000</span>
                  <span>RP 2.500.000</span>
                  <span>RP 5.000.000</span>
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[0.55rem] font-mono text-neutral-400 uppercase tracking-widest block">Metode Pembayaran</span>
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
                    <span className="text-[0.55rem] font-mono uppercase tracking-widest">Kredit Card</span>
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
                    <span className="text-[0.55rem] font-mono uppercase tracking-widest font-bold text-emerald-400">QRIS PAY</span>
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
                    <span className="text-[0.55rem] font-mono uppercase tracking-widest">Transfer</span>
                  </button>
                </div>
              </div>

              <div className="bg-[#0a0b0d] border border-neutral-800 p-5 rounded-lg">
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
                          <label htmlFor="card-number-input" className="text-[0.5rem] font-mono text-neutral-500 uppercase tracking-widest block">NOMOR KARTU DEBIT</label>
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
                          <label htmlFor="card-name-input" className="text-[0.5rem] font-mono text-neutral-500 uppercase tracking-widest block">NAMA PEMILIK KARTU</label>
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
                      <div className="flex items-center justify-between text-neutral-600 uppercase tracking-widest pt-2.5 border-t border-neutral-900">
                        <span className="text-[0.5rem] text-neutral-500 font-mono uppercase tracking-[0.25em]">PROTECTED BY STRIPE 3-D SECURE v2</span>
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
                      <div className="relative w-36 h-36 bg-white p-2.5 rounded-xl flex items-center justify-center shadow-2xl border-2 border-emerald-400 mt-2 sm:mt-0 overflow-hidden">
                        <div className="absolute left-0 right-0 h-0.5 bg-rose-500 shadow-md shadow-rose-500/50 animate-[scan_2s_ease-in-out_infinite] z-20 pointer-events-none" />
                        
                        <div className="grid grid-cols-4 gap-1.5 w-full h-full opacity-90 relative z-10">
                          {Array.from({ length: 16 }).map((_, i) => (
                            <div
                              key={i}
                              className={`rounded-sm ${
                                (i % 3 === 0 || i % 7 === 1 || i === 0 || i === 15) ? 'bg-neutral-900' : 'bg-transparent'
                              }`}
                            />
                          ))}
                        </div>
                        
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
                        <div className="inline-flex items-center space-x-1.5 bg-emerald-500/10 px-2 py-0.5 rounded text-[0.5rem] font-mono text-emerald-400 uppercase tracking-wider">
                          <CheckCircle2 size={10} />
                          <span>QRIS STANDAR NASIONAL</span>
                        </div>
                        <h4 className="text-xs font-sans font-bold text-white uppercase tracking-wide">Pindai QR Code via Aplikasi Seluler</h4>
                        <p className="text-[0.5rem] sm:text-[0.55rem] text-neutral-400 font-normal leading-relaxed">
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
                        <span className="text-neutral-500 uppercase tracking-wider text-[0.6rem]">BANK TUJUAN</span>
                        <span className="text-white font-bold uppercase tracking-widest text-[0.6rem]">BCA VIRTUAL ACCOUNT</span>
                      </div>
                      <div className="p-3 bg-neutral-900/50 border border-neutral-800 rounded flex items-center justify-between">
                        <span className="text-neutral-500 uppercase tracking-wider text-[0.6rem]">NOMOR VIRTUAL</span>
                        <span className="text-indigo-400 font-bold uppercase tracking-widest text-[0.6rem]">8824 1616 9904 1121</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="text-left">
                <p className="text-[0.5rem] text-neutral-500 font-mono uppercase tracking-widest">DIKIRIM KE ALAMAT</p>
                <code className="text-[0.55rem] font-mono text-indigo-300">https://hannkey16.dev/api/v1/checkout</code>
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
                      <div className="w-4 h-4 rounded-full border-2 border-neutral-500 border-t-white animate-spin" />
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

          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div
              className="w-full h-52 relative group cursor-pointer select-none perspective"
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <div
                className={`w-full h-full relative duration-500 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-indigo-700 via-purple-800 to-indigo-950 rounded-xl p-6 flex flex-col justify-between border border-white/10 shadow-lg backface-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none" />
                  
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-8 bg-amber-400/20 rounded-md border-2 border-amber-300/40 flex items-center justify-center">
                      <div className="grid grid-cols-2 gap-0.5 w-6 h-4 opacity-50">
                        <div className="bg-amber-300 rounded-sm" />
                        <div className="bg-amber-300 rounded-sm" />
                        <div className="bg-amber-300 rounded-sm" />
                        <div className="bg-amber-300 rounded-sm" />
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-white text-[0.55rem] font-bold uppercase tracking-widest italic opacity-75">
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

                  <div className="space-y-2">
                    <p className="font-mono text-white/90 text-base tracking-[0.3em] font-bold">
                      {cardNumber}
                    </p>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-[0.5rem] text-white/40 font-mono uppercase tracking-widest">CARD HOLDER</p>
                        <p className="text-sm font-mono font-bold text-white uppercase tracking-wider">{cardName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[0.5rem] text-white/40 font-mono uppercase tracking-widest">EXPIRES</p>
                        <p className="text-sm font-mono font-bold text-white">12/27</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-neutral-800 via-neutral-900 to-neutral-950 rounded-xl flex flex-col justify-between border border-white/10 shadow-lg backface-hidden rotate-y-180">
                  <div className="w-full h-10 bg-neutral-950 mt-8" />
                  <div className="px-6 pb-6 space-y-4">
                    <div className="bg-white h-10 rounded flex items-center justify-end px-4">
                      <div className="w-14 h-6 bg-neutral-200 rounded-sm text-center text-xs font-mono font-bold text-neutral-800 flex items-center justify-center">
                        ***
                      </div>
                    </div>
                    <p className="text-[0.5rem] font-mono text-neutral-400 text-center leading-relaxed">
                      Kartu ini adalah properti HannKey Portfolio. Klik untuk balik ke depan.
                    </p>
                    <div className="flex justify-end">
                      <Zap size={16} className="text-indigo-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 bg-[#0a0b0d] border border-neutral-800 rounded-xl p-4 font-mono text-xs overflow-hidden flex flex-col">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800 mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[0.55rem] text-neutral-400 uppercase tracking-widest font-mono">LARAVEL GATEWAY LOG</span>
                </div>
                <span className="text-[0.5rem] text-neutral-600 font-mono">{logs.length} entries</span>
              </div>
              
              <div className="flex-1 space-y-1.5 overflow-y-auto max-h-[200px]">
                {logs.length === 0 ? (
                  <p className="text-[0.55rem] text-neutral-600 font-mono italic">Menunggu aktivitas gateway...</p>
                ) : (
                  logs.map((log, i) => (
                    <div key={i} className="flex items-start space-x-2 text-[0.55rem]">
                      <span className="text-neutral-600 flex-shrink-0">{log.time}</span>
                      <span className={`flex-shrink-0 uppercase font-bold ${
                        log.type === 'success' ? 'text-emerald-400' :
                        log.type === 'warn' ? 'text-yellow-400' :
                        'text-indigo-400'
                      }`}>[{log.type}]</span>
                      <span className="text-neutral-300 leading-relaxed break-all">{log.message}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
