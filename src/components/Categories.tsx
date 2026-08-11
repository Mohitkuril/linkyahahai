import React from 'react';
import { 
  FolderClosed, Film, Tv, Music, Smile, Music4, Clapperboard, Flame, Radio, MoreHorizontal,
  CheckCircle2, XCircle, Zap, ShieldCheck
} from 'lucide-react';

interface Category {
  name: string;
  count: string;
  icon: React.ReactNode;
  iconBg: string;
}

const CATEGORIES: Category[] = [
  { name: 'Movies', count: '124 Sites', icon: <Film size={18} />, iconBg: 'bg-[#ef4444]/10 text-[#ef4444]' },
  { name: 'Web Series', count: '91 Sites', icon: <Tv size={18} />, iconBg: 'bg-[#10b981]/10 text-[#10b981]' },
  { name: 'Playlists', count: '158 Sites', icon: <Music size={18} />, iconBg: 'bg-[#a855f7]/10 text-[#a855f7]' },
  { name: 'Anime', count: '45 Sites', icon: <Smile size={18} />, iconBg: 'bg-[#f97316]/10 text-[#f97316]' },
  { name: 'Music / DJ', count: '98 Sites', icon: <Music4 size={18} />, iconBg: 'bg-[#ec4899]/10 text-[#ec4899]' },
  { name: 'Bollywood', count: '77 Sites', icon: <Clapperboard size={18} />, iconBg: 'bg-[#eab308]/10 text-[#eab308]' },
  { name: 'Hollywood', count: '54 Sites', icon: <Flame size={18} />, iconBg: 'bg-[#f97316]/10 text-[#f97316]' },
  { name: 'Dual Audio', count: '69 Sites', icon: <Radio size={18} />, iconBg: 'bg-[#06b6d4]/10 text-[#06b6d4]' },
  { name: 'Others', count: '105 Sites', icon: <MoreHorizontal size={18} />, iconBg: 'bg-gray-500/10 text-gray-400' },
];

export const Categories: React.FC = () => {
  return (
    <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Left: All Categories Grid */}
      <div className="lg:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <FolderClosed className="text-[#f59e0b]" size={20} />
          <h2 className="text-xl font-black text-white uppercase tracking-wider">
            All Categories
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {CATEGORIES.map((cat, idx) => (
            <div 
              key={idx}
              className="bg-[#1c1815]/40 hover:bg-[#1c1815]/75 border border-[#3e2c20]/50 rounded-xl p-4 flex items-center gap-4 transition-all duration-200 cursor-pointer group hover:border-[#f97316]/30"
            >
              <div className={`p-3 rounded-lg ${cat.iconBg} group-hover:scale-105 transition-transform duration-200`}>
                {cat.icon}
              </div>
              <div className="text-left">
                <h4 className="text-sm font-extrabold text-white group-hover:text-[#f97316] transition-colors duration-200">
                  {cat.name}
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">{cat.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Why Us Card */}
      <div className="bg-[#1c1815]/20 border border-[#3e2c20]/60 rounded-2xl p-6 md:p-8 flex flex-col justify-between">
        <div>
          <h2 className="text-lg md:text-xl font-black text-white mb-6 tracking-wide">
            Why <span className="text-[#f59e0b]">LinkYahaHai.wtf?</span>
          </h2>

          <div className="space-y-6 text-left">
            <div className="flex gap-4">
              <div className="text-emerald-400 mt-0.5 shrink-0">
                <CheckCircle2 size={20} className="stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-gray-100">100% Working Links</h4>
                <p className="text-xs text-gray-500 mt-0.5">Regularly checked & updated</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-rose-500 mt-0.5 shrink-0">
                <XCircle size={20} className="stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-gray-100">No Bakwaas</h4>
                <p className="text-xs text-gray-500 mt-0.5">Only useful & trending sites</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-[#f59e0b] mt-0.5 shrink-0">
                <Zap size={20} className="stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-gray-100">Fast & Easy</h4>
                <p className="text-xs text-gray-500 mt-0.5">One click and you're in!</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-emerald-400 mt-0.5 shrink-0">
                <ShieldCheck size={20} className="stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-gray-100">Safe & Secure</h4>
                <p className="text-xs text-gray-500 mt-0.5">No spam, no popups</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};
