'use client'
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, Clock, MapPin, Send, ChevronDown, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormState({ name: '', phone: '', email: '', service: '', message: '' });
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  // Styles
  const labelClasses = "absolute left-4 transition-all duration-200 pointer-events-none bg-[#050505] px-1 peer-focus:text-[#D0A65B] peer-focus:text-xs peer-focus:-top-3 peer-focus:bg-[#050505] peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:bg-transparent -top-3 text-xs text-gray-400";
  const inputClasses = "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 md:py-4 text-white text-base outline-none focus:border-[#D0A65B] transition-all peer placeholder-transparent autofill:shadow-[0_0_0_30px_#1e1e1e_inset] autofill:text-white autofill:[-webkit-text-fill-color:white]";

  return (
    <section id="contact" className="relative bg-[#050505] py-16 md:py-24 border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* LEFT: Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h3 className="text-[#D0A65B] tracking-[0.2em] text-xs font-bold mb-3 uppercase">
              Start Your Journey
            </h3>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 md:mb-12">
              BOOKING REQUEST
            </h2>
            
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-[#D0A65B]/10 border border-[#D0A65B] rounded-xl p-8 text-center"
                >
                  <div className="w-16 h-16 bg-[#D0A65B] text-black rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Request Sent!</h3>
                  <p className="text-gray-300">We'll contact you shortly.</p>
                  <button onClick={() => setIsSuccess(false)} className="mt-6 text-[#D0A65B] text-sm font-bold uppercase tracking-widest hover:text-white transition-colors">
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Name Input */}
                    <div className="relative">
                      <input
                        suppressHydrationWarning 
                        type="text"
                        name="name"
                        id="name"
                        value={formState.name}
                        required
                        placeholder="Name" 
                        onChange={handleChange}
                        className={inputClasses}
                      />
                      <label htmlFor="name" className={labelClasses}>Your Name</label>
                    </div>

                    {/* Phone Input */}
                    <div className="relative">
                      <input
                        suppressHydrationWarning
                        type="tel"
                        name="phone"
                        id="phone"
                        value={formState.phone}
                        required
                        placeholder="Phone"
                        onChange={handleChange}
                        className={inputClasses}
                      />
                      <label htmlFor="phone" className={labelClasses}>Phone Number</label>
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                    <input
                      suppressHydrationWarning
                      type="email"
                      name="email"
                      id="email"
                      value={formState.email}
                      required
                      placeholder="Email"
                      onChange={handleChange}
                      className={inputClasses}
                    />
                    <label htmlFor="email" className={labelClasses}>Email Address</label>
                  </div>

                  {/* Service Select */}
                  <div className="relative group">
                    <select
                      suppressHydrationWarning
                      name="service"
                      value={formState.service}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 md:py-4 text-white text-base outline-none focus:border-[#D0A65B] transition-all appearance-none cursor-pointer"
                      style={{ color: formState.service === "" ? "#9CA3AF" : "white" }} 
                    >
                      <option value="" disabled>Select Service Interest</option>
                      <option value="wedding" className="bg-neutral-900">Wedding Lighting</option>
                      <option value="corporate" className="bg-neutral-900">Corporate Events</option>
                      <option value="concert" className="bg-neutral-900">Concerts & Live Shows</option>
                      <option value="mapping" className="bg-neutral-900">3D Projection Mapping</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                      <ChevronDown size={18} />
                    </div>
                    <label className="absolute left-4 -top-3 bg-[#050505] px-1 text-xs text-[#D0A65B]">
                      Service Type
                    </label>
                  </div>

                  {/* Message Input */}
                  <div className="relative">
                    <textarea
                      suppressHydrationWarning
                      name="message"
                      id="message"
                      value={formState.message}
                      rows="4"
                      placeholder="Message"
                      onChange={handleChange}
                      className={`${inputClasses} resize-none`}
                    ></textarea>
                    <label htmlFor="message" className={labelClasses}>Tell us about your event details...</label>
                  </div>

                  {/* Submit Button */}
                  <button
                    suppressHydrationWarning
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full md:w-auto px-8 py-4 bg-[#D0A65B] text-black font-bold text-sm uppercase tracking-widest hover:bg-white transition-all duration-300 rounded-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Submit Request'}
                    {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 transition-transform" />}
                  </button>
                </form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* RIGHT: Contact Info - Unchanged */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            <div className="bg-white/5 p-8 md:p-12 rounded-2xl border border-white/5 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#D0A65B]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 border-b border-white/10 pb-6">CUSTOMER SUPPORT</h3>
              
              <div className="space-y-10">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-full bg-[#D0A65B]/10 flex items-center justify-center text-[#D0A65B] group-hover:bg-[#D0A65B] group-hover:text-black transition-all duration-300 shrink-0 border border-[#D0A65B]/20"><Phone size={24} /></div>
                  <div><p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Call Us</p><a href="tel:+918877554266" className="text-xl md:text-2xl font-bold text-white hover:text-[#D0A65B] transition-colors">(+91) 8877-5542-66</a></div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-full bg-[#D0A65B]/10 flex items-center justify-center text-[#D0A65B] group-hover:bg-[#D0A65B] group-hover:text-black transition-all duration-300 shrink-0 border border-[#D0A65B]/20"><Mail size={24} /></div>
                  <div><p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Email Us</p><a href="mailto:contact@rcxlight.com" className="text-xl md:text-2xl font-bold text-white hover:text-[#D0A65B] transition-colors break-all">contact@rcxlight.com</a></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  <div className="flex items-start gap-4"><div className="mt-1 text-[#D0A65B]"><Clock size={20} /></div><div><p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Business Hours</p><p className="text-white font-medium">10:00 AM - 6:00 PM</p><p className="text-sm text-gray-500">Monday - Saturday</p></div></div>
                  <div className="flex items-start gap-4"><div className="mt-1 text-[#D0A65B]"><MapPin size={20} /></div><div><p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Serving In</p><p className="text-white font-medium">Pan India</p><p className="text-sm text-gray-500">Based in Bihar</p></div></div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}