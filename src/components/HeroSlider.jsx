import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const luxurySlides = [
  { 
    img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1600", 
    tagline: "The Imperial Sanctuary • Pondha", 
    title: "A Royal Gateway" 
  },
  { 
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1600", 
    tagline: "Bespoke Palace Suites", 
    title: "Live Regal Splendor" 
  },
  { 
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600", 
    tagline: "The Royal Wellness Spa", 
    title: "Serenity Unrehearsed" 
  },
  { 
    img: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1600", 
    tagline: "Imperial Fine Dining", 
    title: "Shahi Culinary Arts" 
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => { handleNext(); }, 5000);
    return () => clearInterval(slideInterval);
  }, [current]);

  const handleNext = () => { setCurrent((prev) => (prev + 1) % luxurySlides.length); };
  const handlePrev = () => { setCurrent((prev) => (prev - 1 + luxurySlides.length) % luxurySlides.length); };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-slate-950">
      
      {/* 1. BACKGROUND MATTE IMAGERY PIPELINE */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={luxurySlides[current].img}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 0.5, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="w-full h-full object-cover select-none pointer-events-none"
            alt={luxurySlides[current].title}
          />
        </AnimatePresence>
        {/* Cinematic Linear Shadow Vignette Layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-slate-950/50"></div>
      </div>

      {/* 2. TAJ-STYLE BOTTOM-LEFT ALIGNED TYPOGRAPHY CONTAINER */}
      <div className="absolute bottom-24 left-6 md:left-20 z-10 max-w-4xl space-y-6 text-left px-4 md:px-0">
        <AnimatePresence mode="wait">
          <motion.div 
            key={current} 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: 20 }} 
            transition={{ duration: 0.6, ease: "easeOut" }} 
            className="space-y-3"
          >
            {/* Tagline Accent */}
            <span className="text-[#d98a6c] uppercase tracking-[0.4em] text-[10px] md:text-xs font-semibold block">
              {luxurySlides[current].tagline}
            </span>
            
            {/* Taj Signature Custom Split Header Grid */}
            <div className="flex flex-col md:flex-row md:items-baseline gap-x-4">
              <h1 className="text-4xl md:text-7xl font-light text-white tracking-wide font-serif uppercase">
                {luxurySlides[current].title.split(" ")[0]}
              </h1>
              <h2 className="text-4xl md:text-7xl font-light italic text-[#d98a6c] font-serif leading-none">
                {luxurySlides[current].title.split(" ").slice(1).join(" ")}
              </h2>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Taj Accent Line & Description Element */}
        <div className="flex items-start gap-6 pt-2">
          <div className="w-16 h-[1px] bg-white/60 mt-3 shrink-0 hidden md:block"></div>
          <p className="text-slate-200 text-xs md:text-base max-w-2xl font-light leading-relaxed font-sans tracking-wide drop-shadow-md">
            Welcome to a palace of majestic tranquility tucked safely in Pondha. Experience timeless imperial hospitality wrapped in premium natural hills, where luxury meets the soul of Uttarakhand.
          </p>
        </div>
      </div>

      {/* 3. TAJ CORNER EDGE MANUAL SLIDER ARROWS */}
      <button 
        onClick={handlePrev} 
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 text-white/50 hover:text-white border border-white/20 hover:border-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm bg-slate-900/10 hover:bg-slate-950/40"
        title="Previous View"
      >
        <ChevronLeft size={20} />
      </button>
      <button 
        onClick={handleNext} 
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 text-white/50 hover:text-white border border-white/20 hover:border-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm bg-slate-900/10 hover:bg-slate-950/40"
        title="Next View"
      >
        <ChevronRight size={20} />
      </button>

      {/* 4. TAJ HORIZONTAL BOTTOM LINE DASH SELECTOR */}
      <div className="absolute bottom-8 right-6 md:right-20 z-20 flex gap-3">
        {luxurySlides.map((_, idx) => (
          <button 
            key={idx} 
            onClick={() => setCurrent(idx)} 
            className={`h-[2px] transition-all duration-500 ease-in-out ${current === idx ? 'w-10 bg-[#d98a6c]' : 'w-4 bg-white/30'}`}
            title={`Slide ${idx + 1}`}
          />
        ))}
      </div>

    </section>
  );
}