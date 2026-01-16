import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import OurClients from '@/components/OurClients';
import OurWork from '@/components/OurWork';
import Services from '@/components/Services';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-[#D0A65B] selection:text-black">
      
      {/* Home / Top Section */}
      <section id="home">
        <Hero />
      </section>

      <Marquee />

      {/* Projects Section (Linked to #projects) */}
      {/* scroll-mt-28 ensures the title isn't hidden behind the navbar */}
      <section id="projects" className="scroll-mt-28">
        <OurWork />
      </section>

      <OurClients />

      {/* Services Section (Linked to #services) */}
      <section id="services" className="scroll-mt-28">
        <Services />
      </section>

      {/* Contact / Book Section (Linked to #contact and #book) */}
      {/* We add two IDs so both 'Contact' and 'Book Now' buttons work */}
      <section id="contact" className="scroll-mt-28">
        <div id="book" className="scroll-mt-28"> 
           <Contact />
        </div>
      </section>

    </main>
  );
}