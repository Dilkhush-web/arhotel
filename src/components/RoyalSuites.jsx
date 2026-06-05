import React from 'react';

const accommodations = [
  { 
    title: "Imperial Suite & Private Pool", 
    img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800", 
    desc: "Offering an unparalleled blend of plush comfort and elegance, our exclusive room configuration comes wrapped with the added convenience of majestic natural views.",
    specs: ["Private Mountain-Facing Pool", "Palace Courtyard Entrance", "King Imperial Bed Setup", "24hr Butler Lounge Access"] 
  },
  { 
    title: "Rajputana Luxury Valley Twin", 
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800", 
    desc: "Wake up to a symphony of pristine valley drafts and enjoy a delectable breakfast spread with high-end amenities explicitly curated for your royal comfort.",
    specs: ["Premium Dehradun Hill View", "Twin Royal Bedding Layout", "Handcrafted Wooden Details", "High-Speed Mesh Wi-Fi"] 
  }
];

export default function RoyalSuites() {
  return (
    <section id="suites" className="w-full bg-[#fcfbfa] py-24 text-left font-sans">
      
      {/* BRAND MANIFESTO STORY */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-12 gap-12 items-center pb-24">
        <div className="md:col-span-7 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-[1px] bg-slate-400"></div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#d98a6c] font-medium">The Jewel of Pondha</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight font-serif text-slate-950 uppercase leading-tight">
            An Unparalleled <br /><span className="italic font-normal text-[#d98a6c] normal-case">Sanctuary</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base font-light leading-relaxed max-w-xl">
            Gracefully retaining its elaborate splendor, AAR Resort & Spa, Pondha retains bespoke peace amidst natural hills. Adorned with premium stone balustrades, premium craftsmanship, and breathtaking valley view points, it serves as an absolute paradise layout and represents the pinnacle of imperial tranquility in Uttarakhand today.
          </p>
        </div>
        <div className="md:col-span-5">
          <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-full object-cover" 
              alt="AAR Resort Estate" 
            />
          </div>
        </div>
      </div>

      {/* DYNAMIC ROOMS MATRIX CARDS */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 space-y-16">
        <div className="border-b border-slate-200 pb-4 flex items-baseline gap-3">
          <div className="w-2 h-2 rounded-full bg-[#d98a6c]"></div>
          <h3 className="text-xs uppercase tracking-[0.25em] text-slate-500 font-bold">Unparalleled Offers</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {accommodations.map((room, idx) => (
            <div key={idx} className="flex flex-col space-y-5 group">
              <div className="aspect-[16/10] overflow-hidden shadow-sm relative rounded-sm">
                <img 
                  src={room.img} 
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-in-out" 
                  alt={room.title} 
                />
              </div>
              <div className="space-y-3">
                <h4 className="text-xl md:text-2xl font-serif font-light text-slate-950 tracking-wide uppercase border-b border-slate-100 pb-2">
                  {room.title}
                </h4>
                <p className="text-slate-500 text-xs md:text-sm font-light leading-relaxed min-h-[60px]">
                  {room.desc}
                </p>
                
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                  {room.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-slate-400 text-[11px] font-light">
                      <div className="w-1 h-1 rounded-full bg-[#d98a6c] shrink-0"></div>
                      <span className="truncate">{spec}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex gap-4">
                  <button className="bg-slate-950 hover:bg-[#d98a6c] text-white hover:text-slate-950 px-6 py-2.5 text-[10px] font-medium tracking-widest uppercase transition-all duration-300 rounded-sm">
                    Login / Join
                  </button>
                  <button className="border border-slate-300 hover:border-slate-950 text-slate-700 hover:text-slate-950 px-5 py-2.5 text-[10px] font-medium tracking-widest uppercase transition-all duration-300 rounded-sm">
                    More &gt;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}