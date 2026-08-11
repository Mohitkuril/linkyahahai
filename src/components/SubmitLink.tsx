import React from 'react';
import { Send } from 'lucide-react';

export const SubmitLink: React.FC = () => {
  return (
    <section className="py-8 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-[#501c10] via-[#2c0e0b] to-[#1a120e] border border-[#f97316]/20 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
        
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(249,115,22,0.1),transparent)]"></div>

        {/* Left Side: Avatar/Illustration and text */}
        <div className="flex flex-col md:flex-row items-center gap-6 relative z-10 text-center md:text-left">
          {/* Illustrated man avatar placeholder */}
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#1c1815] border-2 border-[#f59e0b] flex items-center justify-center shrink-0 overflow-hidden relative shadow-inner">
            <span className="text-4xl">😎</span>
            <div className="absolute bottom-0 inset-x-0 bg-[#f59e0b]/20 text-[10px] text-center text-[#f59e0b] font-bold py-0.5 uppercase">
              Admin
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">
              Koi Naya Link Hai?
            </h2>
            <p className="text-gray-300 text-sm md:text-base mt-1">
              Submit karo, sabke kaam aayega!
            </p>
          </div>
        </div>

        {/* Center: Submit Button */}
        <div className="relative z-10 shrink-0">
          <button className="flex items-center gap-2 px-8 py-3.5 bg-[#f59e0b] hover:bg-[#d97706] text-[#12100e] font-extrabold rounded-lg shadow-lg hover:shadow-[#f59e0b]/20 transition-all duration-300 transform hover:-translate-y-0.5 text-sm md:text-base cursor-pointer">
            <Send size={18} className="stroke-[2.5]" />
            SUBMIT LINK
          </button>
        </div>

        {/* Right Side: Vintage sign board */}
        <div className="relative z-10 shrink-0 transform md:rotate-2 hover:rotate-0 transition-transform duration-300">
          <div className="bg-[#12100e] border-2 border-[#e13a1a] px-5 py-3 rounded-lg shadow-lg text-center min-w-[200px]">
            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-extrabold block mb-1">OFFICIAL MOTTO</span>
            <span className="text-sm font-black text-white tracking-wide block uppercase">
              JUGAAD HI HAMARA
            </span>
            <span className="text-sm font-black text-[#e13a1a] tracking-wide block uppercase">
              BRAND HAI
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
