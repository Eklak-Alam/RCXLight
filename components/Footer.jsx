'use client'
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Facebook, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  
  const containerVars = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/5 pt-20 pb-10 overflow-hidden">
      
      {/* --- Background Ambient Glow --- */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#D0A65B]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* --- Massive Background Text (Stylistic) --- */}
      <div className="absolute top-10 left-0 w-full text-center pointer-events-none opacity-[0.03] select-none">
        <h1 className="text-[12vw] font-bold text-white uppercase leading-none tracking-tight">
          RCX LIGHT
        </h1>
      </div>

      <motion.div 
        variants={containerVars}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="container relative z-10 mx-auto px-6 md:px-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 mb-20">
          
          {/* 1. BRAND & LOGO */}
          <motion.div variants={itemVars} className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-8">
              <Image 
                src="/logo1.png" 
                alt="RCX Light Logo" 
                width={180} 
                height={60} 
                className="w-32 md:w-36 h-auto object-contain"
              />
            </Link>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed text-sm md:text-base">
              Transforming ordinary spaces into visual masterpieces. The leading choice for premium light mapping, architectural lighting, and immersive event experiences in India.
            </p>
            
            {/* Social Icons with Hover Animation */}
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: "#" },
                { icon: Facebook, href: "#" },
                { icon: Linkedin, href: "#" }
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.href} 
                  className="group w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 bg-white/5 hover:bg-[#D0A65B] hover:text-black hover:border-[#D0A65B] hover:scale-110 transition-all duration-300"
                >
                  <item.icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* 2. CONTACT INFO */}
          <motion.div variants={itemVars}>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Contact</h3>
            <ul className="space-y-6 text-gray-400">
              <li className="group flex items-start gap-4">
                <div className="mt-1 w-8 h-8 rounded-full bg-[#D0A65B]/10 flex items-center justify-center text-[#D0A65B] group-hover:bg-[#D0A65B] group-hover:text-black transition-all">
                  <Phone size={14} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase text-gray-500 mb-1">Call Us</p>
                  <span className="text-white hover:text-[#D0A65B] transition-colors">(+91) 8877-5542-66</span>
                </div>
              </li>
              
              <li className="group flex items-start gap-4">
                <div className="mt-1 w-8 h-8 rounded-full bg-[#D0A65B]/10 flex items-center justify-center text-[#D0A65B] group-hover:bg-[#D0A65B] group-hover:text-black transition-all">
                  <Mail size={14} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase text-gray-500 mb-1">Email</p>
                  <span className="text-white hover:text-[#D0A65B] transition-colors break-all">contact@rcxlight.com</span>
                </div>
              </li>

              <li className="group flex items-start gap-4">
                <div className="mt-1 w-8 h-8 rounded-full bg-[#D0A65B]/10 flex items-center justify-center text-[#D0A65B] group-hover:bg-[#D0A65B] group-hover:text-black transition-all">
                  <MapPin size={14} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase text-gray-500 mb-1">Location</p>
                  <span className="text-white">Based in Bihar, India<br/>Serving Pan India</span>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* 3. QUICK LINKS */}
          <motion.div variants={itemVars}>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Explore</h3>
            <ul className="space-y-2">
              {[
                { name: 'Home', href: '/' },
                { name: 'Our Projects', href: '#projects' },
                { name: 'Services', href: '#services' },
                { name: 'Contact Us', href: '#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="group flex items-center gap-2 text-gray-400 hover:text-[#D0A65B] transition-colors py-2"
                  >
                    <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#D0A65B]" />
                    <span className="group-hover:translate-x-2 transition-transform duration-300">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* --- Footer Bottom --- */}
        <motion.div 
          variants={itemVars}
          className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4"
        >
          <p>© {new Date().getFullYear()} RCX LIGHT. All rights reserved.</p>
          
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors relative group">
              Privacy Policy
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D0A65B] transition-all group-hover:w-full"></span>
            </Link>
            <Link href="#" className="hover:text-white transition-colors relative group">
              Terms of Service
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D0A65B] transition-all group-hover:w-full"></span>
            </Link>
          </div>
        </motion.div>

      </motion.div>
    </footer>
  );
}