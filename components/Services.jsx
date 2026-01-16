'use client'
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    id: "01",
    title: "Architectural Lighting",
    description: "Transforming buildings into landmarks with dynamic exterior lighting.",
    img: "https://www.bombaylighting.com/assets/img/portfolio/al2.webp", 
  },
  {
    id: "02",
    title: "Wedding & Events",
    description: "Creating magical atmospheres for your special moments.",
    img: "https://www.bombaylighting.com/assets/img/portfolio/al2.webp", 
  },
  {
    id: "03",
    title: "3D Projection Mapping",
    description: "Telling stories on surfaces using cutting-edge visual technology.",
    img: "https://www.bombaylighting.com/assets/img/portfolio/al2.webp", 
  },
  {
    id: "04",
    title: "Corporate Shows",
    description: "Professional lighting setups for conferences and brand launches.",
    img: "https://www.bombaylighting.com/assets/img/portfolio/al2.webp", 
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <section id="services" className="relative bg-[#050505] py-20 md:px-20">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="mb-12 md:mb-20">
          <h3 className="text-[#D0A65B] tracking-[0.2em] text-sm font-bold mb-4 uppercase">
            Our Expertise
          </h3>
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            WHAT WE DO
          </h2>
        </div>

        {/* =========================================
            DESKTOP VIEW (Large Screens)
            Interactive Hover List + Image Preview
           ========================================= */}
        <div className="hidden lg:grid grid-cols-2 gap-16 items-center">
          {/* LEFT: List */}
          <div className="flex flex-col">
            {services.map((service) => (
              <div 
                key={service.id}
                onMouseEnter={() => setActiveService(service)}
                className="group relative border-t border-white/10 py-10 cursor-pointer transition-all duration-300"
              >
                <div className="flex justify-between items-center z-10 relative">
                  <div className="flex items-baseline gap-6">
                    <span className="text-sm text-[#D0A65B] font-mono opacity-60 group-hover:opacity-100 transition-opacity">
                      {service.id}
                    </span>
                    <h3 className="text-4xl font-light text-gray-300 group-hover:text-white group-hover:pl-4 transition-all duration-300">
                      {service.title}
                    </h3>
                  </div>
                  <ArrowUpRight 
                    className="text-[#D0A65B] opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" 
                    size={32} 
                  />
                </div>
                <div className={`overflow-hidden transition-all duration-500 max-h-0 group-hover:max-h-20 ${activeService.id === service.id ? 'max-h-20' : ''}`}>
                  <p className="pt-4 text-gray-500 pl-12 max-w-md">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
            <div className="border-t border-white/10" />
          </div>

          {/* RIGHT: Image Preview */}
          <div className="relative h-[600px] w-full rounded-2xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeService.id}
                src={activeService.img}
                alt={activeService.title}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-[#D0A65B]/10 mix-blend-overlay" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </div>

        {/* =========================================
            MOBILE VIEW (Small Screens)
            Simple Text List (No Images)
           ========================================= */}
        <div className="lg:hidden flex flex-col">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border-t border-white/10 py-8"
            >
              {/* ID + Title Row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[#D0A65B] font-mono text-sm font-bold opacity-80">
                    {service.id}
                  </span>
                  <h3 className="text-2xl font-semibold text-white">
                    {service.title}
                  </h3>
                </div>
                {/* Arrow Icon */}
                <ArrowUpRight className="text-[#D0A65B] mt-1" size={24} />
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed pr-8">
                {service.description}
              </p>
            </motion.div>
          ))}
          {/* Bottom Border for the last item */}
          <div className="border-t border-white/10" />
        </div>

      </div>
    </section>
  );
}