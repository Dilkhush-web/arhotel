import React from 'react';
import { Shield, Utensils, Sparkles, BedDouble } from 'lucide-react';

const facilitiesSections = [
  {
    title: "Hotel Facilities",
    icon: <Shield size={18} className="text-[#d98a6c]" />,
    items: ["Accessibility for differently-abled", "Currency Exchange Matrix Channels", "Dedicated Concierge Service Lounge", "Premium Car Rental & Valet"]
  },
  {
    title: "Dining Venues",
    icon: <Utensils size={18} className="text-[#d98a6c]" />,
    items: ["Polo Bar (Premium Finger Food)", "Rajput Room (Multinational Cuisine)", "Steam (Authentic Mediterranean)", "Suvarna Mahal (Royal Indian Arts)"]
  },
  {
    title: "Wellness & Leisure",
    icon: <Sparkles size={18} className="text-[#d98a6c]" />,
    items: ["Heated Swimming Pool Canopy", "Indoor Temperature Swimming Pool", "J Wellness Circle Spa Sanctuary", "Outdoor Panoramic Swimming Pool"]
  },
  {
    title: "Bespoke Rooms Features",
    icon: <BedDouble size={18} className="text-[#d98a6c]" />,
    items: ["24-hour Royal Butler Service", "Private Garden / Courtyard Spaces", "Interconnecting Family Rooms Layout", "Stocked Mini-Bar Refreshments"]
  }
];

export default function Facilities() {
  return (
    <section id="facilities" className="w-full bg-[#fcfbfa] border-y border-slate-200/60 py-28 text-left font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        
        <div className="flex flex-col space-y-2 mb-16">
          <span className="text-[#d98a6c] uppercase tracking-[0.4em] text-[10px] font-bold">World-Class Curation</span>
          <h2 className="text-3xl md:text-5xl font-serif font-light tracking-tight text-slate-950 uppercase">
            Resort <span className="font-serif italic text-[#d98a6c] normal-case">Facilities</span>
          </h2>
          <div className="w-20 h-[1px] bg-[#d98a6c] mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {facilitiesSections.map((section, idx) => (
            <div key={idx} className="space-y-5 group border-l border-slate-100 pl-4 hover:border-[#d98a6c] transition-all duration-300">
              <div className="flex items-center gap-2.5">
                {section.icon}
                <h3 className="text-slate-950 font-serif text-base font-semibold tracking-wide uppercase">
                  {section.title}
                </h3>
              </div>
              <ul className="space-y-3 pt-2">
                {section.items.map((item, iIdx) => (
                  <li key={iIdx} className="flex items-start gap-2 text-slate-600 text-xs font-light leading-relaxed tracking-wide">
                    <span className="text-[#d98a6c] mt-0.5 select-none">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}