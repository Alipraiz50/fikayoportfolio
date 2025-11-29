'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { useRef } from 'react';
import { Instagram, Youtube, Twitter, Mail, ArrowRight, Play, Star, Heart, Sparkles } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import { Playfair_Display, Inter } from 'next/font/google';

// --- FONTS ---
const playfair = Playfair_Display({ 
  subsets: ['latin'], 
  variable: '--font-playfair',
  style: ['normal', 'italic'] 
});
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

// --- ANIMATION VARIANTS ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const marqueeVariants: Variants = {
  animate: {
    x: [0, -1000],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 20,
        ease: "linear",
      },
    },
  },
};

// --- DATA: ESSENTIALS ---
const essentials = [
  { id: 1, name: "Night Repair Serum", brand: "Estée Lauder", note: "My holy grail for glass skin.", price: "$89" },
  { id: 2, name: "Smart Ring Gen 3", brand: "Oura", note: "Tracking sleep scores religiously.", price: "$299" },
  { id: 3, name: "Matcha Ceremonial", brand: "Pique", note: "The only way I start my mornings.", price: "$58" },
];

export default function Portfolio() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const yText = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <main className={`${playfair.variable} ${inter.variable} bg-ade-black min-h-screen text-white overflow-x-hidden relative font-sans`}>
      
      {/* Cinematic Grain Overlay */}
      <div className="noise-overlay" />
      
      {/* 3D Background */}
      <ParticleBackground />

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px]">
        <div className="text-2xl font-serif font-bold tracking-tighter cursor-pointer hover:opacity-80 transition-opacity">
          ADE<span className="text-ade-purple italic">FIKAYO</span>
        </div>
        <div className="hidden md:flex gap-10 text-xs font-bold tracking-[0.2em] uppercase text-gray-300">
          <a href="#about" className="hover:text-ade-purple transition-colors relative group">
            The Story
            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-ade-purple transition-all group-hover:w-full"></span>
          </a>
          <a href="#essentials" className="hover:text-ade-purple transition-colors relative group">
            The Edit
            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-ade-purple transition-all group-hover:w-full"></span>
          </a>
          <a href="#lifestyle" className="hover:text-ade-purple transition-colors relative group">
            Journal
            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-ade-purple transition-all group-hover:w-full"></span>
          </a>
        </div>
        <button className="bg-white/10 hover:bg-ade-purple border border-white/10 backdrop-blur-md px-6 py-2 rounded-full font-medium transition-all text-xs tracking-wider uppercase">
          Work With Me
        </button>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-[110vh] w-full flex items-center justify-center overflow-hidden" ref={targetRef}>
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-60 scale-105">
            <source src="/influence4.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/60 to-transparent" />
        </div>

        <motion.div style={{ opacity, scale, y: yText }} className="relative z-10 text-center px-4 mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="h-[1px] w-12 bg-ade-purple/50"></div>
            <span className="text-ade-purple uppercase text-xs tracking-[0.4em] font-bold">Est. 2021</span>
            <div className="h-[1px] w-12 bg-ade-purple/50"></div>
          </motion.div>

          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-8xl lg:text-[10rem] font-serif font-medium leading-[0.9] mb-8"
          >
            The Art of <br />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-ade-purple">
              Living Well
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-gray-300 max-w-lg mx-auto text-lg md:text-xl font-light leading-relaxed"
          >
            Curating beauty, wellness, and mindful living for the modern woman.
          </motion.p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest">Explore</span>
          <ArrowRight className="rotate-90" size={16} />
        </motion.div>
      </section>

      {/* --- MARQUEE (Social Proof) --- */}
      {/* Changed text-black to text-white here */}
      <div className="w-full bg-ade-purple py-4 overflow-hidden -mt-1 relative z-20 rotate-1 scale-105 border-y border-white/20">
        <motion.div 
          variants={marqueeVariants}
          animate="animate"
          className="flex gap-16 whitespace-nowrap text-white font-bold uppercase tracking-widest text-sm items-center"
        >
          {/* Repeated items for infinite scroll illusion */}
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-16">
              <span>YSL Beauty</span>
              <Star size={12} fill="white" />
              <span>Alo Yoga</span>
              <Star size={12} fill="white" />
              <span>Sephora Squad</span>
              <Star size={12} fill="white" />
              <span>Vogue Nigeria</span>
              <Star size={12} fill="white" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* --- ABOUT SECTION (Split) --- */}
      <section id="about" className="py-32 px-6 md:px-20 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px]" />
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center max-w-7xl mx-auto">
          {/* Text Content */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="md:col-span-5 space-y-8 z-10"
          >
            <motion.div variants={fadeInUp}>
              <h4 className="text-ade-purple font-bold tracking-widest text-sm uppercase mb-4 flex items-center gap-2">
                <Sparkles size={16} /> The Vision
              </h4>
              <h2 className="text-4xl md:text-6xl font-serif leading-tight">
                Authenticity in <br />
                <span className="italic text-gray-400">Every Detail.</span>
              </h2>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
              <p>
                Hi, I&apos;m AdeFikayo. In a world of filters, I strive for texture. My platform isn&apos;t just about products; it&apos;s about the ritual of self-care and the confidence that comes with it.
              </p>
              <p>
                From Lagos to London, I explore the best in beauty innovation and holistic health, sharing honest reviews and aesthetic diaries with a community that values quality over quantity.
              </p>
            </motion.div>

            {/* Stats Block */}
            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
              <div>
                <h3 className="text-3xl font-serif italic text-white">150K</h3>
                <p className="text-xs text-ade-purple uppercase tracking-widest mt-1">IG Community</p>
              </div>
              <div>
                <h3 className="text-3xl font-serif italic text-white">8.5%</h3>
                <p className="text-xs text-ade-purple uppercase tracking-widest mt-1">Engagement</p>
              </div>
              <div>
                <h3 className="text-3xl font-serif italic text-white">40+</h3>
                <p className="text-xs text-ade-purple uppercase tracking-widest mt-1">Brand Partners</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="md:col-span-7 relative h-[600px] w-full"
          >
            <div className="absolute inset-0 border border-white/10 rounded-full scale-105 opacity-50 translate-x-4 translate-y-4" />
            <div className="relative h-full w-full rounded-t-[200px] rounded-b-[20px] overflow-hidden">
               <Image 
                src="/influence1.jpg" 
                alt="AdeFikayo Portrait" 
                fill
                className="object-cover"
              />
              <div className="absolute bottom-6 right-6 bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 max-w-[200px]">
                <p className="text-xs text-white italic">&quot;Beauty is the illumination of your soul.&quot;</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- THE EDIT (Essentials) --- */}
      <section id="essentials" className="py-24 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
          >
            <div>
              <span className="text-ade-purple uppercase tracking-widest text-xs font-bold">Current Favorites</span>
              <h3 className="text-4xl md:text-5xl font-serif mt-3">The Monthly Edit</h3>
            </div>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
              A curated selection of the products I&apos;m currently using, loving, and restocking.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {essentials.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-white/5 border border-white/5 hover:border-ade-purple/50 p-8 rounded-2xl transition-all duration-300 hover:bg-white/[0.07]"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="text-xs font-bold bg-white text-black px-2 py-1 rounded-sm uppercase tracking-wide">{item.brand}</span>
                  <Heart className="text-gray-500 group-hover:text-ade-purple transition-colors" size={20} />
                </div>
                <h4 className="text-2xl font-serif mb-2">{item.name}</h4>
                <p className="text-gray-400 text-sm mb-6">{item.note}</p>
                <div className="flex justify-between items-center border-t border-white/10 pt-4">
                  <span className="font-mono text-sm">{item.price}</span>
                  <button className="text-xs uppercase font-bold tracking-widest hover:text-ade-purple transition-colors">Shop Now</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- LIFESTYLE JOURNAL --- */}
      <section id="lifestyle" className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h3 className="text-4xl md:text-7xl font-serif mb-4">Life in <span className="text-ade-purple italic">Motion</span></h3>
            <p className="text-gray-400">Sneak peeks into my daily routine and travels.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px]">
            {/* Bento Grid Layout */}
            
            {/* Item 1: Large Video/Image */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="md:col-span-8 row-span-2 relative rounded-3xl overflow-hidden group border border-white/10"
            >
              <Image src="/influence2.jpg" alt="Lifestyle" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8">
                <span className="bg-ade-purple text-white px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest mb-2 inline-block">Vlog</span>
                <h4 className="text-3xl font-serif">A Week in Paris</h4>
                <p className="text-gray-300 text-sm mt-2">Fashion week highlights & hidden cafes.</p>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100 cursor-pointer">
                <Play fill="white" size={24} />
              </div>
            </motion.div>

            {/* Item 2: Vertical */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="md:col-span-4 row-span-2 relative rounded-3xl overflow-hidden group border border-white/10"
            >
              <Image src="/influence2.jpg" alt="Food" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-8 left-8">
                 <span className="bg-white text-black px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest mb-2 inline-block">Recipe</span>
                <h4 className="text-2xl font-serif">Glow Green Smoothie</h4>
              </div>
            </motion.div>

            {/* Item 3: Quote/Text */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="md:col-span-4 bg-[#1a1a1a] rounded-3xl p-10 flex flex-col justify-center items-center text-center border border-white/5 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-ade-purple/30 rounded-full blur-3xl" />
              <h4 className="text-6xl font-serif text-ade-purple/40 mb-4">&quot;</h4>
              <p className="text-xl font-medium italic mb-6 relative z-10">
                Self-care is not self-indulgence, it is self-preservation.
              </p>
              <p className="text-xs uppercase tracking-widest text-gray-500">- Audre Lorde</p>
            </motion.div>

             {/* Item 4: CTA */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="md:col-span-8 bg-gradient-to-r from-ade-purple to-purple-900 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between relative overflow-hidden"
            >
               <div className="absolute inset-0 opacity-30">
                  <ParticleBackground /> 
               </div>
               <div className="relative z-10">
                 <h4 className="text-3xl font-serif mb-2">Join the Inner Circle</h4>
                 <p className="text-purple-200">Get my &quot;Sunday Reset&quot; newsletter every week.</p>
               </div>
               <div className="relative z-10 mt-6 md:mt-0 flex gap-2 w-full md:w-auto">
                 <input type="email" placeholder="Your email" className="bg-white/10 border border-white/20 rounded-full px-6 py-3 text-sm focus:outline-none focus:bg-white/20 transition-all w-full md:w-64 placeholder:text-purple-200" />
                 <button className="bg-white text-ade-purple px-6 py-3 rounded-full font-bold text-sm uppercase hover:bg-gray-100 transition-colors">
                   Join
                 </button>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 px-6 text-center relative overflow-hidden bg-black">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="border border-white/10 bg-white/[0.02] backdrop-blur-sm rounded-[3rem] p-12 md:p-20 relative"
          >
            {/* Decorative Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-ade-purple to-transparent opacity-50" />

            <h2 className="text-5xl md:text-7xl font-serif mb-6">Let&apos;s Create Magic</h2>
            <p className="text-gray-400 mb-12 text-lg max-w-xl mx-auto">
              Interested in collaboration, sponsorship, or just want to say hi? 
              I&apos;m always looking to connect with like-minded brands.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-2xl mx-auto">
              {[
                { label: "Instagram", icon: Instagram, count: "150K" },
                { label: "TikTok", icon: Play, count: "85K" },
                { label: "YouTube", icon: Youtube, count: "40K" },
                { label: "Twitter", icon: Twitter, count: "12K" },
              ].map((social, idx) => (
                <a key={idx} href="#" className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-white/5 hover:bg-ade-purple transition-all duration-300 group">
                  <social.icon className="text-gray-400 group-hover:text-white mb-2" />
                  <span className="font-bold text-lg">{social.count}</span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest group-hover:text-purple-200">{social.label}</span>
                </a>
              ))}
            </div>

            <div className="flex justify-center">
               <a href="mailto:hello@adefikayo.com" className="inline-flex items-center gap-3 bg-white text-black px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform">
                 <Mail size={18} /> Send an Email
               </a>
            </div>
          </motion.div>

          <footer className="mt-20 flex flex-col md:flex-row justify-between items-center text-gray-600 text-xs uppercase tracking-widest border-t border-white/10 pt-8">
            <p>&copy; {new Date().getFullYear()} AdeFikayo. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Press Kit</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}