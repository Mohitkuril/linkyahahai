import React from 'react';
import { Link2, ShieldCheck, Activity } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#3b0804] via-[#1c0806] to-[#12100e] border-b border-[#2e1c12]">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(225,58,26,0.15),rgba(0,0,0,0))]"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
        
        {/* Left Content */}
        <div className="flex-1 text-left flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e13a1a]/15 text-[#f87171] border border-[#e13a1a]/30 text-xs font-semibold uppercase tracking-wider mb-6 animate-pulse">
            🔥 Premium Link Directory
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tight text-white leading-none mb-2 select-none">
            <span className="text-[#e13a1a] block drop-shadow-[0_4px_12px_rgba(225,58,26,0.3)]">Link</span>
            <span className="block">YahaHai</span>
            <span className="text-[#eab308] text-4xl md:text-6xl font-extrabold block mt-2">.wtf</span>
          </h1>

          <h2 className="text-xl md:text-3xl font-extrabold text-[#f59e0b] mt-4 mb-2">
            Saare Trending Links, Ek Hi Addy Par!
          </h2>
          
          <p className="text-gray-300 max-w-lg text-sm md:text-base leading-relaxed mb-8">
            Saloon se leke sab kuch milega idhar, <br className="hidden md:inline" />
            Bookmark kar, aur aaram se udhar!
          </p>

          <button className="flex items-center gap-3 px-8 py-4 bg-[#eab308] hover:bg-[#ca8a04] text-[#12100e] font-extrabold rounded-lg shadow-lg hover:shadow-[#eab308]/20 transition-all duration-300 transform hover:-translate-y-0.5 text-sm md:text-base cursor-pointer">
            <Link2 size={20} className="stroke-[3]" />
            EXPLORE ALL LINKS
          </button>

          {/* Status Indicators */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-950/40 border border-emerald-900/60 rounded-full text-xs font-semibold text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <Activity size={12} />
              <span>30 online</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-[#e13a1a]/10 border border-[#e13a1a]/20 rounded-full text-xs font-semibold text-[#f87171]">
              <ShieldCheck size={14} />
              <span>All links are verified & working!</span>
            </div>
          </div>
        </div>

        {/* Right Graphic Placeholder / Image Container */}
        <div className="flex-1 w-full max-w-lg aspect-[4/3] rounded-2xl border border-[#3e2c20] bg-[#1c1815]/50 overflow-hidden relative group shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-t from-[#12100e] via-transparent to-transparent z-10"></div>
          {/* We place a beautiful illustrative placeholder here. Once the user provides the image, we can reference it. */}
          <div className="absolute inset-0 flex flex-col justify-between p-8 z-20">
            <span className="self-end px-3 py-1 bg-[#e13a1a] text-white text-xs font-bold rounded">VISUAL PREVIEW</span>
            <div className="text-left">
              <p className="text-[#f59e0b] font-bold text-sm tracking-wide">APNA KAAM BANANA</p>
              <h3 className="text-2xl font-black text-white mt-1">HERO SECTION ARTWORK</h3>
              <p className="text-gray-400 text-xs mt-2">Placeholder for hero image (Barber shop illustration)</p>
            </div>
          </div>
          
          {/* Aesthetic grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(225,58,26,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(225,58,26,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
          
          <div className="absolute inset-0 flex items-center justify-center bg-[#25100d]/40 group-hover:bg-[#25100d]/20 transition-all duration-500">
            <div className="w-24 h-24 rounded-full bg-[#e13a1a]/10 border border-[#e13a1a]/30 flex items-center justify-center text-[#e13a1a] group-hover:scale-110 transition-transform duration-300">
              <Link2 size={40} className="opacity-70" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
