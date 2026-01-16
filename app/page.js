import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import OurClients from '@/components/OurClients';
import OurWork from '@/components/OurWork';
import Services from '@/components/Services';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-[#D0A65B] selection:text-black">
      <Hero />
      <Marquee />
      <OurWork />
      <OurClients />
      <Services />
      <Contact />
    </main>
  );
}