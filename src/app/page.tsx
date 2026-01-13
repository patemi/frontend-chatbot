'use client';

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  Bot,
  BarChart3,
  Brain,
  Users,
  Shield,
  ArrowRight,
  Check,
  Sparkles,
  Zap,
  Clock,
  TrendingUp,
  Play,
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Star,
  Quote,
  Send,
  Settings,
  FileText
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// =============================================
// FLOATING WHATSAPP DEMO BUTTON
// =============================================
function FloatingWhatsAppDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: string, text: string }[]>([]);
  const [inputValue, setInputValue] = useState('');

  const demoResponses: { [key: string]: string } = {
    'halo': 'Halo Kak! 👋 Selamat datang di Astheron. Ada yang bisa aku bantu hari ini?',
    'harga': 'Kami punya 3 paket:\n\n💡 Starter: Rp 490K/bln\n⭐ Pro: Rp 1.49M/bln\n🏢 Enterprise: Custom\n\nMau aku jelaskan detail fiturnya?',
    'fitur': 'Fitur unggulan kami:\n\n✅ AI 24/7 Response\n✅ Memory Percakapan\n✅ Multi-bahasa\n✅ Analytics Real-time\n✅ Knowledge Base\n\nAda fitur tertentu yang mau ditanyakan?',
    'default': 'Terima kasih pertanyaannya! 😊\n\nUntuk info lebih lanjut, tim kami siap membantu.\n\nMau jadwalkan demo gratis?'
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg = inputValue.toLowerCase();
    setMessages(prev => [...prev, { role: 'user', text: inputValue }]);
    setInputValue('');

    setTimeout(() => {
      let response = demoResponses['default'];
      if (userMsg.includes('halo') || userMsg.includes('hai') || userMsg.includes('hi')) {
        response = demoResponses['halo'];
      } else if (userMsg.includes('harga') || userMsg.includes('biaya') || userMsg.includes('paket')) {
        response = demoResponses['harga'];
      } else if (userMsg.includes('fitur') || userMsg.includes('bisa apa')) {
        response = demoResponses['fitur'];
      }
      setMessages(prev => [...prev, { role: 'bot', text: response }]);
    }, 800);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-white rounded-full shadow-lg shadow-white/20 flex items-center justify-center group hover:scale-110 transition-transform"
      >
        <MessageSquare className="w-7 h-7 text-neutral-900" />
        <span className="absolute -top-2 -right-2 w-6 h-6 bg-neutral-800 rounded-full text-white text-xs flex items-center justify-center animate-pulse">
          AI
        </span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-80 bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-700 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-neutral-900 font-semibold">Aron AIx</div>
                  <div className="text-neutral-500 text-xs flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Online
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-neutral-500 hover:text-neutral-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-64 overflow-y-auto p-4 space-y-3 bg-neutral-950">
              {messages.length === 0 && (
                <div className="text-center text-neutral-500 text-sm py-8">
                  Coba kirim pesan!<br />
                  Contoh: "Halo", "Harga", "Fitur"
                </div>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm whitespace-pre-line ${msg.role === 'user'
                    ? 'bg-white text-neutral-900 rounded-br-none'
                    : 'bg-neutral-800 text-neutral-200 rounded-bl-none'
                    }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-neutral-800 bg-neutral-900">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ketik pesan..."
                  className="flex-1 bg-neutral-800 text-white text-sm px-4 py-2.5 rounded-xl outline-none focus:ring-2 ring-white/20"
                />
                <button
                  onClick={handleSend}
                  className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-neutral-900 hover:bg-neutral-200 transition"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// =============================================
// PREMIUM NAVIGATION
// =============================================
function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'
        }`}
    >
      <div className="mx-4">
        <div className={`max-w-7xl mx-auto backdrop-blur-xl rounded-2xl border border-neutral-800 px-6 py-3 transition-all ${scrolled ? 'bg-neutral-900/90 shadow-lg shadow-black/20' : 'bg-white/5'
          }`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/logo.png"
                alt="Astheron Technologies"
                width={44}
                height={44}
                className="rounded-xl shadow-lg group-hover:shadow-white/20 transition-shadow"
              />
              <div>
                <span className="text-xl font-bold text-white">
                  Astheron
                </span>
                <span className="block text-[10px] text-neutral-500 uppercase tracking-widest">Technologies</span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center">
              <div className="flex items-center bg-neutral-800/50 rounded-xl p-1.5 mr-6">
                {['Produk', 'Cara Kerja', 'Harga', 'Testimonial'].map((item) => (
                  <Link
                    key={item}
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="px-4 py-2 text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                  >
                    {item}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-5 py-2.5 text-sm font-medium text-neutral-400 hover:text-white transition"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="group px-6 py-2.5 text-sm font-semibold text-neutral-900 bg-white hover:bg-neutral-200 rounded-xl transition-all shadow-lg shadow-white/10"
                >
                  <span className="flex items-center gap-2">
                    Coba Gratis
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-white rounded-lg hover:bg-white/10"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mt-4 pt-4 border-t border-neutral-800"
              >
                <div className="space-y-2 mb-4">
                  {['Produk', 'Cara Kerja', 'Harga', 'Testimonial'].map((item) => (
                    <Link
                      key={item}
                      href={`#${item.toLowerCase().replace(' ', '-')}`}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 text-neutral-400 hover:text-white hover:bg-white/5 rounded-xl transition"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Link href="/login" className="flex-1 py-3 text-center text-neutral-400 border border-neutral-700 rounded-xl">
                    Masuk
                  </Link>
                  <Link href="/register" className="flex-1 py-3 text-center text-neutral-900 bg-white rounded-xl font-semibold">
                    Coba Gratis
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
}

// =============================================
// HERO SECTION
// =============================================
function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-neutral-800/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-neutral-700/20 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Announcement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-neutral-700">
              <span className="flex items-center gap-1.5 text-white text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                Baru
              </span>
              <span className="text-neutral-400 text-sm">Aron AI v2.0 — 10x lebih cerdas dengan memory canggih</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              <span className="text-white">CS AI yang Bekerja</span>
              <br />
              <span className="text-neutral-400">Sementara Anda Tidur</span>
            </h1>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto leading-relaxed">
              Tingkatkan kepuasan pelanggan hingga <span className="text-white font-semibold">98%</span> dengan AI yang merespons
              dalam <span className="text-white font-semibold">&lt;2 detik</span>, 24 jam sehari, 365 hari setahun.
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link
              href="/register"
              className="group px-8 py-4 text-lg font-semibold text-neutral-900 bg-white hover:bg-neutral-200 rounded-2xl transition-all shadow-lg shadow-white/10"
            >
              <span className="flex items-center gap-2">
                Mulai Trial 14 Hari — Gratis
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <button className="group flex items-center gap-3 px-8 py-4 text-lg font-medium text-neutral-400 hover:text-white rounded-2xl border border-neutral-700 hover:border-neutral-600 hover:bg-white/5 transition-all">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition">
                <Play className="w-4 h-4 fill-current" />
              </div>
              Lihat Demo 2 Menit
            </button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center items-center gap-8 mb-16"
          >
            <div className="flex items-center gap-2 text-neutral-600">
              <Shield className="w-5 h-5" />
              <span className="text-sm">GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-600">
              <Check className="w-5 h-5" />
              <span className="text-sm">ISO 27001</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-600">
              <Zap className="w-5 h-5" />
              <span className="text-sm">99.9% Uptime</span>
            </div>
            <div className="flex items-center gap-1 text-amber-400">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              <span className="text-sm text-neutral-500 ml-1">4.9/5 (500+ reviews)</span>
            </div>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            style={{ y }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-neutral-700/20 via-neutral-800/10 to-neutral-700/20 rounded-3xl blur-2xl" />
            <div className="relative bg-neutral-900/80 backdrop-blur-xl rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl">
              {/* Browser Chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-neutral-800/50 border-b border-neutral-700">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-neutral-700 rounded-lg px-4 py-1.5 text-sm text-neutral-400 text-center flex items-center justify-center gap-2">
                    <Shield className="w-3 h-3 text-white" />
                    dashboard.astheron.tech
                  </div>
                </div>
              </div>

              {/* Dashboard Preview */}
              <div className="grid md:grid-cols-3 gap-4 p-6">
                {/* Stats Cards */}
                <div className="md:col-span-2 grid grid-cols-3 gap-4">
                  {[
                    { label: 'Pesan Hari Ini', value: '1,284', change: '+12%' },
                    { label: 'Respons Rate', value: '98.5%', change: '+2%' },
                    { label: 'Avg Response', value: '1.8s', change: '-0.3s' },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-neutral-800/50 rounded-xl p-4">
                      <div className="text-neutral-500 text-xs mb-1">{stat.label}</div>
                      <div className="text-2xl font-bold text-white">{stat.value}</div>
                      <div className="text-xs text-neutral-400">{stat.change}</div>
                    </div>
                  ))}
                </div>

                {/* Live Chat */}
                <div className="bg-neutral-800/50 rounded-xl p-4 row-span-2">
                  <div className="text-white font-medium mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Live Chat
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="bg-neutral-700/50 text-neutral-300 px-3 py-2 rounded-xl rounded-tl-none">
                      Halo, mau tanya paket Silver
                    </div>
                    <div className="bg-white/10 text-white px-3 py-2 rounded-xl rounded-tr-none text-right">
                      Paket Silver Rp 1.49M/bln dengan unlimited chat! 🚀
                    </div>
                  </div>
                </div>

                {/* Chart */}
                <div className="md:col-span-2 bg-neutral-800/50 rounded-xl p-4">
                  <div className="text-white font-medium mb-3">Volume Pesan 7 Hari</div>
                  <div className="flex items-end gap-2 h-20">
                    {[40, 65, 45, 80, 55, 90, 75].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 1 + i * 0.1 }}
                        className="flex-1 bg-gradient-to-t from-neutral-600 to-neutral-400 rounded-t-lg"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// =============================================
// PRODUCTS SECTION
// =============================================
const products = [
  {
    icon: Bot,
    title: 'Aron AI Assistant',
    description: 'AI yang memahami konteks, mengingat percakapan, dan berbicara selayaknya CS profesional Anda.',
    features: ['Natural Language', 'Context Memory', 'Multi-bahasa'],
  },
  {
    icon: Brain,
    title: 'Knowledge Base',
    description: 'Latih AI dengan FAQ, katalog produk, dan SOP bisnis Anda untuk respons yang akurat.',
    features: ['Custom Training', 'Auto-Learn', 'Document Upload'],
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Dashboard real-time untuk memantau performa CS dan kepuasan pelanggan.',
    features: ['Real-time Metrics', 'Sentiment Analysis', 'Export Reports'],
  },
];

function ProductsSection() {
  return (
    <section id="produk" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-neutral-700 mb-6">
            <Zap className="w-4 h-4 text-white" />
            <span className="text-sm text-neutral-300">Produk Unggulan</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Solusi Lengkap untuk
            <br />
            <span className="text-neutral-400">Customer Service Modern</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative h-full bg-neutral-900/50 backdrop-blur-xl rounded-3xl border border-neutral-800 p-8 hover:border-neutral-600 transition-colors">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-lg">
                  <product.icon className="w-8 h-8 text-neutral-900" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{product.title}</h3>
                <p className="text-neutral-500 mb-6">{product.description}</p>

                <div className="flex flex-wrap gap-2">
                  {product.features.map((feature) => (
                    <span key={feature} className="px-3 py-1 bg-neutral-800 rounded-full text-xs text-neutral-400">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =============================================
// HOW IT WORKS SECTION
// =============================================
const steps = [
  {
    number: '01',
    title: 'Hubungkan WhatsApp',
    description: 'Scan QR code, WhatsApp Business Anda langsung terhubung dalam 2 menit.',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'Latih AI Anda',
    description: 'Upload FAQ, dokumen produk, dan aturan bisnis. AI belajar dalam hitungan menit.',
    icon: Brain,
  },
  {
    number: '03',
    title: 'Go Live!',
    description: 'AI mulai membalas pesan pelanggan secara otomatis. Anda tinggal pantau dashboard.',
    icon: Zap,
  },
];

function HowItWorksSection() {
  return (
    <section id="cara-kerja" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-neutral-700 mb-6">
            <Settings className="w-4 h-4 text-white" />
            <span className="text-sm text-neutral-300">Setup Mudah</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Live dalam <span className="text-neutral-400">10 Menit</span>
          </h2>
          <p className="text-lg text-neutral-500 max-w-xl mx-auto">
            Tidak perlu coding. Tidak perlu tim IT. Cukup 3 langkah sederhana.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative group"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px bg-gradient-to-r from-neutral-700 to-transparent" />
              )}

              <div className="relative bg-neutral-900/50 backdrop-blur rounded-2xl border border-neutral-800 p-8 text-center hover:border-neutral-600 transition-colors">
                <div className="text-6xl font-bold text-neutral-800 absolute top-4 right-4 group-hover:text-neutral-700 transition">
                  {step.number}
                </div>
                <div className="w-16 h-16 mx-auto rounded-2xl bg-white flex items-center justify-center mb-6 shadow-lg">
                  <step.icon className="w-8 h-8 text-neutral-900" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-neutral-500">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =============================================
// PRICING SECTION
// =============================================
const pricing = [
  {
    name: 'Starter',
    price: 'Rp 490.000',
    period: '/bulan',
    description: 'Untuk bisnis kecil yang baru memulai',
    features: ['1 Nomor WhatsApp', '1.000 pesan/bulan', 'Basic AI', 'Email support'],
    cta: 'Mulai Trial',
    popular: false,
  },
  {
    name: 'Professional',
    price: 'Rp 1.490.000',
    period: '/bulan',
    description: 'Untuk bisnis berkembang dengan kebutuhan lebih',
    features: ['5 Nomor WhatsApp', '10.000 pesan/bulan', 'Advanced AI + RAG', 'Priority support', 'Custom knowledge base', 'Team collaboration'],
    cta: 'Mulai Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Solusi khusus untuk korporasi besar',
    features: ['Unlimited WhatsApp', 'Unlimited pesan', 'Custom AI training', 'Dedicated support', 'SSO & API access', 'SLA guarantee'],
    cta: 'Hubungi Sales',
    popular: false,
  },
];

function PricingSection() {
  return (
    <section id="harga" className="py-24 relative">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neutral-800/10 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Investasi untuk
            <span className="text-neutral-400"> Pertumbuhan</span>
          </h2>
          <p className="text-lg text-neutral-500">
            Pilih paket yang sesuai. Semua termasuk trial 14 hari gratis.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricing.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 ${plan.popular
                ? 'bg-white text-neutral-900 shadow-2xl shadow-white/10'
                : 'bg-neutral-900/50 border border-neutral-800'
                }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="px-4 py-1.5 rounded-full bg-neutral-900 text-white text-sm font-semibold shadow-lg">
                    Paling Populer
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-xl font-bold mb-2 ${plan.popular ? 'text-neutral-900' : 'text-white'}`}>{plan.name}</h3>
                <p className={`text-sm ${plan.popular ? 'text-neutral-600' : 'text-neutral-500'}`}>{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className={`text-4xl font-bold ${plan.popular ? 'text-neutral-900' : 'text-white'}`}>{plan.price}</span>
                <span className={plan.popular ? 'text-neutral-600' : 'text-neutral-500'}>{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-neutral-900' : 'text-white'}`} />
                    <span className={`text-sm ${plan.popular ? 'text-neutral-700' : 'text-neutral-400'}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.cta === 'Hubungi Sales' ? 'https://wa.me/6285742303620' : '/register'}
                target={plan.cta === 'Hubungi Sales' ? '_blank' : undefined}
                className={`w-full py-3.5 rounded-xl font-semibold transition text-center block ${plan.popular
                  ? 'bg-neutral-900 text-white hover:bg-neutral-800'
                  : 'bg-white text-neutral-900 hover:bg-neutral-200'
                  }`}>
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =============================================
// TESTIMONIALS SECTION
// =============================================
const testimonials = [
  {
    name: 'Budi Santoso',
    role: 'CEO, TokoBaju.id',
    content: 'Setelah pakai Astheron, tim CS kami bisa fokus ke masalah kompleks. 80% pertanyaan rutin sudah ditangani AI dengan sangat baik.',
    rating: 5,
    highlight: '80% efisiensi'
  },
  {
    name: 'Sarah Wijaya',
    role: 'Founder, SarahBeauty',
    content: 'Pelanggan sering kaget pas tau yang balas itu AI. Responsnya natural banget dan selalu ingat riwayat chat sebelumnya!',
    rating: 5,
    highlight: 'Natural & Memorable'
  },
  {
    name: 'Andi Pratama',
    role: 'Operations Manager, KedaiKopi',
    content: 'Order lewat WhatsApp naik 40% sejak pakai Astheron. Customer lebih nyaman karena respon cepat 24 jam.',
    rating: 5,
    highlight: '+40% order'
  },
];

function TestimonialsSection() {
  return (
    <section id="testimonial" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
            <Star className="w-4 h-4 text-amber-400 fill-current" />
            <span className="text-sm text-amber-300">Testimonial</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Dipercaya <span className="text-neutral-400">500+</span> Bisnis Indonesia
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-neutral-900/50 backdrop-blur rounded-2xl border border-neutral-800 p-6 h-full hover:border-neutral-600 transition-colors">
                <Quote className="w-10 h-10 text-neutral-700 mb-4" />

                <p className="text-neutral-400 mb-6 leading-relaxed">"{testimonial.content}"</p>

                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-neutral-900 font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-neutral-600 text-sm">{testimonial.role}</div>
                  </div>
                </div>

                <div className="absolute top-4 right-4 px-3 py-1 bg-white/10 rounded-full">
                  <span className="text-white text-xs font-medium">{testimonial.highlight}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =============================================
// CTA SECTION
// =============================================
function CTASection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-white" />

          <div className="relative z-10 py-20 px-8 md:px-16 text-center">
            <div className="flex justify-center mb-8">
              <Image
                src="/logo2.jpeg"
                alt="Astheron"
                width={80}
                height={80}
                className="rounded-2xl shadow-xl"
              />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#171717' }}>
              Siap Meningkatkan Customer Service Anda?
            </h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto" style={{ color: '#525252' }}>
              Mulai trial 14 hari gratis. Tanpa kartu kredit. Setup dalam 10 menit.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-neutral-900 text-white font-semibold rounded-2xl hover:bg-neutral-800 transition shadow-xl">
                Mulai Trial Gratis
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="https://wa.me/6281393954131" target="_blank" className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-neutral-300 text-neutral-900 font-semibold rounded-2xl hover:bg-neutral-100 transition">
                <Phone className="w-5 h-5" />
                +62 813 9395 4131
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// =============================================
// FOOTER
// =============================================
function Footer() {
  return (
    <footer className="border-t border-neutral-800 py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Astheron Technologies"
                width={44}
                height={44}
                className="rounded-xl"
              />
              <div>
                <span className="text-xl font-bold text-white">Astheron</span>
                <span className="block text-[10px] text-neutral-600 uppercase tracking-widest">Technologies</span>
              </div>
            </Link>
            <p className="text-neutral-500 text-sm mb-6 max-w-sm">
              Solusi AI Customer Service #1 Indonesia. Layanan pelanggan 24/7 yang cerdas dan personal.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Produk</h4>
            <ul className="space-y-3 text-neutral-500 text-sm">
              <li><Link href="#" className="hover:text-white transition">Aron AI</Link></li>
              <li><Link href="#" className="hover:text-white transition">Knowledge Base</Link></li>
              <li><Link href="#" className="hover:text-white transition">Analytics</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Perusahaan</h4>
            <ul className="space-y-3 text-neutral-500 text-sm">
              <li><Link href="#" className="hover:text-white transition">Tentang Kami</Link></li>
              <li><Link href="#" className="hover:text-white transition">Karir</Link></li>
              <li><Link href="#" className="hover:text-white transition">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3 text-neutral-500 text-sm">
              <li><Link href="#" className="hover:text-white transition">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-600 text-sm">
            © 2026 Astheron Technologies. All rights reserved.
          </p>
          <p className="text-neutral-700 text-sm">
            Made by Muhammad Rakha Abimanyu
          </p>
        </div>
      </div>
    </footer>
  );
}

// =============================================
// MAIN PAGE
// =============================================
export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-950">
      <Navigation />
      <HeroSection />
      <ProductsSection />
      <HowItWorksSection />
      <PricingSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
      <FloatingWhatsAppDemo />
    </main>
  );
}
