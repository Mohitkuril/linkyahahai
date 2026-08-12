import React from 'react';
import { ArrowDown, Link2 } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative isolate h-screen min-h-[560px] overflow-hidden border-b border-[#2e1c12] bg-[#100907]">
      <picture>
        <source media="(max-width: 639px)" srcSet="/herobgmobile.png" />
        <img
          src="/herobg.png"
          alt="Link YahaHai illustrated workspace"
          className="block h-full w-full object-cover object-center"
        />
      </picture>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#100907] via-[#100907]/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center px-5 sm:bottom-auto sm:left-[55%] sm:top-[80%] sm:block sm:w-fit sm:-translate-x-1/2 sm:px-0">
        <a
          href="#trending"
          className="group inline-flex whitespace-nowrap items-center gap-3 rounded-xl border border-[#ffd252] bg-gradient-to-b from-[#ffd34e] to-[#eea400] px-5 py-3.5 text-xs font-black text-[#211207] shadow-[0_12px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.45)] transition hover:-translate-y-1 hover:from-[#ffe071] hover:to-[#f5b51b] sm:px-6 sm:text-sm"
        >
          <span className="rounded-lg bg-[#2b1605]/10 p-1"><Link2 size={17} className="stroke-[2.75]" /></span>
          EXPLORE TRENDING LINKS
          <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  );
};
