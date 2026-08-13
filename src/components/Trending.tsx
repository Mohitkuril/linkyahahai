import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import links from '../data/links.json';
import { LinkCard } from './LinkCard';

export const Trending: React.FC = () => {
  const featuredLinks = links.slice(0, 10);

  return (
    <section id="trending" className="mx-auto max-w-[1600px] scroll-mt-24 px-5 py-16 sm:px-8 md:px-12">
      <div className="mb-8 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Zap className="fill-[#fbb400] text-[#fbb400]" size={23} />
          <h2 className="whitespace-nowrap text-base font-black uppercase tracking-wide text-white sm:text-xl md:text-2xl">Trending Right Now</h2>
        </div>
        <button type="button" onClick={() => window.location.assign('/all-links')} className="flex shrink-0 whitespace-nowrap items-center gap-1.5 text-xs font-semibold text-gray-400 transition hover:text-[#fbb400] md:text-sm">
          View All <ArrowRight size={15} />
        </button>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {featuredLinks.map((item) => <LinkCard key={item.id} item={item} />)}
      </div>
    </section>
  );
};
