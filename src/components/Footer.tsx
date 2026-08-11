import React from 'react';
import { Send } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b0908] border-t border-[#2e1c12] pt-16 pb-8 px-6 md:px-12 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
        
        {/* Branding */}
        <div>
          <a href="#" className="text-xl md:text-2xl font-extrabold text-white flex items-baseline mb-4">
            LinkYahaHai
            <span className="text-[#e13a1a] text-sm font-bold">.wtf</span>
          </a>
          <p className="text-gray-400 text-xs md:text-sm mb-6 leading-relaxed max-w-xs">
            Saare Trending Links, Ek Hi Addy Par! Saloon se leke sab kuch milega idhar.
          </p>
          <span className="text-gray-600 text-xs block">
            © {new Date().getFullYear()} LinkYahaHai.wtf – All rights reserved.
          </span>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 border-l-2 border-[#e13a1a] pl-2">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs md:text-sm">
            <li>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Trending</a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">All Sites</a>
            </li>
            <li>
              <a href="#" className="text-[#f97316] font-semibold hover:text-[#fb923c] transition-colors duration-200">Request Link</a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Telegram CTA */}
        <div>
          <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 border-l-2 border-[#e13a1a] pl-2">
            Stay Updated
          </h4>
          <p className="text-gray-400 text-xs md:text-sm mb-4 leading-relaxed max-w-sm">
            Join our Telegram channel for the latest updates, announcements, and newly added links!
          </p>
          <a
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0088cc] hover:bg-[#0077b3] text-white text-xs font-bold rounded-lg transition-colors duration-200 cursor-pointer"
          >
            <Send size={14} className="transform -rotate-45" />
            Join Telegram
          </a>
        </div>

      </div>
    </footer>
  );
};
