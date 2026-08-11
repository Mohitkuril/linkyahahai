import React from 'react';
import { ExternalLink, Star } from 'lucide-react';

interface TrendingItem {
  id: string;
  hindiTitle: string;
  englishTitle: string;
  description: string;
  themeColor: string; // Tailwind bg/text classes or gradient definition
  accentColor: string;
  rating?: number;
}

const TRENDING_ITEMS: TrendingItem[] = [
  {
    id: '1',
    hindiTitle: 'डीलूक्स सैलून',
    englishTitle: 'Deluxe Saloon',
    description: 'Movies, Web Series & More',
    themeColor: 'from-[#651a14] to-[#2a0e0b] border-[#e13a1a]/30',
    accentColor: '#e13a1a',
  },
  {
    id: '2',
    hindiTitle: 'राजू मिस्त्री',
    englishTitle: 'Raju Mistri',
    description: 'Playlists, Albums & Mixtapes',
    themeColor: 'from-[#0f3b2e] to-[#071d17] border-emerald-500/30',
    accentColor: '#10b981',
    rating: 5,
  },
  {
    id: '3',
    hindiTitle: 'मूवी बाज़ार',
    englishTitle: 'Movie Bazaar',
    description: 'Bollywood, Hollywood & Dual Audio',
    themeColor: 'from-[#173d57] to-[#0a1b26] border-sky-500/30',
    accentColor: '#0ea5e9',
  },
  {
    id: '4',
    hindiTitle: 'भाई लोग',
    englishTitle: 'Bhai Log',
    description: 'Web Series & Anime Lovers',
    themeColor: 'from-[#573517] to-[#26170a] border-amber-600/30',
    accentColor: '#f59e0b',
  },
  {
    id: '5',
    hindiTitle: 'डीजे वाले बाबू',
    englishTitle: 'DJ Waale Babu',
    description: 'DJ Songs, Remixes & Party Hits',
    themeColor: 'from-[#421d57] to-[#1b0a26] border-purple-500/30',
    accentColor: '#a855f7',
  },
];

export const Trending: React.FC = () => {
  return (
    <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <span className="text-[#eab308] text-2xl">⚡</span>
          <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-wider">
            Trending Right Now
          </h2>
        </div>
        <a href="#" className="flex items-center gap-1.5 text-xs md:text-sm font-semibold text-gray-400 hover:text-white transition-colors duration-200">
          View All <span className="text-lg">→</span>
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {TRENDING_ITEMS.map((item) => (
          <div
            key={item.id}
            className={`group rounded-xl border p-5 flex flex-col justify-between min-h-[300px] bg-gradient-to-b ${item.themeColor} hover:scale-[1.03] hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
          >
            {/* Soft backdrop radial shine */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(255,255,255,0.06),transparent)]"></div>

            <div>
              {/* Hindi Title / Graffiti Stylized Label */}
              <div className="h-20 flex items-center justify-center border-b border-white/5 pb-4 mb-4">
                <span className="text-3xl font-black tracking-wider text-center select-none bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                  {item.hindiTitle}
                </span>
              </div>

              {/* Rating stars if available */}
              {item.rating && (
                <div className="flex items-center justify-center gap-0.5 mb-2 text-[#eab308]">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} size={12} fill="currentColor" />
                  ))}
                </div>
              )}

              {/* English Name */}
              <h3 className="text-lg font-bold text-white text-center mb-1">
                {item.englishTitle}
              </h3>

              {/* Tags / Subtitle */}
              <p className="text-gray-400 text-xs text-center leading-normal mb-6">
                {item.description}
              </p>
            </div>

            {/* Visit Button */}
            <a
              href="#"
              style={{ borderColor: `${item.accentColor}30` }}
              className="mt-auto w-full py-2.5 rounded-lg text-xs font-bold text-white flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all duration-200 shadow-md bg-[#12100e]/80 border"
            >
              <span>Visit Site</span>
              <ExternalLink size={12} className="opacity-80" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
