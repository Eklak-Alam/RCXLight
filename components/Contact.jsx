'use client'
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    service: '', // This controls the select input
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Booking Request Sent!');
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="book" className="relative bg-[#050505] py-16 md:py-24 md:px-20 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
          
          {/* LEFT: Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-[#D0A65B] tracking-[0.2em] text-xs font-bold mb-3 uppercase">
              Start Your Journey
            </h3>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 md:mb-8">
              BOOKING REQUEST
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {/* Name */}
                <div className="relative group">
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    required
                    placeholder=" "
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 md:py-4 text-white text-sm md:text-base outline-none focus:border-[#D0A65B] transition-all peer"
                  />
                  <label className="absolute left-4 top-3 md:top-4 text-gray-500 text-sm transition-all peer-focus:-top-2.5 peer-focus:left-2 peer-focus:text-[#D0A65B] peer-focus:text-xs peer-focus:bg-[#050505] peer-focus:px-2 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm cursor-text pointer-events-none">
                    Your Name
                  </label>
                </div>

                {/* Phone */}
                <div className="relative group">
                  <input
                    type="tel"
                    name="phone"
                    value={formState.phone}
                    required
                    placeholder=" "
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 md:py-4 text-white text-sm md:text-base outline-none focus:border-[#D0A65B] transition-all peer"
                  />
                  <label className="absolute left-4 top-3 md:top-4 text-gray-500 text-sm transition-all peer-focus:-top-2.5 peer-focus:left-2 peer-focus:text-[#D0A65B] peer-focus:text-xs peer-focus:bg-[#050505] peer-focus:px-2 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm cursor-text pointer-events-none">
                    Phone Number
                  </label>
                </div>
              </div>

              {/* Email */}
              <div className="relative group">
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  required
                  placeholder=" "
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 md:py-4 text-white text-sm md:text-base outline-none focus:border-[#D0A65B] transition-all peer"
                />
                <label className="absolute left-4 top-3 md:top-4 text-gray-500 text-sm transition-all peer-focus:-top-2.5 peer-focus:left-2 peer-focus:text-[#D0A65B] peer-focus:text-xs peer-focus:bg-[#050505] peer-focus:px-2 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm cursor-text pointer-events-none">
                  Email Address
                </label>
              </div>

              {/* Service Type (FIXED) */}
              <div className="relative group">
                <select
                  name="service"
                  value={formState.service} // Controlled by state
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 md:py-4 text-gray-300 text-sm md:text-base outline-none focus:border-[#D0A65B] transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select Service Interest</option> {/* Removed 'selected' */}
                  <option value="wedding" className="bg-neutral-900">Wedding Lighting</option>
                  <option value="g20" className="bg-neutral-900">Corporate / Government Events</option>
                  <option value="mapping" className="bg-neutral-900">3D Projection Mapping</option>
                  <option value="interior" className="bg-neutral-900">Interior Decor</option>
                </select>
                <div className="absolute right-4 top-3 md:top-4 pointer-events-none text-gray-500 text-xs">▼</div>
              </div>

              {/* Message */}
              <div className="relative group">
                <textarea
                  name="message"
                  value={formState.message}
                  rows="4"
                  placeholder=" "
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 md:py-4 text-white text-sm md:text-base outline-none focus:border-[#D0A65B] transition-all peer resize-none"
                ></textarea>
                <label className="absolute left-4 top-3 md:top-4 text-gray-500 text-sm transition-all peer-focus:-top-2.5 peer-focus:left-2 peer-focus:text-[#D0A65B] peer-focus:text-xs peer-focus:bg-[#050505] peer-focus:px-2 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm cursor-text pointer-events-none">
                  Tell us about your event details...
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group w-full md:w-auto px-6 py-3 md:py-4 bg-[#D0A65B] text-black font-bold text-sm md:text-base uppercase tracking-widest hover:bg-white transition-all duration-300 rounded-lg flex items-center justify-center gap-2"
              >
                Submit Request
                <Send size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>

          {/* RIGHT: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="bg-neutral-900/50 p-6 md:p-10 rounded-2xl border border-white/5 backdrop-blur-sm">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-6 md:mb-8 border-b border-white/10 pb-4">
                CUSTOMER SUPPORT
              </h3>
              
              <div className="space-y-6 md:space-y-8">
                {/* Phone */}
                <div className="flex items-start gap-4 md:gap-5 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#D0A65B]/10 flex items-center justify-center text-[#D0A65B] group-hover:bg-[#D0A65B] group-hover:text-black transition-all duration-300 shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs md:text-sm mb-1 uppercase tracking-wider">Call Us</p>
                    <a href="tel:+918877554266" className="text-lg md:text-xl font-bold text-white hover:text-[#D0A65B] transition-colors">
                      (+91) 8877-5542-66
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 md:gap-5 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#D0A65B]/10 flex items-center justify-center text-[#D0A65B] group-hover:bg-[#D0A65B] group-hover:text-black transition-all duration-300 shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs md:text-sm mb-1 uppercase tracking-wider">Email Us</p>
                    <a href="mailto:contact@rcxlight.com" className="text-lg md:text-xl font-bold text-white hover:text-[#D0A65B] transition-colors break-all">
                      contact@rcxlight.com
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4 md:gap-5 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#D0A65B]/10 flex items-center justify-center text-[#D0A65B] group-hover:bg-[#D0A65B] group-hover:text-black transition-all duration-300 shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs md:text-sm mb-1 uppercase tracking-wider">Business Hours</p>
                    <p className="text-base md:text-xl font-medium text-gray-200">
                      10:00 AM - 6:00 PM
                    </p>
                    <p className="text-xs md:text-sm text-gray-500 mt-1">Monday - Saturday</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4 md:gap-5 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#D0A65B]/10 flex items-center justify-center text-[#D0A65B] group-hover:bg-[#D0A65B] group-hover:text-black transition-all duration-300 shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs md:text-sm mb-1 uppercase tracking-wider">Serving In</p>
                    <p className="text-base md:text-xl font-medium text-gray-200">
                      Pan India
                    </p>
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