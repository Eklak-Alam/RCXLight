'use client'
import { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper modules
import { Autoplay, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// TEST VIDEO URL (Replace with your own later)
const TEST_VIDEO = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

const projects = [
  {
    id: 1,
    title: "G20 Summit 2023",
    desc: "Grand light decoration for the G20 event in Odisha.",
    video: 'https://rcxlight.com/static/media/videos/compressedVideos/G20%20Odisha%20360P.mp4', 
  },
  {
    id: 2,
    title: "Independence Day",
    desc: "3D Light mapping on DRM Office Lucknow.",
    video: 'https://rcxlight.com/static/media/videos/compressedVideos/DRM%20Office%20Lucknow%2020x300%20360P.mp4',
  },
  {
    id: 3,
    title: "Royal Wedding",
    desc: "Massive 40x80 ft light mapping in Bihar.",
    video: 'https://rcxlight.com/static/media/videos/compressedVideos/Bihar%2040x80%20360P.mp4',
  },
  {
    id: 4,
    title: "Luxury Interior",
    desc: "Pixel light setup for a 5-star restaurant.",
    video: 'https://rcxlight.com/static/media/videos/compressedVideos/Bihar%20Interior%20Decoration%20360P.mp4',
  },
];


export default function OurWork() {
  const [activeVideo, setActiveVideo] = useState(null);
  const swiperRef = useRef(null);
  const videoRefs = useRef([]);

  // Handle Play Click
  const handleVideoClick = (index) => {
    if (activeVideo === index) return;

    // 1. Stop the Swiper Autoplay
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.stop();
    }

    // 2. Stop previous video
    if (activeVideo !== null && videoRefs.current[activeVideo]) {
      videoRefs.current[activeVideo].pause();
      videoRefs.current[activeVideo].currentTime = 0;
      videoRefs.current[activeVideo].muted = true;
    }

    // 3. Play new video
    if (videoRefs.current[index]) {
      videoRefs.current[index].muted = false;
      videoRefs.current[index].play();
      setActiveVideo(index);
    }
  };

  // Handle Video End -> Resume Autoplay
  const handleVideoEnd = () => {
    setActiveVideo(null);
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.start();
    }
  };

  // Handle Slide Change (Stop video if user swipes away)
  const handleSlideChange = () => {
    if (activeVideo !== null) {
      if (videoRefs.current[activeVideo]) {
        videoRefs.current[activeVideo].pause();
        videoRefs.current[activeVideo].muted = true;
      }
      setActiveVideo(null);
      // Restart autoplay after interaction
      if (swiperRef.current && swiperRef.current.swiper) {
        swiperRef.current.swiper.autoplay.start();
      }
    }
  };

  return (
    <section className="py-20 bg-[#050505]">
      <div className="container mx-auto px-6 mb-12 text-center">
        {/* Centered Header */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-[#D0A65B] tracking-[0.2em] text-sm font-bold mb-3 uppercase">
            Our Masterpieces
          </h3>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            VISUAL EXPERIENCES
          </h2>
          <p className="text-gray-400 text-lg">
            Explore our finest work in light mapping and event production.
          </p>
        </div>

        {/* Custom Navigation Arrows (Optional) */}
        <div className="flex justify-center gap-6 mt-8">
          <button onClick={() => swiperRef.current.swiper.slidePrev()} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D0A65B] hover:text-black transition-all">
            <ArrowLeft size={20} />
          </button>
          <button onClick={() => swiperRef.current.swiper.slideNext()} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D0A65B] hover:text-black transition-all">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      {/* The Swiper Carousel */}
      <div className="pl-0 md:pl-0">
        <Swiper
          ref={swiperRef}
          modules={[Autoplay, Navigation]}
          spaceBetween={20}
          slidesPerView={1.2} // Mobile: Shows 1 full card + part of next
          centeredSlides={true} // Mobile: Center the active card
          loop={true} // ENDLESS LOOP
          speed={800} // Smooth transition speed
          autoplay={{
            delay: 3000,
            disableOnInteraction: false, // Continue autoplay after swipe
            pauseOnMouseEnter: true, // Nice UX for desktop
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              centeredSlides: false,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 3.2, // Desktop: Show 3+ cards
              centeredSlides: false,
              spaceBetween: 40,
            },
          }}
          onSlideChange={handleSlideChange}
          className="w-full h-full"
        >
          {projects.map((item, index) => (
            <SwiperSlide key={item.id} className="relative">
              <div 
                className={`relative overflow-hidden rounded-xl bg-neutral-900 group transition-all duration-300 h-full aspect-video md:aspect-[16/9] cursor-pointer
                  ${activeVideo === index ? 'border-2 border-[#D0A65B]' : 'border border-white/5'}
                `}
                onClick={() => handleVideoClick(index)}
              >
                {/* Video Player */}
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  className="absolute inset-0 w-full h-full object-cover"
                  src={item.video}
                  playsInline
                  onEnded={handleVideoEnd}
                />

                {/* Dark Overlay (Disappears when playing) */}
                <div className={`absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-all duration-500 ${activeVideo === index ? 'hidden' : 'block'}`} />

                {/* Play Button (Center) */}
                {activeVideo !== index && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#D0A65B]/90 flex items-center justify-center pl-1 shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-300">
                      <Play fill="black" size={28} className="text-black" />
                    </div>
                  </div>
                )}

                {/* Text Info (Bottom) */}
                <div className={`absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black via-black/80 to-transparent transition-opacity duration-300 ${activeVideo === index ? 'opacity-0' : 'opacity-100'}`}>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-1 uppercase">{item.title}</h3>
                  <p className="text-gray-300 text-sm md:text-base line-clamp-1">{item.desc}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}