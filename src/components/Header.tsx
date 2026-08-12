import React, { useState } from 'react';
import { Search } from 'lucide-react';
import links from '../data/links.json';

export const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const results = searchQuery.trim()
    ? links.filter((item) => item.name.toLowerCase().includes(searchQuery.trim().toLowerCase()))
    : [];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#100907]/55 px-6 py-4 shadow-[0_8px_28px_rgba(0,0,0,0.2)] backdrop-blur-xl md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <a href="/" className="text-2xl md:text-3xl font-extrabold tracking-tight flex items-baseline">
          <span className="text-[#f6eddf]">Link</span><span className="text-[#fbbd2d]">YahaHai</span>
        </a>
      </div>

      {/* Search Bar */}
      <div className="relative w-full md:w-80">
        <input
          type="text"
          placeholder="Search your favourite site..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#100907]/65 text-gray-200 placeholder-gray-400 pl-4 pr-12 py-2 rounded-lg border border-white/15 focus:outline-none focus:border-[#f97316] text-sm backdrop-blur-sm transition-all duration-300"
        />
        <button type="button" aria-label="Search links" className="absolute right-1 top-1 bottom-1 px-3 bg-[#e13a1a] hover:bg-[#c93214] text-white rounded-md flex items-center justify-center transition-colors duration-200">
          <Search size={16} />
        </button>
        {results.length > 0 && (
          <div className="absolute inset-x-0 top-[calc(100%+0.5rem)] overflow-hidden rounded-xl border border-white/10 bg-[#18100d]/95 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl">
            {results.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSearchQuery('')}
                className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-left transition hover:bg-white/10"
              >
                <img src={item.image} alt="" className="h-9 w-9 rounded-md object-cover" />
                <span className="truncate text-sm font-bold text-gray-100">{item.name}</span>
              </a>
            ))}
          </div>
        )}
        {searchQuery.trim() && results.length === 0 && (
          <div className="absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-xl border border-white/10 bg-[#18100d]/95 px-4 py-3 text-sm text-gray-400 shadow-2xl shadow-black/50 backdrop-blur-xl">
            No links found.
          </div>
        )}
      </div>
    </header>
  );
};
