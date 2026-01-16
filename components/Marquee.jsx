'use client'
import { motion } from 'framer-motion';

const items = ["Concerts", "Weddings", "G20 Events", "Light Mapping", "Interior Decor", "Exhibitions"];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden bg-[#D0A65B] py-4 border-y border-black">
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex gap-16 pr-16"
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {/* Duplicating items to create the loop */}
          {[...items, ...items, ...items, ...items].map((item, index) => (
            <div key={index} className="flex items-center gap-4">
              <span className="text-black font-bold text-2xl uppercase tracking-widest">{item}</span>
              <div className="w-2 h-2 bg-black rounded-full" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}