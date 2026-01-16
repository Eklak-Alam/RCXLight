'use client'
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Handle scroll detection
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 py-4' 
          : 'bg-transparent py-6 lg:py-5'
      }`}
    >
      <div className="w-full px-6 lg:px-48 flex justify-between items-center">
        
        {/* --- LOGO --- */}
        <div className="flex-shrink-0 flex items-center justify-start w-[140px] lg:w-[200px]">
          <Link href="/" className="relative block">
            <Image 
              src="/logo1.png" 
              alt="Logo" 
              width={120} 
              height={40} 
              className="w-auto h-8 lg:h-10 object-contain"
              priority // Loads image immediately
            />
          </Link>
        </div>

        {/* --- DESKTOP LINKS --- */}
        <div className="hidden lg:flex flex-1 justify-center items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="relative text-sm font-medium text-gray-300 hover:text-[#D0A65B] transition-colors uppercase tracking-widest group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D0A65B] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* --- RIGHT SIDE: BOOK BUTTON & MENU TOGGLE --- */}
        <div className="flex items-center justify-end w-[140px] lg:w-[200px] gap-4">
          
          {/* DESKTOP BOOK BUTTON (Bottom-to-Top Effect) */}
          <Link 
            href="#book" 
            className="hidden lg:block group relative px-6 py-2.5 overflow-hidden border border-[#D0A65B] text-[#D0A65B] rounded-full transition-all duration-300 hover:border-[#D0A65B]"
          >
            {/* The Background Fill Layer */}
            <span className="absolute inset-0 w-full h-full bg-[#D0A65B] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></span>
            
            {/* The Text & Icon (Must be relative z-10 to sit on top of the fill) */}
            <span className="relative z-10 flex items-center gap-2 text-xs font-bold uppercase tracking-wider group-hover:text-black transition-colors duration-300">
              Book Now
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          {/* MOBILE MENU TOGGLE */}
          <button 
            onClick={() => setIsOpen(true)} 
            className="lg:hidden text-white hover:text-[#D0A65B] transition-colors p-2"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* --- MOBILE MENU OVERLAY --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-[#050505]/95 backdrop-blur-3xl z-50 origin-top flex flex-col justify-center items-center"
          >
            <button 
              onClick={() => setIsOpen(false)} 
              className="absolute top-8 right-8 text-white hover:text-[#D0A65B] transition-colors p-2"
            >
              <X size={32} />
            </button>
            
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + (i * 0.1), duration: 0.5 }}
                >
                  <Link 
                    href={link.href} 
                    onClick={() => setIsOpen(false)}
                    className="text-4xl font-light text-white hover:text-[#D0A65B] transition-colors tracking-wide block"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-4"
              >
                <Link 
                  href="#book"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-3 px-8 py-3 bg-[#D0A65B] text-black rounded-full text-lg font-semibold uppercase tracking-wider"
                >
                  Book Now <ArrowRight size={20} />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}