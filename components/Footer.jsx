import { Instagram, Linkedin, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-bold text-white mb-6">RCX<span className="text-[#D0A65B]">LIGHT</span></h2>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              Transforming spaces into visual masterpieces. The leading choice for light mapping and event decoration in India.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#D0A65B] hover:text-black hover:border-[#D0A65B] transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Contact</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3 hover:text-[#D0A65B] transition-colors cursor-pointer">
                <Phone size={18} className="text-[#D0A65B]" />
                <span>(+91) 8877-5542-66</span>
              </li>
              <li className="flex items-center gap-3 hover:text-[#D0A65B] transition-colors cursor-pointer">
                <Mail size={18} className="text-[#D0A65B]" />
                <span>contact@rcxlight.com</span>
              </li>
              <li className="flex items-start gap-3 hover:text-[#D0A65B] transition-colors cursor-pointer">
                <MapPin size={18} className="text-[#D0A65B] mt-1" />
                <span>Available: 10am - 6pm<br/>Daily Operations</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Menu</h3>
            <ul className="space-y-3 text-gray-400">
              {['Home', 'Projects', 'Services', 'Booking'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-[#D0A65B] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2025 RCX LIGHT. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}