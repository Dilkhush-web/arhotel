import React from 'react';
import { Clock, Key, ShieldAlert, MapPin, Download, Sun } from 'lucide-react';

export default function Reviews() {
  return (
    <section id="info" className="w-full bg-slate-50 py-28 text-left font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        
        <div className="flex flex-col space-y-2 mb-16">
          <span className="text-[#d98a6c] uppercase tracking-[0.4em] text-[10px] font-bold">Essential Matrices</span>
          <h2 className="text-3xl md:text-5xl font-serif font-light text-slate-950 uppercase tracking-tight">
            Hotel <span className="font-serif italic text-[#d98a6c] normal-case">Information</span>
          </h2>
          <div className="w-20 h-[1px] bg-[#d98a6c] mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-xs md:text-sm font-light tracking-wide border-b border-slate-200 pb-16">
          
          {/* COLUMN 1: TIMINGS SYSTEM */}
          <div className="space-y-5 bg-white p-6 rounded-sm shadow-sm border border-slate-100">
            <h4 className="text-[#d98a6c] text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 pb-2">
              <Clock size={14} /> Arrival & Departure
            </h4>
            <div className="space-y-3 text-slate-700 text-xs md:text-sm">
              <p className="flex justify-between"><span className="font-medium text-slate-900">Check-in From:</span> <span>2:00 PM</span></p>
              <p className="flex justify-between"><span className="font-medium text-slate-900">Check-out Until:</span> <span>12:00 Noon</span></p>
            </div>
            <div className="pt-4 border-t border-slate-50 space-y-1.5">
              <span className="uppercase tracking-widest text-[9px] font-bold text-slate-400 block">Climate Stream</span>
              <p className="flex items-center gap-2 font-medium text-slate-800 text-xs"><Sun size={14} className="text-[#d98a6c]" /> Current Temperature: 30.18°C</p>
            </div>
          </div>

          {/* COLUMN 2: INVENTORY LOGICS */}
          <div className="space-y-5 bg-white p-6 rounded-sm shadow-sm border border-slate-100">
            <h4 className="text-[#d98a6c] text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 pb-2">
              <Key size={14} /> Luxury Inventory
            </h4>
            <div className="space-y-3 text-slate-700 text-xs">
              <p className="flex justify-between"><span className="font-medium text-slate-900">Rooms & Suites:</span> <span>78 Sanctuaries</span></p>
              <p className="flex justify-between"><span className="font-medium text-slate-900">Dining Curation:</span> <span>4 Restro | 1 Bar</span></p>
              <p className="flex justify-between"><span className="font-medium text-slate-900">Spa Sanctuary:</span> <span>J Wellness Circle</span></p>
            </div>
          </div>

          {/* COLUMN 3: CORPORATE LOGISTICS IDENTIFIERS */}
          <div className="space-y-5 bg-white p-6 rounded-sm shadow-sm border border-slate-100">
            <h4 className="text-[#d98a6c] text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 pb-2">
              <MapPin size={14} /> Estate Location
            </h4>
            <div className="space-y-2 text-slate-700 text-xs">
              <p className="font-light text-slate-600 leading-relaxed">
                Pondha Road, Via Premnagar, near Dehradun Hills, Uttarakhand - 248007
              </p>
              <p className="text-[10px] text-[#d98a6c] cursor-pointer hover:underline uppercase font-bold tracking-widest pt-1">Explore Virtual Map &gt;</p>
            </div>
            <div className="pt-2 border-t border-slate-50 space-y-1">
              <span className="text-slate-400 text-[9px] font-bold uppercase tracking-widest block">Corporate Identifiers</span>
              <p className="text-slate-800 text-[10px] font-mono tracking-wider font-semibold">GSTIN: 08AAACH6899P1ZL</p>
            </div>
          </div>

        </div>

        {/* DOWNLOAD FACTSHEET BAR */}
        <div className="pt-8 flex justify-center">
          <button className="flex items-center gap-2 text-slate-700 hover:text-[#d98a6c] font-sans tracking-[0.3em] text-[10px] font-bold uppercase border-b border-slate-300 hover:border-[#d98a6c] pb-1.5 transition-all duration-300">
            <Download size={12} /> Download Factsheet Portfolio
          </button>
        </div>

      </div>
    </section>
  );
}