'use client'
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#050505] pt-0 md:pt-10">
      
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#D0A65B]/10 rounded-full blur-[80px] md:blur-[120px]" />

      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center flex flex-col items-center justify-center h-full">
        
        {/* Small Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4 md:mb-6"
        >
          <span className="px-3 py-1.5 md:px-4 md:py-1.5 rounded-full border border-white/10 bg-white/5 text-[#D0A65B] text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-md">
            Premium Light Architecture
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-5xl md:text-8xl lg:text-9xl font-bold text-white tracking-tighter leading-[1.1] md:leading-none mb-6 md:mb-8"
        >
          LIGHT UP <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D0A65B] via-[#FFE5B4] to-[#D0A65B]">
            YOUR DESIRE
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-gray-400 max-w-sm md:max-w-xl mx-auto text-sm md:text-lg mb-8 md:mb-12 font-light leading-relaxed"
        >
          Art makes the world a better place. We bring brightness and warmth to every soul, creating unforgettable memories through light.
        </motion.p>

        {/* Call to Action Buttons - SIDE BY SIDE ON MOBILE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="w-full max-w-md flex flex-row gap-3 md:gap-6 justify-center items-center"
        >
          {/* Primary Button */}
          <button className="flex-1 md:flex-none px-4 md:px-8 py-3.5 md:py-4 bg-[#D0A65B] text-black font-bold text-xs md:text-base uppercase tracking-wider hover:bg-white transition-all duration-300 rounded-lg whitespace-nowrap">
            View Projects
          </button>
          
          {/* Secondary Button */}
          <button className="flex-1 md:flex-none px-4 md:px-8 py-3.5 md:py-4 border border-white/20 text-white font-bold text-xs md:text-base uppercase tracking-wider hover:bg-white/10 transition-all duration-300 rounded-lg backdrop-blur-sm whitespace-nowrap">
            Contact Us
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
      >
        <ArrowDown size={20} className="md:w-6 md:h-6" />
      </motion.div>
    </section>
  );
}