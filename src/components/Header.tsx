import React, { useState } from 'react';
import { Search } from 'lucide-react';

export const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-50 bg-[#12100e]/95 backdrop-blur-md border-b border-[#2e1c12] py-4 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <a href="#" className="text-2xl md:text-3xl font-extrabold tracking-tight text-white flex items-baseline">
          LinkYahaHai
          <span className="text-[#e13a1a] text-lg font-bold">.wtf</span>
        </a>
      </div>

      {/* Navigation */}
      <nav className="flex items-center gap-6 overflow-x-auto max-w-full pb-2 md:pb-0 text-sm md:text-base font-medium text-gray-300">
        <a href="#" className="text-[#f97316] relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#f97316]">
          Home
        </a>
        <a href="#" className="hover:text-white transition-colors duration-200">Trending</a>
        <a href="#" className="hover:text-white transition-colors duration-200">All Sites</a>
        <a href="#" className="hover:text-white transition-colors duration-200">Categories</a>
        <a href="#" className="hover:text-white transition-colors duration-200 font-semibold text-[#f97316]">Request Link</a>
        <a href="#" className="hover:text-white transition-colors duration-200">Contact</a>
      </nav>

      {/* Search Bar */}
      <div className="relative w-full md:w-80">
        <input
          type="text"
          placeholder="Search your favourite site..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#1c1815] text-gray-200 placeholder-gray-500 pl-4 pr-12 py-2 rounded-lg border border-[#3e2c20] focus:outline-none focus:border-[#f97316] text-sm transition-all duration-300"
        />
        <button className="absolute right-1 top-1 bottom-1 px-3 bg-[#e13a1a] hover:bg-[#c93214] text-white rounded-md flex items-center justify-center transition-colors duration-200">
          <Search size={16} />
        </button>
      </div>
    </header>
  );
};
