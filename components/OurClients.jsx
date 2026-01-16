'use client'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const clientLogos = [
  "https://rcxlight.com/static/media/images/Client-G20.png",
  "https://rcxlight.com/static/media/images/Client-IndianRailway.png",
  "https://rcxlight.com/static/media/images/Client-RBI.png",
  "https://rcxlight.com/static/media/images/Client-SBI.png",
  "https://rcxlight.com/static/media/images/Client-BiharIndustryDepartment.png",
];

export default function OurClients() {
  return (
    <section className="py-16 md:py-24 bg-[#050505] border-t border-white/5">
      <div className="container mx-auto px-6 mb-10 md:mb-16 text-center">
        <h3 className="text-[#D0A65B] tracking-[0.2em] text-xs md:text-sm font-bold mb-3 uppercase">
          Trusted By
        </h3>
        <h2 className="text-3xl md:text-6xl font-bold text-white">
          OUR ELITE CLIENTS
        </h2>
      </div>

      <style jsx global>{`
        .linear-ticker .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>

      <div className="w-full px-0 md:px-4">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20} // Smaller gap for mobile
          slidesPerView={2.5} // Shows 2.5 cards (so user sees there is more to scroll)
          loop={true}
          speed={3000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          breakpoints={{
            640: { slidesPerView: 3, spaceBetween: 40 },
            1024: { slidesPerView: 4, spaceBetween: 80 }, // Desktop settings
          }}
          className="linear-ticker w-full"
        >
          {[...clientLogos, ...clientLogos, ...clientLogos].map((logo, index) => (
            <SwiperSlide key={index} className="flex items-center justify-center py-4">
              
              {/* RESPONSIVE CARD SIZE:
                 Mobile: w-36 h-24 (Small, distinct, separate)
                 Laptop: md:w-60 md:h-40 (Big, premium)
              */}
              <div className="w-36 h-24 md:w-60 md:h-40 flex items-center justify-center bg-white rounded-lg md:rounded-xl p-4 md:p-6 shadow-lg">
                <img 
                  src={logo} 
                  alt="Client Logo" 
                  className="w-full h-full object-contain" 
                />
              </div>

            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}