import React from 'react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/85 backdrop-blur-xl border-b border-[#d98a6c]/20 py-4 px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-4 transition-all duration-300">
      
      {/* Brand Luxury Crest Identity */}
      <div className="text-left flex flex-col group cursor-pointer">
        <span className="text-white text-xl md:text-2xl font-serif font-light tracking-[0.25em] leading-none group-hover:text-[#d98a6c] transition-colors duration-300">
          AAR RESORT <span className="font-normal text-[#d98a6c]">&</span> SPA
        </span>
        <span className="block text-[8px] tracking-[0.35em] text-slate-400 font-bold uppercase mt-1.5 font-sans group-hover:text-white transition-colors duration-300">
          Pondha Sanctuary • Dehradun
        </span>
      </div>

      {/* Center Navigation Links */}
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-white text-[11px] font-medium tracking-[0.2em] uppercase font-sans items-center">
        <a href="#" className="hover:text-[#d98a6c] transition-all relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#d98a6c] hover:after:w-full after:transition-all after:duration-300 pb-1">Overview</a>
        <a href="#suites" className="hover:text-[#d98a6c] transition-all relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#d98a6c] hover:after:w-full after:transition-all after:duration-300 pb-1">Suites</a>
        <a href="#facilities" className="hover:text-[#d98a6c] transition-all relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#d98a6c] hover:after:w-full after:transition-all after:duration-300 pb-1">Facilities</a>
        <a href="#info" className="hover:text-[#d98a6c] transition-all relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#d98a6c] hover:after:w-full after:transition-all after:duration-300 pb-1">Information</a>
      </div>

      {/* Right Corner Elite Book Now Call To Action */}
      <div className="hidden md:block">
        <a 
          href="#contact" 
          className="inline-block bg-transparent text-[#d98a6c] hover:text-slate-950 border border-[#d98a6c] hover:bg-[#d98a6c] px-6 py-2 text-[10px] font-bold tracking-[0.25em] uppercase rounded-sm transition-all duration-500 shadow-sm shadow-[#d98a6c]/10 hover:shadow-[#d98a6c]/30 transform hover:-translate-y-0.5"
        >
          Book Now
        </a>
      </div>

    </nav>
  );
}