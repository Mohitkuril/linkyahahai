import React from 'react';
import { ExternalLink } from 'lucide-react';

export interface DirectoryLink {
  id: string;
  name: string;
  image: string;
  url: string;
}

export const LinkCard: React.FC<{ item: DirectoryLink }> = ({ item }) => (
  <article className="group overflow-hidden rounded-2xl border border-[#fbb400]/70 bg-[#1b120e] shadow-[0_14px_30px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:scale-[1.025] hover:border-[#ffd04a] hover:shadow-[0_20px_38px_rgba(0,0,0,0.42)]">
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="block" aria-label={`Open ${item.name} in a new tab`}>
      <div className="relative aspect-[3/4] overflow-hidden bg-[#100907]">
        <img src={item.image} alt={item.name} className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.035]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent" />
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-white/5 bg-[#21150f] px-4 py-3.5">
        <h3 className="truncate text-[15px] font-extrabold text-white">{item.name}</h3>
        <span className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#fbb400] px-3 py-1.5 text-[11px] font-black text-[#251706] transition group-hover:bg-[#ffd04a]">
          Open <ExternalLink size={12} className="stroke-[2.5]" />
        </span>
      </div>
    </a>
  </article>
);
