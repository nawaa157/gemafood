/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  MapPin, 
  Clock, 
  Star, 
  Smartphone, 
  ShoppingBag, 
  ChevronRight, 
  Utensils, 
  Truck, 
  Zap, 
  Heart,
  Instagram,
  Facebook,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Tentang', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Review', href: '#reviews' },
    { name: 'Kontak', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-black tracking-tighter flex items-center gap-2">
          <span className={isScrolled ? 'text-chili' : 'text-white'}>GEMA</span>
          <span className={isScrolled ? 'text-dark' : 'text-white'}>FOOD</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors hover:text-chili ${isScrolled ? 'text-dark' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/6285847810359" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-chili text-white px-5 py-2.5 rounded-full text-sm font-bold hover:scale-105 transition-transform shadow-lg shadow-chili/30"
          >
            Pesan via WA
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 rounded-lg"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-dark' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-dark' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass shadow-xl md:hidden overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-semibold text-dark border-b border-gray-100 pb-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="https://wa.me/6285847810359" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-chili text-white w-full py-4 rounded-xl text-center font-bold text-lg"
              >
                Pesan via WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle, centered = true }: { title: string, subtitle?: string, centered?: boolean }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-black mb-4 tracking-tight leading-none"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-gray-500 max-w-2xl mx-auto text-lg"
      >
        {subtitle}
      </motion.p>
    )}
    <div className={`w-20 h-1.5 bg-chili mt-6 rounded-full ${centered ? 'mx-auto' : ''}`} />
  </div>
);

// --- Content Data ---

const menuItems = [
  { 
    id: 1, 
    name: 'Seblak Original', 
    price: 'Rp10.000', 
    badge: 'Pedas Favorit', 
    img: 'https://i.pinimg.com/1200x/a2/4c/d5/a24cd5106510c99bccb6c79567fc82b0.jpg',
    desc: 'Kerupuk kenyal dengan bumbu kencur otentik.'
  },
  { 
    id: 2, 
    name: 'Seblak Ceker', 
    price: 'Rp15.000', 
    badge: 'Best Seller', 
    img: 'https://i.pinimg.com/1200x/ea/01/c4/ea01c4ca8ba1f30e01932763c3ea352d.jpg',
    desc: 'Toping ceker empuk dengan kuah merah membara.'
  },
  { 
    id: 3, 
    name: 'Mie Sweet Spicy', 
    price: 'Rp12.000', 
    badge: 'Favorit', 
    img: 'https://i.pinimg.com/736x/15/aa/e4/15aae4618c912efe76a3adcf86fa20de.jpg',
    desc: 'Perpaduan manis gurih dan pedas yang pas.'
  },
  { 
    id: 4, 
    name: 'Mie Pedas Level', 
    price: 'Rp11.000', 
    badge: 'Challenge', 
    img: 'https://i.pinimg.com/736x/78/32/6d/78326d69fe8efd95a2a56c92b9ac56ea.jpg',
    desc: 'Pilih level pedasmu, berani coba?'
  },
  { 
    id: 5, 
    name: 'Dimsum Ayam', 
    price: 'Rp15.000', 
    badge: 'Murah Meriah', 
    img: 'https://i.pinimg.com/736x/2d/e1/ab/2de1ab8c12edab2b8c137921f759437b.jpg',
    desc: 'Lembut di dalam, kenyang di perut.'
  },
  { 
    id: 6, 
    name: 'Dimsum Mentai', 
    price: 'Rp18.000', 
    badge: 'Best Seller', 
    img: 'https://i.pinimg.com/736x/cc/93/79/cc9379e2e128a90a47f9754bae786fcf.jpg',
    desc: 'Saus mentai creamy dibakar sempurna.'
  },
  { 
    id: 7, 
    name: 'Sosis Bakar', 
    price: 'Rp5.000', 
    badge: 'Snack', 
    img: 'https://i.pinimg.com/1200x/a8/4a/85/a84a85f51e441df3b9d6bc4c33015b7c.jpg',
    desc: 'Jajanan klasik dengan olesan bumbu spesial.'
  },
  { 
    id: 8, 
    name: 'Aneka Topping Seblak', 
    price: 'Mulai Rp1.000', 
    badge: 'Custom', 
    img: 'https://i.pinimg.com/736x/3c/15/11/3c1511c01090b422b79fd4488546c45a.jpg',
    desc: 'Pilih topping sepuasmu sesuai selera.'
  },
];

const reviews = [
  { id: 1, user: "Ani Wijaya", rating: 5, text: "Seblaknya lengkap dan murah banget!", time: "2 hari yang lalu" },
  { id: 2, user: "Budi Santoso", rating: 5, text: "Mie sweet spicy-nya enak parah, wajib coba.", time: "1 minggu yang lalu" },
  { id: 3, user: "Citra Dewi", rating: 4, text: "Tempat nyaman buat nongkrong malam.", time: "3 hari yang lalu" },
];

const features = [
  { icon: Truck, title: "Delivery", desc: "No Contact Delivery tersedia" },
  { icon: Utensils, title: "Dine In", desc: "Tempat bersih & nyaman" },
  { icon: MessageCircle, title: "Fast Response", desc: "WhatsApp aktif 24 jam" },
  { icon: Zap, title: "Pedas Level", desc: "Atur tingkat kepedasanmu" },
];

// --- Main App ---

export default function App() {
  return (
    <div className="w-full" id="home">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/spicyfoodhero/1920/1080?blur=2" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-chili text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6 inline-block">
              Kuliner Terpopuler di Ploso
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none italic uppercase">
              Gemafood <span className="text-chili">Ploso</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
              Seblak, mie pedas, dimsum, dan jajanan favorit dengan harga ramah kantong. Rasa nagih bikin balik lagi!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="https://wa.me/6285847810359" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-chili text-white px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-transform flex items-center gap-3 shadow-2xl shadow-chili/50"
              >
                PESAN SEKARANG <ChevronRight size={20} />
              </a>
              <a 
                href="#menu" 
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-white/20 transition-all"
              >
                LIHAT MENU
              </a>
            </div>
          </motion.div>
        </div>

        {/* Floating Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-1.5 bg-chili rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-chili/5 rounded-full blur-3xl animate-pulse" />
            <div className="relative rounded-[40px] overflow-hidden shadow-2xl skew-y-1">
              <img 
                src="https://picsum.photos/seed/kulinercafe/800/1000" 
                alt="About Gemafood" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                <div className="flex items-center gap-4">
                  <div className="bg-chili p-4 rounded-2xl">
                    <Star className="fill-white text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-black">4.3 Rating</p>
                    <p className="text-sm opacity-80">Dari 34+ Google Reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-chili font-black uppercase tracking-widest text-sm mb-4 block">Tentang Kami</span>
            <h2 className="text-5xl font-black mb-8 tracking-tight leading-none">
              Tempat Kuliner Favorit di Ploso
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Gemafood Ploso hadir dengan menu pedas, topping lengkap, dan rasa yang bikin nagih. Kami percaya kuliner yang enak nggak harus mahal.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed mb-10">
              Cocok banget buat ajak sahabat nongkrong santai, makan bareng keluarga, atau sekadar memanjakan lidah dengan cita rasa rempah pilihan. Kamu juga bisa pesan online lewat WhatsApp atau GoFood buat dinikmati di rumah!
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 italic">
                <p className="text-3xl font-black text-chili mb-1">Rp1k++</p>
                <p className="text-gray-500 font-medium">Harga Ramah</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 italic">
                <p className="text-3xl font-black text-chili mb-1">Open</p>
                <p className="text-gray-500 font-medium">Sampai 22:00</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="Menu Unggulan" 
            subtitle="Pilihan rasa otentik yang siap menggoyang lidahmu setiap hari."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {menuItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[32px] overflow-hidden food-card-shadow group border border-gray-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <motion.img 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-chili text-white text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-lg">
                      {item.badge}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-black tracking-tight">{item.name}</h3>
                    <span className="text-chili font-black text-lg">{item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-16 text-center"
          >
            <p className="text-gray-400 font-medium italic mb-6">Mau lihat menu selengkapnya?</p>
            <a 
              href="https://wa.me/6285847810359" 
              className="inline-flex items-center gap-3 text-dark font-black hover:text-chili transition-colors border-b-2 border-dark hover:border-chili pb-1"
            >
              CHAT ADMIN UNTUK KATALOG LENGKAP <ChevronRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-chili/10 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-white/5 rounded-[24px] flex items-center justify-center mx-auto mb-6 group-hover:bg-chili/20 group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="text-chili" size={32} />
                </div>
                <h4 className="text-xl font-black mb-2 uppercase tracking-tight">{feature.title}</h4>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-chili font-black uppercase tracking-[0.2em] text-xs mb-4 block">Testimoni</span>
              <h2 className="text-5xl font-black tracking-tight leading-none italic uppercase">
                Apa Kata <span className="text-chili">Pelanggan?</span>
              </h2>
            </div>
            <div className="flex gap-4 items-center bg-gray-50 p-6 rounded-[32px] border border-gray-100">
               <div className="text-4xl font-black text-dark">4.3</div>
               <div>
                  <div className="flex gap-1 mb-1">
                    {[1,2,3,4].map(i => <Star key={i} size={14} className="fill-chili text-chili" />)}
                    <Star size={14} className="text-chili" />
                  </div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider whitespace-nowrap">Google Maps Rating</p>
               </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 rounded-[40px] bg-gray-50 border border-gray-100 relative group overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 opacity-5 group-hover:rotate-12 transition-transform">
                  <Heart className="text-chili" size={120} />
                </div>
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={18} className="fill-chili text-chili" />
                  ))}
                </div>
                <p className="text-2xl font-bold tracking-tight mb-8 leading-relaxed italic">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-chili flex items-center justify-center text-white font-black">
                    {review.user[0]}
                  </div>
                  <div>
                    <p className="font-black text-dark">{review.user}</p>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">{review.time}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-chili rounded-[60px] p-12 md:p-24 text-center text-white relative overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-10 left-10 text-9xl font-black rotate-12">SEBLAK</div>
              <div className="absolute bottom-20 right-10 text-8xl font-black -rotate-12">MIE PEDAS</div>
            </div>

            <div className="relative z-10">
              <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none italic uppercase">
                Lapar? <br className="hidden md:block" /> Pesan Sekarang Juga!
              </h2>
              <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-12">
                Jangan biarkan perutmu keroncongan. Menu favoritmu hanya sejarak satu klik saja!
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a 
                  href="https://wa.me/6285847810359" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-chili px-12 py-6 rounded-3xl font-black text-xl hover:scale-105 transition-transform shadow-2xl flex items-center justify-center gap-3"
                >
                  <MessageCircle size={24} /> CHAT WHATSAPP
                </a>
                <a 
                  href="https://gofood.co.id/jombang/restaurant/gemafood-ploso-jombang-dde032e8-5672-4468-b4cd-5fb12edd4535?bonsai_code=MRHynpw" // Replace with real GoFood link if available
                  className="bg-dark text-white px-12 py-6 rounded-3xl font-black text-xl hover:scale-105 transition-transform flex items-center justify-center gap-3"
                >
                  <ShoppingBag size={24} /> ORDER GOFOOD
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact" className="bg-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 mb-24">
            <div>
              <SectionHeading 
                title="Kunjungi Kami" 
                subtitle="Dapatkan pengalaman kuliner tebaik langsung dari outlet kami."
                centered={false}
              />
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-chili" />
                  </div>
                  <div>
                    <h5 className="text-lg font-black mb-1 uppercase tracking-tight">ALAMAT</h5>
                    <p className="text-gray-500 leading-relaxed">
                      Jl. Tim. Ps., Balong Sari, Ploso, Kec. Ploso, <br />
                      Kabupaten Jombang, Jawa Timur 61453
                    </p>
                    <a 
                      href="https://maps.app.goo.gl/6j5bRopCxrV8WEyx8" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-chili font-bold mt-2 inline-block text-sm"
                    >
                      Buka di Google Maps →
                    </a>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Clock className="text-chili" />
                  </div>
                  <div>
                    <h5 className="text-lg font-black mb-1 uppercase tracking-tight">JAM OPERASIONAL</h5>
                    <p className="text-gray-500">
                      Buka setiap hari <br />
                      Mulai pukul 10:00 - 22:00 WIB
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                   <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                     <Smartphone className="text-chili" />
                   </div>
                   <div>
                     <h5 className="text-lg font-black mb-1 uppercase tracking-tight">KONTAK</h5>
                     <p className="text-gray-500 font-bold text-xl">0858-4781-0359</p>
                     <p className="text-xs text-gray-400 mt-1">Chat available via WhatsApp Only</p>
                   </div>
                </div>
              </div>
              
              <div className="mt-12 flex gap-4">
                {[Instagram, Facebook, MessageCircle].map((Icon, idx) => (
                  <a 
                    key={idx} 
                    href="#" 
                    className="w-12 h-12 bg-dark rounded-xl flex items-center justify-center text-white hover:bg-chili transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[40px] overflow-hidden shadow-2xl border-4 border-gray-100 h-[500px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.1121969663245!2d112.22904151362502!3d-7.452838192527392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e783d00440bc0e7%3A0xd12a8360ca4397fe!2sGemafood%20Ploso!5e0!3m2!1sid!2sid!4v1778760765555!5m2!1sid!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-2xl font-black tracking-tighter flex items-center gap-2">
              <span className="text-chili">GEMA</span>
              <span className="text-dark">FOOD</span>
            </div>
            <p className="text-sm text-gray-400 font-medium">
              &copy; {new Date().getFullYear()} Gemafood Ploso. Crafted for Food Lovers.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-gray-400 font-bold uppercase tracking-widest hover:text-dark">Privacy Policy</a>
              <a href="#" className="text-xs text-gray-400 font-bold uppercase tracking-widest hover:text-dark">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/6285847810359"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-5 rounded-3xl shadow-2xl shadow-green-500/40 flex items-center gap-3 group"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap">
          Order Sekarang
        </span>
        <MessageCircle size={28} className="fill-current" />
      </motion.a>
    </div>
  );
}
